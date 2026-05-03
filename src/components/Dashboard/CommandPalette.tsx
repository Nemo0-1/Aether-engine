import { motion, AnimatePresence } from 'framer-motion';
import { Search, Layers, BarChart3, Brain, ShieldAlert, Activity, Command, X, ArrowRight, Server } from 'lucide-react';
import { useEffect, useState } from 'react';

const searchItems = [
  { id: 'orchestration', label: 'Go to Orchestration', desc: 'View agent pipeline', icon: Layers, category: 'Navigation' },
  { id: 'analytics', label: 'View Analytics', desc: 'Check usage and costs', icon: BarChart3, category: 'Navigation' },
  { id: 'memory', label: 'Agent Memory', desc: 'Browse neural fragments', icon: Brain, category: 'Navigation' },
  { id: 'security', label: 'Security Center', desc: 'Check guardrail logs', icon: ShieldAlert, category: 'Navigation' },
  { id: 'traces', label: 'Live Traces', desc: 'Debug real-time logs', icon: Activity, category: 'Navigation' },
  { id: 'agent-gpt4', label: 'Agent: GPT-4o Router', desc: 'Configure primary router', icon: Search, category: 'Agents' },
  { id: 'agent-claude', label: 'Agent: Claude Reasoner', desc: 'Check logic depth', icon: Search, category: 'Agents' },
  { id: 'infra', label: 'Infrastructure Hub', desc: 'Manage server clusters', icon: Server, category: 'Navigation' },
];

export default function CommandPalette({ isOpen, onClose, onNavigate }: any) {
  const [query, setQuery] = useState('');

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const filteredItems = searchItems.filter(item => 
    item.label.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4">
          {/* Backdrop Blur */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
          />

          {/* Palette Box */}
          <motion.div 
            initial={{ scale: 0.95, opacity: 0, y: -20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: -20 }}
            className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-[0_32px_64px_-12px_rgba(0,0,0,0.6)] overflow-hidden relative z-10"
          >
            {/* Search Input Area */}
            <div className="flex items-center px-6 py-5 border-b border-slate-800 bg-slate-900/50">
              <Search className="w-6 h-6 text-indigo-500 mr-4" />
              <input 
                autoFocus
                type="text" 
                placeholder="Type a command or search..." 
                className="flex-1 bg-transparent text-lg text-white outline-none placeholder:text-slate-600"
                onChange={(e) => setQuery(e.target.value)}
              />
              <div className="flex items-center gap-1.5 px-2 py-1 bg-slate-800 rounded-lg border border-slate-700">
                <span className="text-[10px] font-bold text-slate-400">ESC</span>
              </div>
              <button onClick={onClose} className="ml-4 p-1 hover:bg-slate-800 rounded-lg text-slate-500 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Results Area */}
            <div className="max-h-[400px] overflow-y-auto p-3">
              {filteredItems.length > 0 ? (
                <div className="space-y-4">
                  {/* Category Grouping Logic could go here, but for now we list items */}
                  {filteredItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        onNavigate(item.id);
                        onClose();
                      }}
                      className="w-full flex items-center gap-4 p-3 rounded-2xl hover:bg-indigo-600/10 group transition-all text-left border border-transparent hover:border-indigo-500/20"
                    >
                      <div className="p-3 bg-slate-800 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-colors text-slate-400">
                        <item.icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-white">{item.label}</span>
                          <span className="text-[10px] font-bold text-slate-500 uppercase px-1.5 py-0.5 bg-slate-800 rounded">{item.category}</span>
                        </div>
                        <p className="text-xs text-slate-500">{item.desc}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-700 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center">
                  <div className="bg-slate-800 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-6 h-6 text-slate-500" />
                  </div>
                  <p className="text-slate-400 font-medium">No results found for "{query}"</p>
                  <p className="text-xs text-slate-600 mt-1">Try searching for Navigation or Agents.</p>
                </div>
              )}
            </div>

            {/* Footer Tip */}
            <div className="px-6 py-4 bg-slate-950/50 border-t border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 uppercase">
                  <Command className="w-3 h-3" /> + K to open
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 uppercase">
                  <div className="w-3 h-3 border border-slate-700 rounded flex items-center justify-center text-[8px]">↑↓</div> to navigate
                </div>
              </div>
              <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">Aether Neural Search</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}