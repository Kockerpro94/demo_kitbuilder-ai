
import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';

const OrchestrationView: React.FC = () => {
  const [task, setTask] = useState('');
  const [isRouting, setIsRouting] = useState(false);
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [routingLog, setRoutingLog] = useState<string[]>([]);

  const handleRunOrchestration = async () => {
    if (!task.trim()) return;
    setIsRouting(true);
    setRoutingLog([`Analyzing task: "${task}"`]);
    setActiveNode('orchestrator');

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are an AI Orchestrator. Given the user task: "${task}", decide which model node to use: "GPT-4 Turbo" (for complex reasoning), "Llama 3" (for local/fast tasks), or "Claude 3" (for creative/nuanced tasks). Return a JSON object with "node", "reason", and a brief "stepLog" array of what the orchestrator is doing.`,
        config: { responseMimeType: 'application/json' }
      });

      const data = JSON.parse(response.text || '{}');
      
      // Simulate orchestration sequence
      setTimeout(() => {
        setRoutingLog(prev => [...prev, ... (data.stepLog || ["Parsing intent...", "Checking node availability..."])]);
        
        setTimeout(() => {
          const nodeKey = data.node?.toLowerCase().includes('gpt') ? 'gpt' : 
                          data.node?.toLowerCase().includes('llama') ? 'llama' : 'claude';
          setActiveNode(nodeKey);
          setRoutingLog(prev => [...prev, `Routing to ${data.node || 'selected node'}...`, `Reason: ${data.reason || 'Optimal model for this modality.'}`]);
          setIsRouting(false);
        }, 1500);
      }, 1000);

    } catch (err) {
      console.error(err);
      setRoutingLog(prev => [...prev, "Error: Orchestration failed. Reverting to local fallback."]);
      setActiveNode('llama');
      setIsRouting(false);
    }
  };

  return (
    <div className="flex h-full w-full overflow-hidden">
      <div className="flex-1 relative flex items-center justify-center bg-[#0a0a0a]">
         <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#2547f4 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
         
         {/* Node Map Visualization */}
         <div className="relative w-full h-full max-w-5xl flex items-center justify-center">
            {/* SVG Connections with dynamic lighting */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
               <path d="M 500 300 Q 250 300 200 150" fill="none" stroke={activeNode === 'gpt' ? '#10b981' : '#2547f4'} strokeWidth="2" strokeOpacity={activeNode === 'gpt' ? '0.8' : '0.1'} strokeDasharray={activeNode === 'gpt' ? '0' : '10 5'} className="transition-all duration-700" />
               <path d="M 500 300 Q 750 300 800 150" fill="none" stroke={activeNode === 'claude' ? '#a855f7' : '#2547f4'} strokeWidth="2" strokeOpacity={activeNode === 'claude' ? '0.8' : '0.1'} strokeDasharray={activeNode === 'claude' ? '0' : '10 5'} className="transition-all duration-700" />
               <path d="M 500 300 Q 250 300 200 450" fill="none" stroke={activeNode === 'llama' ? '#2547f4' : '#2547f4'} strokeWidth="2" strokeOpacity={activeNode === 'llama' ? '0.8' : '0.1'} strokeDasharray={activeNode === 'llama' ? '0' : '10 5'} className="transition-all duration-700" />
            </svg>

            {/* Central Node */}
            <div className="relative size-64 flex items-center justify-center">
               {(isRouting || activeNode === 'orchestrator') && <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping"></div>}
               <div className="absolute inset-8 rounded-full bg-primary/10 animate-pulse"></div>
               <div className={`size-48 rounded-full glass-card border-primary/40 flex flex-col items-center justify-center shadow-[0_0_50px_rgba(37,71,244,0.4)] relative z-10 backdrop-blur-3xl transition-transform ${isRouting ? 'scale-110' : ''}`}>
                  <span className={`material-symbols-outlined text-5xl text-primary mb-2 ${isRouting ? 'animate-spin' : ''}`}>hub</span>
                  <h3 className="text-xl font-black">Orchestrator</h3>
                  <p className="text-[10px] font-mono text-primary/80 mt-1 uppercase">v.2.4.0 active</p>
               </div>
            </div>

            {/* Satellite Nodes */}
            <div className={`absolute top-20 left-20 glass-card p-5 rounded-2xl w-64 border-l-4 transition-all duration-500 ${activeNode === 'gpt' ? 'border-l-emerald-500 scale-110 shadow-[0_0_30px_rgba(16,185,129,0.3)] bg-emerald-500/5' : 'border-l-transparent opacity-40 grayscale'}`}>
               <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                     <span className="material-symbols-outlined text-emerald-500 text-sm font-bold">bolt</span>
                     <h4 className="font-bold text-sm">GPT-4 Turbo</h4>
                  </div>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${activeNode === 'gpt' ? 'text-emerald-500 bg-emerald-500/10' : 'text-slate-500 bg-white/5'}`}>
                    {activeNode === 'gpt' ? 'Active' : 'Standby'}
                  </span>
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div><p className="text-[10px] text-slate-500 uppercase font-bold">Latency</p><p className="text-xs font-mono">142ms</p></div>
                  <div><p className="text-[10px] text-slate-500 uppercase font-bold">Load</p><p className="text-xs font-mono">42%</p></div>
               </div>
            </div>

            <div className={`absolute bottom-20 left-20 glass-card p-5 rounded-2xl w-64 border-l-4 transition-all duration-500 ${activeNode === 'llama' ? 'border-l-primary scale-110 shadow-[0_0_30px_rgba(37,71,244,0.3)] bg-primary/5' : 'border-l-transparent opacity-40 grayscale'}`}>
               <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                     <span className="material-symbols-outlined text-primary text-sm font-bold">memory</span>
                     <h4 className="font-bold text-sm">Llama 3 (Local)</h4>
                  </div>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${activeNode === 'llama' ? 'text-primary bg-primary/10' : 'text-slate-500 bg-white/5'}`}>
                    {activeNode === 'llama' ? 'Active' : 'Standby'}
                  </span>
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div><p className="text-[10px] text-slate-500 uppercase font-bold">Latency</p><p className="text-xs font-mono">45ms</p></div>
                  <div><p className="text-[10px] text-slate-500 uppercase font-bold">Load</p><p className="text-xs font-mono">12%</p></div>
               </div>
            </div>

            <div className={`absolute top-20 right-20 glass-card p-5 rounded-2xl w-64 border-l-4 transition-all duration-500 ${activeNode === 'claude' ? 'border-l-purple-500 scale-110 shadow-[0_0_30px_rgba(168,85,247,0.3)] bg-purple-500/5' : 'border-l-transparent opacity-40 grayscale'}`}>
               <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                     <span className="material-symbols-outlined text-purple-400 text-sm font-bold">psychology</span>
                     <h4 className="font-bold text-sm">Claude 3 Opus</h4>
                  </div>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${activeNode === 'claude' ? 'text-purple-500 bg-purple-500/10' : 'text-slate-500 bg-white/5'}`}>
                    {activeNode === 'claude' ? 'Active' : 'Standby'}
                  </span>
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div><p className="text-[10px] text-slate-500 uppercase font-bold">Latency</p><p className="text-xs font-mono">210ms</p></div>
                  <div><p className="text-[10px] text-slate-500 uppercase font-bold">Load</p><p className="text-xs font-mono">8%</p></div>
               </div>
            </div>
         </div>

         {/* Command Input Overaly */}
         <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full max-w-lg px-6">
            <div className="glass-card p-2 rounded-2xl flex gap-2 shadow-2xl border-white/10">
               <input 
                 value={task}
                 onChange={(e) => setTask(e.target.value)}
                 onKeyDown={(e) => e.key === 'Enter' && handleRunOrchestration()}
                 placeholder="Input task for AI Routing..." 
                 className="flex-1 bg-transparent border-none focus:ring-0 text-sm px-4"
               />
               <button 
                 onClick={handleRunOrchestration}
                 disabled={isRouting}
                 className="px-6 py-2.5 bg-primary text-white font-bold rounded-xl flex items-center gap-2 hover:bg-primary-dark transition-all disabled:opacity-50"
               >
                 {isRouting ? <span className="material-symbols-outlined animate-spin">autorenew</span> : <span className="material-symbols-outlined">play_arrow</span>}
                 {isRouting ? 'Routing...' : 'Run'}
               </button>
            </div>
         </div>
      </div>

      <aside className="w-[400px] bg-[#111218] border-l border-white/10 p-8 space-y-8 overflow-y-auto z-20">
         <div className="space-y-2">
            <h3 className="text-xl font-bold">Orchestration Log</h3>
            <p className="text-xs text-slate-500">Live decision path tracking</p>
         </div>
         
         <div className="space-y-4 font-mono text-[11px] h-[300px] overflow-y-auto bg-black/40 p-4 rounded-xl border border-white/5">
            {routingLog.length === 0 ? (
               <div className="h-full flex flex-col items-center justify-center text-slate-700 text-center space-y-2">
                  <span className="material-symbols-outlined text-4xl">terminal</span>
                  <p>Awaiting task input...</p>
               </div>
            ) : (
               routingLog.map((log, i) => (
                  <div key={i} className="flex gap-2">
                    <span className="text-primary">&gt;</span>
                    <span className="text-slate-300">{log}</span>
                  </div>
               ))
            )}
         </div>

         <div className="space-y-6">
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Node Status</label>
            <div className="space-y-3">
               {[
                 { name: 'Primary Cluster', status: 'Online', color: 'emerald-500' },
                 { name: 'Edge Nodes', status: 'Optimal', color: 'emerald-500' },
                 { name: 'Gateway', status: 'Secure', color: 'primary' },
               ].map(n => (
                 <div key={n.name} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                   <span className="text-sm font-medium">{n.name}</span>
                   <div className="flex items-center gap-2">
                     <span className="text-[10px] text-slate-500">{n.status}</span>
                     <div className={`size-2 rounded-full bg-${n.color}`}></div>
                   </div>
                 </div>
               ))}
            </div>
         </div>

         <div className="p-5 rounded-2xl bg-gradient-to-br from-primary/20 to-transparent border border-white/5 text-center">
            <p className="text-xs text-slate-400 mb-4">Orchestration metrics are based on real-time API latency and model context windows.</p>
            <button className="text-xs font-bold text-primary hover:underline flex items-center justify-center gap-1 w-full">
              Read Documentation <span className="material-symbols-outlined text-[14px]">open_in_new</span>
            </button>
         </div>
      </aside>
    </div>
  );
};

export default OrchestrationView;
