import { motion } from 'framer-motion';
import { Activity, ShieldCheck, Zap, Brain, Server, ArrowUpRight, TrendingUp, Globe } from 'lucide-react';

export default function OverviewView({ onNavigate }: any) {
  return (
    <div className="p-8 h-full bg-slate-950 overflow-y-auto pb-20 custom-scrollbar text-white text-left">
      <div className="flex justify-between items-start mb-10">
        <div>
          <h2 className="text-3xl font-black tracking-tight mb-2">Command Center</h2>
          <p className="text-slate-500 text-sm">Welcome back, fredy. Here is your summary.</p>
        </div>
        {/* FIXED: Takes you to Orchestration */}
        <div 
          onClick={() => onNavigate('orchestration')}
          className="bg-indigo-600 px-4 py-2 rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/20 active:scale-95 transition-all cursor-pointer hover:bg-indigo-500"
        >
          Launch New Swarm
        </div>
      </div>

      {/* ... Stats Grid stays same ... */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { label: 'System Health', val: '99.9%', icon: Activity, color: 'text-emerald-400' },
          { label: 'Security Score', val: 'A+', icon: ShieldCheck, color: 'text-indigo-400' },
          { label: 'Active Swarms', val: '12', icon: Zap, color: 'text-amber-400' },
          { label: 'Neural Memory', val: '4.2k', icon: Brain, color: 'text-purple-400' },
        ].map((stat, i) => (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} key={stat.label} className="bg-slate-900 border border-slate-800 p-6 rounded-3xl group hover:border-slate-700 transition-all">
            <stat.icon className={`w-6 h-6 ${stat.color} mb-4`} />
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">{stat.label}</p>
            <div className="flex items-end gap-3 mt-1">
              <span className="text-3xl font-black">{stat.val}</span>
              <span className="text-emerald-400 text-[10px] font-bold flex items-center mb-1"><TrendingUp className="w-3 h-3 mr-1" /> +2%</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Resource Mesh Card */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10"><Globe className="w-64 h-64 text-indigo-500" /></div>
          <div className="relative z-10 text-left">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-3"><Server className="w-5 h-5 text-indigo-400" />Global Resource Mesh</h3>
            <div className="space-y-6 max-w-md">
              {[{ name: 'North America', load: 42 }, { name: 'Europe', load: 88 }, { name: 'Asia', load: 15 }].map((r) => (
                <div key={r.name} className="space-y-2">
                  <div className="flex justify-between text-xs font-bold uppercase text-slate-400"><span>{r.name}</span><span>{r.load}%</span></div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden"><motion.div initial={{ width: 0 }} animate={{ width: `${r.load}%` }} className={`h-full ${r.load > 80 ? 'bg-rose-500' : 'bg-indigo-500'}`} /></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* System Logs Preview */}
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] flex flex-col">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-3"><Activity className="w-5 h-5 text-emerald-400" />Live Pulse</h3>
          <div className="space-y-4 flex-1 font-mono text-[10px] text-slate-500">
             <div className="border-l border-emerald-500/30 pl-3 py-1 text-left"><span className="text-emerald-400 uppercase font-bold">INFO:</span> Cluster synchronized.</div>
             <div className="border-l border-indigo-500/30 pl-3 py-1 text-left"><span className="text-indigo-400 uppercase font-bold">SYNC:</span> Vector batch indexed.</div>
          </div>
          {/* FIXED: Takes you to Traces */}
          <button 
            onClick={() => onNavigate('traces')}
            className="mt-8 text-xs font-black uppercase text-indigo-400 hover:text-white flex items-center justify-center gap-2 border border-indigo-500/20 bg-indigo-500/5 py-3 rounded-2xl transition-all"
          >
            Full System Logs <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}