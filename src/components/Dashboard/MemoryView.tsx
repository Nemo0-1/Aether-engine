import { useState } from 'react';
import { Search, Database, HardDrive, Tag, Clock, Brain } from 'lucide-react';
import { motion } from 'framer-motion';

const mockMemory = [
  { id: 'mem_1', content: 'User prefers Python over JavaScript for backend tasks.', type: 'Short-term', relevance: 0.98, age: '2m ago' },
  { id: 'mem_2', content: 'Project Alpha deadline is set for December 15th, 2026.', type: 'Permanent', relevance: 0.85, age: '1h ago' },
  { id: 'mem_3', content: 'API Endpoint: https://api.aether.engine/v2/deploy', type: 'Technical', relevance: 0.92, age: '14h ago' },
  { id: 'mem_4', content: 'Previous error code 504 was caused by a database timeout.', type: 'Experience', relevance: 0.76, age: '1d ago' },
  { id: 'mem_5', content: 'Customer has an Enterprise subscription (Tier 3).', type: 'Permanent', relevance: 0.99, age: '4d ago' },
];

export default function MemoryView() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMemory = mockMemory.filter(m => 
    m.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 h-full bg-slate-950 overflow-hidden flex flex-col">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <Brain className="w-7 h-7 text-purple-400" />
            Long-Term Memory (RAG)
          </h2>
          <p className="text-slate-500 text-sm">Stored vector embeddings and contextual knowledge fragments.</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 flex items-center gap-2">
          <Database className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-bold text-slate-300">Vector DB: <span className="text-white">Pinecone-US-East</span></span>
        </div>
      </div>

      <div className="flex gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input 
            type="text" 
            placeholder="Search neural memory..." 
            className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 pl-10 pr-4 text-sm text-white focus:ring-2 focus:ring-purple-500/50 outline-none transition-all"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs font-bold text-slate-400 hover:text-white transition-all flex items-center gap-2">
          <Tag className="w-4 h-4" /> Filter
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {filteredMemory.map((mem, index) => (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            key={mem.id}
            className="bg-slate-900/50 border border-slate-800 p-5 rounded-2xl hover:border-purple-500/30 transition-all group cursor-default"
          >
            <div className="flex justify-between items-start">
              <div className="flex gap-4">
                <div className="mt-1 p-2 bg-purple-500/10 rounded-lg text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-all">
                  <HardDrive className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-slate-200 leading-relaxed max-w-2xl mb-3">{mem.content}</p>
                  <div className="flex gap-3 items-center">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 px-2 py-0.5 bg-slate-800 rounded">{mem.type}</span>
                    <div className="flex items-center gap-1 text-[10px] text-slate-500"><Clock className="w-3 h-3" /> {mem.age}</div>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10px] font-bold text-slate-500 uppercase mb-1">Relevance</div>
                <div className="flex items-center gap-2">
                  <div className="w-24 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500" style={{ width: `${mem.relevance * 100}%` }} />
                  </div>
                  <span className="text-xs font-mono text-purple-400">{(mem.relevance * 100).toFixed(0)}%</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}