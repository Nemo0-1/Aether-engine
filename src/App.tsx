import { useState, useEffect } from 'react';
import { 
  Layers, BarChart3, Activity, Zap, ShieldCheck, Search, Brain, Cpu,
  Terminal as TerminalIcon, Globe, ShieldAlert, MessageSquare, Server, LayoutDashboard 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from './lib/utils';
import OrchestrationView from './components/Dashboard/OrchestrationView.tsx';
import AnalyticsView from './components/Dashboard/AnalyticsView.tsx';
import LiveTraces from './components/Dashboard/LiveTraces.tsx';
import MemoryView from './components/Dashboard/MemoryView.tsx';
import SecurityView from './components/Dashboard/SecurityView.tsx';
import CommandPalette from './components/Dashboard/CommandPalette.tsx';
import PlaygroundView from './components/Dashboard/PlaygroundView.tsx';
import InfraView from './components/Dashboard/InfraView.tsx';
import OverviewView from './components/Dashboard/OverviewView.tsx';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [pulseMessage, setPulseMessage] = useState('System initialized.');
  const [isCommandOpen, setIsCommandOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const messages = ["Nodes synced.", "Safety Check: Clear.", "Routing to Llama-3.", "Memory updated."];
    const interval = setInterval(() => {
      setPulseMessage(messages[Math.floor(Math.random() * messages.length)]);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleNavigate = (id: string) => {
    const routes = ['overview', 'orchestration', 'playground', 'analytics', 'memory', 'security', 'infra', 'traces'];
    if (routes.includes(id)) setActiveTab(id);
  };

  const navItems = [
    { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
    { id: 'orchestration', icon: Layers, label: 'Orchestration' },
    { id: 'playground', icon: MessageSquare, label: 'Playground' },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'memory', icon: Brain, label: 'Memory' },
    { id: 'security', icon: ShieldAlert, label: 'Security' },
    { id: 'infra', icon: Server, label: 'Infrastructure' },
    { id: 'traces', icon: Activity, label: 'Live Traces' },
  ];

  return (
    <div className="flex h-screen w-full bg-slate-950 text-slate-200 overflow-hidden font-sans flex-col relative">
      <CommandPalette isOpen={isCommandOpen} onClose={() => setIsCommandOpen(false)} onNavigate={handleNavigate} />

      <div className="flex flex-1 overflow-hidden">
        <aside className="w-64 border-r border-slate-800 flex flex-col bg-slate-900/50 backdrop-blur-xl z-20">
          <div className="p-6 flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20"><Zap className="w-5 h-5 text-white" /></div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent uppercase">AETHER</span>
          </div>
          <nav className="flex-1 px-3 py-4 space-y-2 overflow-y-auto">
            {navItems.map((item) => (
              <button key={item.id} onClick={() => setActiveTab(item.id)} className={cn("w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative", activeTab === item.id ? "bg-indigo-600/10 text-indigo-400 border border-indigo-500/20" : "text-slate-400 hover:bg-slate-800 hover:text-slate-200")}>
                <item.icon className={cn("w-5 h-5", activeTab === item.id ? "scale-110" : "group-hover:scale-110")} />
                <span className="font-medium text-sm">{item.label}</span>
                {activeTab === item.id && <motion.div layoutId="activeTab" className="absolute left-0 w-1 h-6 bg-indigo-500 rounded-r-full" />}
              </button>
            ))}
          </nav>
          
          {/* Restored Sidebar Widget using 'Cpu' */}
          <div className="p-4 border-t border-slate-800">
            <div className="bg-slate-800/40 rounded-xl p-3 border border-slate-700/50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">System Node</span>
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-bold">US-East-Primary</span>
              </div>
            </div>
          </div>
        </aside>

        <main className="flex-1 flex flex-col relative overflow-hidden">
          <header className="h-16 border-b border-slate-800 bg-slate-900/30 backdrop-blur-md flex items-center justify-between px-8 z-10">
            <div onClick={() => setIsCommandOpen(true)} className="relative max-w-md w-full cursor-pointer group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-hover:text-indigo-400 transition-colors" />
              <div className="w-full bg-slate-800/50 border border-slate-700 rounded-lg py-1.5 pl-10 pr-4 text-sm text-slate-400 flex justify-between items-center group-hover:border-slate-600 transition-all">
                <span>Search Aether...</span>
                <span className="text-[10px] font-bold text-slate-600 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-700">CTRL K</span>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-slate-800/50 border border-slate-700 rounded-full text-[10px] font-bold text-emerald-400 uppercase tracking-wider"><ShieldCheck className="w-3.5 h-3.5" />Secure</div>
              <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] font-black text-white">JD</div>
            </div>
          </header>

          <div className="flex-1 relative overflow-hidden bg-slate-950">
            <AnimatePresence mode="wait">
              <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }} className="h-full w-full">
                {activeTab === 'overview' && <OverviewView onNavigate={setActiveTab}  />}
                {activeTab === 'orchestration' && <OrchestrationView />}
                {activeTab === 'playground' && <PlaygroundView />}
                {activeTab === 'analytics' && <AnalyticsView />}
                {activeTab === 'memory' && <MemoryView />}
                {activeTab === 'security' && <SecurityView />}
                {activeTab === 'infra' && <InfraView />}
                {activeTab === 'traces' && <LiveTraces />}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      <footer className="h-8 border-t border-slate-800 bg-slate-900/80 flex items-center px-6 justify-between text-[10px] font-medium text-slate-500 backdrop-blur-md z-30">
        <div className="flex items-center gap-6 overflow-hidden text-indigo-400 font-bold uppercase tracking-widest">
          <div className="flex items-center gap-2 whitespace-nowrap"><div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />Pulse:</div>
          <AnimatePresence mode="wait"><motion.span key={pulseMessage} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="text-slate-400 italic truncate font-normal normal-case">{pulseMessage}</motion.span></AnimatePresence>
        </div>
        <div className="flex items-center gap-4 ml-4 whitespace-nowrap text-slate-500">
          <div className="flex items-center gap-1.5"><Globe className="w-3 h-3" /><span>us-east-1</span></div>
          {/* Restored Latency Indicator using 'TerminalIcon' */}
          <div className="flex items-center gap-1.5 border-l border-slate-800 pl-4">
             <TerminalIcon className="w-3 h-3 text-slate-600" />
             <span>12ms</span>
          </div>
        </div>
      </footer>
    </div>
  );
}