import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, Clock, CreditCard, Zap, CheckCircle, Shield } from 'lucide-react';

const data = [
  { time: '00:00', tokens: 4000 },
  { time: '04:00', tokens: 3000 },
  { time: '08:00', tokens: 5500 },
  { time: '12:00', tokens: 2780 },
  { time: '16:00', tokens: 1890 },
  { time: '20:00', tokens: 6200 },
];

const modelComparison = [
  { name: 'GPT-4o', latency: '420ms', cost: '$0.01', reliability: '99.9%', status: 'Best Accuracy' },
  { name: 'Claude 3.5 Sonnet', latency: '380ms', cost: '$0.008', reliability: '99.7%', status: 'Best Reasoning' },
  { name: 'Llama 3 70B', latency: '120ms', cost: '$0.001', reliability: '98.5%', status: 'Most Efficient' },
];

export default function AnalyticsView() {
  return (
    <div className="p-8 space-y-8 bg-slate-950 min-h-full overflow-y-auto pb-20">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Tokens', val: '1.24M', icon: TrendingUp, trend: '+12%' },
          { label: 'Active Agents', val: '482', icon: Users, trend: '+4%' },
          { label: 'Avg Latency', val: '342ms', icon: Clock, trend: '-18ms' },
          { label: 'Compute Cost', val: '$1,482', icon: CreditCard, trend: '+8%' },
        ].map((s) => (
          <div key={s.label} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full -mr-8 -mt-8 transition-transform group-hover:scale-150" />
            <div className="flex justify-between items-start mb-4 relative z-10">
              <s.icon className="w-5 h-5 text-indigo-400" />
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full">{s.trend}</span>
            </div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">{s.label}</p>
            <p className="text-3xl font-black text-white mt-1">{s.val}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-2xl h-96">
          <h3 className="text-sm font-bold text-slate-400 mb-6 uppercase tracking-widest flex items-center gap-2">
            <Zap className="w-4 h-4 text-indigo-500" /> Token Throughput (24h)
          </h3>
          <ResponsiveContainer width="100%" height="85%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorTokens" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="time" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', fontSize: '12px' }} 
              />
              <Area type="monotone" dataKey="tokens" stroke="#6366f1" strokeWidth={3} fill="url(#colorTokens)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Comparison Table */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col">
          <h3 className="text-sm font-bold text-slate-400 mb-6 uppercase tracking-widest flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-500" /> Provider Benchmark
          </h3>
          <div className="space-y-4 flex-1">
            {modelComparison.map((m) => (
              <div key={m.name} className="p-3 bg-slate-950/50 border border-slate-800 rounded-xl hover:border-indigo-500/50 transition-colors cursor-default">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-white">{m.name}</span>
                  <span className="text-[10px] text-indigo-400 font-bold px-2 py-0.5 bg-indigo-500/10 rounded">{m.status}</span>
                </div>
                <div className="flex justify-between text-[10px]">
                  <span className="text-slate-500">Latency: <span className="text-slate-300 font-mono">{m.latency}</span></span>
                  <span className="text-slate-500">Reliability: <span className="text-emerald-400 font-mono">{m.reliability}</span></span>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-6 w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-2">
            <CheckCircle className="w-3.5 h-3.5" />
            Optimize Routing
          </button>
        </div>
      </div>
    </div>
  );
}