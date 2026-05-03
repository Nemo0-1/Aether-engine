import { ShieldAlert, ShieldCheck, Lock, EyeOff, Ban, Zap, Activity } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

const policies = [
  { id: 1, name: 'PII Data Redaction', desc: 'Detects and masks emails, phones, and SSNs.', status: 'active', icon: EyeOff, color: 'text-blue-400' },
  { id: 2, name: 'Toxicity Filter', desc: 'Blocks offensive or harmful agent responses.', status: 'active', icon: Ban, color: 'text-rose-400' },
  { id: 3, name: 'Budget Cap', desc: 'Auto-kills agents exceeding $5.00/hour.', status: 'active', icon: Lock, color: 'text-amber-400' },
  { id: 4, name: 'Prompt Injection Defense', desc: 'Sanitizes input from system-override attempts.', status: 'active', icon: ShieldCheck, color: 'text-emerald-400' },
];

const violations = [
  { id: 'v-1', time: '12:04:12', policy: 'PII Redaction', severity: 'High', detail: 'Agent attempted to export user_email_list.csv' },
  { id: 'v-2', time: '11:45:01', policy: 'Budget Cap', severity: 'Med', detail: 'Agent "Analysis-Bot" paused: hourly limit reached ($5.02)' },
  { id: 'v-3', time: '09:12:44', policy: 'Toxicity', severity: 'Low', detail: 'Flagged word "deprecated" in production context' },
];

export default function SecurityView() {
  return (
    <div className="p-8 h-full bg-slate-950 overflow-y-auto pb-20 custom-scrollbar">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
           <div className="p-2 bg-rose-500/10 rounded-lg">
              <ShieldAlert className="w-6 h-6 text-rose-500" />
           </div>
           <h2 className="text-2xl font-bold text-white tracking-tight">Sentinel Guardrails</h2>
        </div>
        <p className="text-slate-500 text-sm max-w-2xl">
          Real-time policy enforcement layer. Sentinel monitors every token passing through the neural engine to ensure enterprise compliance.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Active Protection Layers</h3>
            <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-1">
              <div className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
              All Systems Shielded
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {policies.map((p) => (
              <motion.div 
                whileHover={{ translateY: -4 }}
                key={p.id} 
                className="bg-slate-900 border border-slate-800 p-5 rounded-2xl border-l-4 border-l-indigo-500/50"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-2 bg-slate-800 rounded-lg ${p.color}`}><p.icon className="w-5 h-5" /></div>
                  <div className="px-2 py-0.5 bg-emerald-500/10 rounded text-[10px] font-black text-emerald-500 uppercase">Secure</div>
                </div>
                <h4 className="text-white font-bold text-sm mb-1">{p.name}</h4>
                <p className="text-slate-500 text-xs leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
           <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Safety Diagnostics</h3>
           <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl flex flex-col items-center text-center">
              <div className="relative w-32 h-32 flex items-center justify-center mb-6">
                 <svg className="w-full h-full -rotate-90">
                   <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-800" />
                   <motion.circle 
                    initial={{ strokeDashoffset: 364 }}
                    animate={{ strokeDashoffset: 36.4 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray="364" className="text-indigo-500" 
                   />
                 </svg>
                 <div className="absolute inset-0 flex flex-col items-center justify-center">
                   <span className="text-3xl font-black text-white">90</span>
                   <span className="text-[10px] font-bold text-slate-500 uppercase">Trust score</span>
                 </div>
              </div>
              <div className="space-y-4 w-full">
                 <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500 flex items-center gap-2"><Zap className="w-3.5 h-3.5" /> Throttling</span>
                    <span className="text-white font-bold">0.0%</span>
                 </div>
                 <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500 flex items-center gap-2"><Activity className="w-3.5 h-3.5" /> Latency Hit</span>
                    <span className="text-rose-400 font-bold">+12ms</span>
                 </div>
              </div>
           </div>
        </div>
      </div>

      <div className="mt-12">
        <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4">Incident Log</h3>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-800/30 text-slate-400 font-bold border-b border-slate-800">
                <th className="px-6 py-4">Timestamp</th>
                <th className="px-6 py-4">Policy</th>
                <th className="px-6 py-4">Severity</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {violations.map((v) => (
                <tr key={v.id} className="hover:bg-slate-800/20 transition-colors group">
                  <td className="px-6 py-4 font-mono text-slate-500">{v.time}</td>
                  <td className="px-6 py-4">
                    <div className="text-white font-bold">{v.policy}</div>
                    <div className="text-[10px] text-slate-500 truncate max-w-[200px]">{v.detail}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2 py-0.5 rounded text-[10px] font-black uppercase",
                      v.severity === 'High' ? 'bg-rose-500/10 text-rose-400' : 'bg-amber-500/10 text-amber-400'
                    )}>{v.severity}</span>
                  </td>
                  <td className="px-6 py-4 text-emerald-400 font-bold">BLOCKED</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}