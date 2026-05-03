import { useState, useCallback, useRef } from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  Panel, 
  MarkerType, 
  Handle, 
  Position,
  useNodesState,
  useEdgesState,
  addEdge
} from 'reactflow';
import type { Connection, Edge, ReactFlowInstance } from 'reactflow';
import 'reactflow/dist/style.css';
import { Cpu, Database, MessageSquare, Play, Zap, Settings2, Sliders, X, Loader2, Plus, Globe, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Custom Node UI ---
const CustomNode = ({ data, selected }: any) => {
  const Icon = data.icon || Zap;
  const status = data.status || 'idle';
  const isActive = status === 'processing';
  const isDone = status === 'done';

  return (
    <div className={`px-4 py-3 rounded-xl border-2 bg-slate-900 transition-all duration-300 w-[180px] ${
      selected ? 'border-indigo-500 ring-4 ring-indigo-500/20' : 
      isActive ? 'border-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.4)] scale-105' : 
      isDone ? 'border-emerald-500/50' : 'border-slate-800 hover:border-slate-700'
    }`}>
      <Handle type="target" position={Position.Top} className="w-2 h-2 !bg-indigo-500 border-none" />
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg transition-all duration-300 ${
          isActive ? 'bg-indigo-600 text-white animate-pulse' : 
          isDone ? 'bg-emerald-500/20 text-emerald-400' : 
          data.color || 'bg-slate-800 text-slate-500'
        }`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="overflow-hidden text-left">
          <p className="text-[9px] font-black text-slate-500 uppercase tracking-tighter">{data.type || 'Logic'}</p>
          <p className="text-sm font-bold text-slate-100 truncate">{data.label}</p>
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} className="w-2 h-2 !bg-indigo-500 border-none" />
    </div>
  );
};

const nodeTypes = { custom: CustomNode };

const initialNodes = [
  { id: '1', type: 'custom', position: { x: 250, y: 50 }, data: { label: 'Query Ingest', type: 'Input', icon: MessageSquare, status: 'idle', color: 'bg-blue-500/10 text-blue-400' } },
  { id: '2', type: 'custom', position: { x: 250, y: 200 }, data: { label: 'GPT-4o Router', type: 'LLM Node', icon: Cpu, status: 'idle', color: 'bg-purple-500/10 text-purple-400' } },
];

const initialEdges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2', animated: false, markerEnd: { type: MarkerType.ArrowClosed, color: '#334155' }, style: { stroke: '#334155', strokeWidth: 2 } },
];

export default function OrchestrationView() {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [selectedNode, setSelectedNode] = useState<any>(null);

  // --- Actions ---
  const deleteNode = useCallback(() => {
    if (!selectedNode) return;
    setNodes((nds) => nds.filter((n) => n.id !== selectedNode.id));
    setEdges((eds) => eds.filter((e) => e.source !== selectedNode.id && e.target !== selectedNode.id));
    setSelectedNode(null);
  }, [selectedNode, setNodes, setEdges]);

  const simulateRun = useCallback(async () => {
    if (isRunning) return;
    setIsRunning(true);
    setNodes(nds => nds.map(n => ({ ...n, data: { ...n.data, status: 'idle' } })));
    setEdges(eds => eds.map(e => ({ ...e, animated: false, style: { stroke: '#334155', strokeWidth: 2 } })));

    for (const node of nodes) {
      setNodes(nds => nds.map(n => n.id === node.id ? { ...n, data: { ...n.data, status: 'processing' } } : n));
      await new Promise(r => setTimeout(r, 800));
      setNodes(nds => nds.map(n => n.id === node.id ? { ...n, data: { ...n.data, status: 'done' } } : n));
      setEdges(eds => eds.map(e => e.source === node.id ? { ...e, animated: true, style: { stroke: '#6366f1', strokeWidth: 3 } } : e));
    }
    setIsRunning(false);
  }, [isRunning, nodes, setNodes, setEdges]);

  // --- Drag and Drop ---
  const onDragStart = (event: React.DragEvent, nodeType: string, label: string, iconName: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.setData('label', label);
    event.dataTransfer.setData('icon', iconName);
    event.dataTransfer.effectAllowed = 'move';
  };

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      if (!reactFlowWrapper.current || !reactFlowInstance) return;

      const type = event.dataTransfer.getData('application/reactflow');
      const label = event.dataTransfer.getData('label');
      const iconKey = event.dataTransfer.getData('icon');

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const iconMap: any = { Cpu, Database, Shield, Globe, Zap };
      
      const newNode = {
        id: `node_${Math.random().toString(36).substr(2, 9)}`,
        type: 'custom',
        position,
        data: { 
          label, 
          type: type.toUpperCase(), 
          icon: iconMap[iconKey] || Zap,
          status: 'idle',
          color: 'bg-indigo-500/10 text-indigo-400'
        },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes]
  );

  const onConnect = useCallback((params: Connection) => setEdges((eds) => addEdge({ ...params, markerEnd: { type: MarkerType.ArrowClosed, color: '#334155' }, style: { stroke: '#334155', strokeWidth: 2 } }, eds)), [setEdges]);

  return (
    <div className="w-full h-full bg-slate-950 flex overflow-hidden">
      <div className="w-64 border-r border-slate-800 bg-slate-900/30 p-6 flex flex-col gap-6 z-20">
        <div>
          <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4 text-left">Node Library</h3>
          <div className="space-y-3">
            {[
              { type: 'llm', label: 'AI Reasoner', icon: Cpu, iconName: 'Cpu' },
              { type: 'db', label: 'Vector Store', icon: Database, iconName: 'Database' },
              { type: 'shield', label: 'Guardrail', icon: Shield, iconName: 'Shield' },
              { type: 'api', label: 'Web Search', icon: Globe, iconName: 'Globe' },
            ].map((tool) => (
              <div
                key={tool.label}
                draggable
                onDragStart={(e) => onDragStart(e, tool.type, tool.label, tool.iconName)}
                className="flex items-center gap-3 p-3 bg-slate-900 border border-slate-800 rounded-xl cursor-grab active:cursor-grabbing hover:border-indigo-500/50 transition-all group"
              >
                <div className="p-2 bg-slate-800 rounded-lg group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  <tool.icon className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-slate-300">{tool.label}</span>
                <Plus className="w-3 h-3 ml-auto text-slate-600 group-hover:text-indigo-400" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 relative" ref={reactFlowWrapper}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onInit={setReactFlowInstance}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onNodeClick={(_, node) => setSelectedNode(node)}
          nodeTypes={nodeTypes}
          fitView
        >
          <Background color="#1e293b" gap={20} />
          <Controls />
          
          <Panel position="top-left" className="m-4">
            <div className="bg-slate-900/90 backdrop-blur-md p-5 rounded-2xl border border-slate-800 shadow-2xl w-64 text-white">
              <div className="flex items-center justify-between mb-4 text-left">
                <h3 className="text-xs font-black uppercase tracking-widest flex items-center gap-2">
                  <Zap className="w-4 h-4 text-indigo-500" /> Pipeline
                </h3>
                {isRunning && <Loader2 className="w-3 h-3 animate-spin text-indigo-400" />}
              </div>
              <button 
                onClick={simulateRun}
                disabled={isRunning}
                className="w-full py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest bg-indigo-600 hover:bg-indigo-500 transition-all flex items-center justify-center gap-2 disabled:bg-slate-800"
              >
                <Play className="w-3 h-3 fill-current" /> {isRunning ? 'Executing' : 'Run Pipeline'}
              </button>
            </div>
          </Panel>
        </ReactFlow>
      </div>

      <AnimatePresence>
        {selectedNode && (
          <motion.div 
            initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 300, opacity: 0 }}
            className="w-80 border-l border-slate-800 bg-slate-900/50 backdrop-blur-xl p-6 z-50 overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-8 text-white">
              <h3 className="font-bold uppercase tracking-wider text-xs flex items-center gap-2">
                <Settings2 className="w-4 h-4 text-indigo-400" /> Node Config
              </h3>
              <button onClick={() => setSelectedNode(null)} className="p-1 hover:bg-slate-800 rounded-lg text-slate-500 hover:text-white transition-colors"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-6">
              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-left">
                <p className="text-[10px] font-black text-slate-600 uppercase mb-1">Active Element</p>
                <p className="text-sm font-bold text-white">{selectedNode.data.label}</p>
              </div>
              <div className="pt-6 border-t border-slate-800 space-y-3">
                <button 
                  onClick={deleteNode} 
                  className="w-full py-3 bg-rose-500/10 hover:bg-rose-600 text-rose-400 hover:text-white rounded-xl text-xs font-bold transition-all border border-rose-500/20 flex items-center justify-center gap-2"
                >
                  <X className="w-4 h-4" /> Delete Node
                </button>
                <button className="w-full py-3 bg-indigo-600/10 hover:bg-indigo-600 text-indigo-400 hover:text-white rounded-xl text-xs font-bold transition-all border border-indigo-500/20 flex items-center justify-center gap-2">
                   <Sliders className="w-4 h-4" /> Save Configuration
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}