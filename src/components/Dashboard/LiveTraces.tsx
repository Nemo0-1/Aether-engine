import { useState, useEffect } from 'react';
import { Terminal, CheckCircle2, Clock } from 'lucide-react'; // Removed AlertCircle here
import type { Trace } from '../../types/index'; // Added '/index' to be extra clear for VS Code

const mockTraces: Trace[] = [
  { id: 'tr-1', timestamp: '14:20:12', agent: 'Support-Router', event: 'LLM_COMPLETION', status: 'success', content: 'Classifying user intent...' },
  { id: 'tr-2', timestamp: '14:20:13', agent: 'DB-Tool', event: 'TOOL_EXECUTION', status: 'success', content: 'SELECT * FROM users...' },
];

export default function LiveTraces() {
  const [traces, setTraces] = useState<Trace[]>(mockTraces);

  useEffect(() => {
    const interval = setInterval(() => {
      const newTrace: Trace = { 
        ...mockTraces[Math.floor(Math.random() * mockTraces.length)], 
        id: `tr-${Math.floor(Math.random() * 1000)}`, 
        timestamp: new Date().toLocaleTimeString() 
      };
      setTraces(prev => [newTrace, ...prev.slice(0, 10)]);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col h-full bg-slate-950">
      <div className="h-14 border-b border-slate-800 flex items-center px-6 bg-slate-900/50 text-white gap-2">
        <Terminal className="w-4 h-4 text-indigo-400" />
        <span className="text-sm font-bold">Trace Explorer</span>
      </div>
      <div className="flex-1 overflow-auto p-6">
        <table className="w-full text-left text-xs">
          <thead className="text-slate-500 uppercase font-bold border-b border-slate-800">
            <tr>
              <th className="pb-3 w-24 text-white">Time</th>
              <th className="pb-3 w-32 text-white">Agent</th>
              <th className="pb-3 w-40 text-white">Event</th>
              <th className="pb-3 text-white">Content</th>
            </tr>
          </thead>
          <tbody className="text-slate-300">
            {traces.map((t) => (
              <tr key={t.id} className="border-b border-slate-800/50 hover:bg-slate-900/50">
                <td className="py-4 font-mono">{t.timestamp}</td>
                <td className="py-4">
                  <span className="bg-slate-800 px-2 py-1 rounded text-indigo-300 font-bold">
                    {t.agent}
                  </span>
                </td>
                <td className="py-4 flex items-center gap-2">
                  {t.status === 'success' ? (
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  ) : (
                    <Clock className="w-3 h-3 text-amber-400" />
                  )} 
                  {t.event}
                </td>
                <td className="py-4 text-slate-500 truncate max-w-xs">{t.content}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}