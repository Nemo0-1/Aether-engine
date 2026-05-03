import { motion } from 'framer-motion';
import { Server, Activity, Cpu, HardDrive, Globe, Zap, CheckCircle2 } from 'lucide-react';
const clusters = [
  { id: 'cluster-1', name: 'US-East-Primary', nodes: 24, load: 68, status: 'Healthy', region: 'Virginia' },
  { id: 'cluster-2', name: 'EU-West-Core', nodes: 12, load: 42, status: 'Healthy', region: 'Ireland' },
  { id: 'cluster-3', name: 'APAC-South-Edge', nodes: 8, load: 12, status: 'Standby', region: 'Singapore' },
  { id: 'cluster-4', name: 'US-West-Backup', nodes: 16, load: 5, status: 'Healthy', region: 'Oregon' },
];
export default function InfraView() {
  return (
    <div className="p-8 h-full bg-slate-950 overflow-y-auto pb-20 custom-scrollbar text-white">
      <div className="mb-8">
        <h2 className="text-2xl font-bold flex items-center gap-3">
          <Server className="w-7 h-7 text-indigo-400" />
          Global Infrastructure
        </h2>
        <p className="text-slate-500 text-sm">Cluster management and hardware resource distribution.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Total Nodes', val: '60', icon: Server },
          { label: 'Avg CPU Load', val: '31%', icon: Activity },
          { label: 'Memory Usage', val: '1.2TB', icon: HardDrive },
          { label: 'Active Regions', val: '4', icon: Globe },
        ].map((stat) => (
          <div key={stat.label} className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
            <stat.icon className="w-4 h-4 text-indigo-400 mb-3" />
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">{stat.label}</p>
            <p className="text-2xl font-bold">{stat.val}</p>
          </div>
        ))}
      </div>
      <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-6">Cluster Registry</h3>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {clusters.map((cluster, index) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            key={cluster.id}
            className="bg-slate-900 border border-slate-800 p-6 rounded-3xl group hover:border-indigo-500/30 transition-all"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-indigo-500/10 rounded-2xl text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">{cluster.name}</h4>
                  <p className="text-xs text-slate-500">{cluster.region}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 rounded-full">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                <span className="text-[10px] font-black text-emerald-500 uppercase">{cluster.status}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  <span>Resource Load</span>
                  <span className="text-white">{cluster.load}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${cluster.load}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className={`h-full ${cluster.load > 60 ? 'bg-indigo-500' : 'bg-emerald-500'}`} 
                  />
                </div>
              </div>
              <div className="flex items-center justify-between border-l border-slate-800 pl-6">
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Active Nodes</p>
                  <p className="text-xl font-bold">{cluster.nodes}</p>
                </div>
                <Cpu className="w-5 h-5 text-slate-700" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}