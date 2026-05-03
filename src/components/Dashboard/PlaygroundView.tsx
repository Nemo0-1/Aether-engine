import { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Sparkles, Terminal, Cpu, Database, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
const steps = [
  { id: 'ingest', label: 'Query Ingest', icon: Terminal, color: 'text-blue-400' },
  { id: 'router', label: 'GPT-4o Router', icon: Cpu, color: 'text-purple-400' },
  { id: 'memory', label: 'Vector Retrieval', icon: Database, color: 'text-emerald-400' },
  { id: 'logic', label: 'Neural Logic', icon: Zap, color: 'text-amber-400' },
];
export default function PlaygroundView() {
  const [messages, setMessages] = useState([
    { role: 'bot', content: 'Hello! I am the Aether Engine. Send me a query to see the neural pipeline in action.' }
  ]);
  const [input, setInput] = useState('');
  const [activeStep, setActiveStep] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);
  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    
    for (const step of steps) {
      setActiveStep(step.id);
      await new Promise(r => setTimeout(r, 800));
    }
    
    setMessages(prev => [...prev, { role: 'bot', content: `Processed query: "${userMsg}". Neural pipeline executed across 4 nodes.` }]);
    setActiveStep(null);
  };
  return (
    <div className="flex h-full bg-slate-950 text-slate-200">
      <div className="flex-1 flex flex-col border-r border-slate-800">
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {messages.map((m, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={i} 
              className={`flex gap-4 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                m.role === 'user' ? 'bg-indigo-600' : 'bg-slate-800 border border-slate-700'
              }`}>
                {m.role === 'user' ? <User className="w-5 h-5 text-white" /> : <Bot className="w-5 h-5 text-indigo-400" />}
              </div>
              <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
                m.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-slate-900 border border-slate-800 text-slate-200'
              }`}>
                {m.content}
              </div>
            </motion.div>
          ))}
        </div>
        <div className="p-6 border-t border-slate-800 bg-slate-900/30">
          <div className="relative group">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type a query to test the agent..." 
              className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-4 pl-6 pr-14 text-sm text-white focus:ring-2 focus:ring-indigo-500/50 outline-none transition-all"
            />
            <button 
              onClick={handleSend}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all active:scale-95"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      <div className="w-96 bg-slate-950/50 p-8 flex flex-col">
        <div className="flex items-center gap-2 mb-8">
          <Sparkles className="w-5 h-5 text-indigo-400" />
          <h3 className="font-bold text-white uppercase tracking-widest text-xs">Pipeline Pulse</h3>
        </div>
        <div className="space-y-4 relative">
          <div className="absolute left-[19px] top-4 bottom-4 w-0.5 bg-slate-800" />
          {steps.map((step) => (
            <div key={step.id} className="relative z-10 flex items-center gap-4 group">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 border-2 ${
                activeStep === step.id ? 'bg-indigo-600 border-indigo-400 scale-110' : 'bg-slate-900 border-slate-800'
              }`}>
                <step.icon className={`w-5 h-5 ${activeStep === step.id ? 'text-white' : 'text-slate-500'}`} />
              </div>
              <div>
                <p className={`text-xs font-bold transition-colors ${activeStep === step.id ? 'text-white' : 'text-slate-500'}`}>{step.label}</p>
                {activeStep === step.id && <p className="text-[10px] text-indigo-400 animate-pulse font-mono font-bold uppercase">Processing...</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}