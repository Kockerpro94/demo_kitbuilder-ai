
import React, { useState, useEffect } from 'react';

const SystemMonitorView: React.FC = () => {
  const [gpuTemp, setGpuTemp] = useState(64);
  const [activeUsers, setActiveUsers] = useState(842);
  const [loadPoints, setLoadPoints] = useState<number[]>(new Array(7).fill(0).map(() => Math.random() * 100));

  useEffect(() => {
    const interval = setInterval(() => {
      setGpuTemp(prev => Math.min(85, Math.max(50, prev + (Math.random() - 0.5) * 4)));
      setActiveUsers(prev => Math.max(100, prev + Math.floor((Math.random() - 0.5) * 20)));
      setLoadPoints(prev => [...prev.slice(1), Math.random() * 100]);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-8 space-y-6">
      <header className="glass-card p-8 rounded-2xl flex justify-between items-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-full bg-primary/5 blur-[80px]"></div>
        <div className="space-y-1 relative z-10">
          <div className="flex items-center gap-3">
            <h2 className="text-3xl font-black">System Monitor // V.18</h2>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-500 border border-emerald-500/30 text-[10px] font-bold uppercase tracking-widest animate-pulse">Live</span>
          </div>
          <p className="text-slate-400 text-sm flex items-center gap-2">
            <span className="size-2 rounded-full bg-emerald-500 shadow-[0_0_10px_#10b981]"></span>
            Real-time Data Streaming
          </p>
        </div>
        <div className="flex gap-4 relative z-10">
          <button className="px-5 py-2.5 rounded-xl bg-surface-dark border border-white/10 text-sm font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">download</span>
            Export Log
          </button>
          <button className="px-6 py-2.5 rounded-xl bg-primary text-white font-bold shadow-lg shadow-primary/40 flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px] animate-spin" style={{ animationDuration: '3s' }}>refresh</span>
            Refresh
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Kits', value: '14,203', icon: 'inventory_2', trend: '+12%', color: 'primary' },
          { label: 'GPU Temp', value: `${gpuTemp.toFixed(1)}°C`, icon: 'thermometer', trend: gpuTemp > 75 ? 'Warning' : 'Optimal', color: gpuTemp > 75 ? 'orange-500' : 'emerald-500' },
          { label: 'Avg Gen Time', value: '3.2s', icon: 'timer', trend: '-0.4s', color: 'orange-500' },
          { label: 'Active Users', value: activeUsers.toLocaleString(), icon: 'group', trend: '+5%', color: 'purple-500' },
        ].map(stat => (
          <div key={stat.label} className="glass-card p-6 rounded-2xl space-y-4 group">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{stat.label}</span>
              <span className={`material-symbols-outlined text-${stat.color}`}>{stat.icon}</span>
            </div>
            <div className="flex items-end justify-between">
              <p className="text-4xl font-black">{stat.value}</p>
              <span className={`text-[10px] font-bold px-2 py-1 rounded bg-emerald-500/10 text-emerald-500`}>{stat.trend}</span>
            </div>
            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <div className={`h-full bg-primary shadow-lg shadow-primary/50 transition-all duration-1000`} style={{ width: stat.label === 'GPU Temp' ? `${(gpuTemp/100)*100}%` : '66%' }}></div>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card p-8 rounded-2xl h-[400px] flex flex-col">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h3 className="text-xl font-bold">System Load vs User Activity</h3>
            <p className="text-sm text-slate-500">Real-time comparison over the last 24 hours</p>
          </div>
          <div className="flex gap-6">
            <div className="flex items-center gap-2"><div className="size-3 rounded-full bg-primary shadow-[0_0_8px_#2547f4]"></div><span className="text-sm font-bold">User Activity</span></div>
            <div className="flex items-center gap-2"><div className="size-3 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></div><span className="text-sm font-bold">System Load</span></div>
          </div>
        </header>
        <div className="flex-1 relative">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1000 200">
            <path d={`M0 ${200-loadPoints[0]} Q250 ${200-loadPoints[1]} 500 ${200-loadPoints[3]} Q750 ${200-loadPoints[5]} 1000 ${200-loadPoints[6]}`} fill="none" stroke="#2547f4" strokeWidth="4" className="transition-all duration-1000" />
            <path d="M0 180 Q250 180 500 100 Q750 100 1000 160" fill="none" stroke="#10b981" strokeWidth="2" strokeDasharray="8 8" />
            <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#2547f4" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#2547f4" stopOpacity="0" />
            </linearGradient>
            <path d={`M0 ${200-loadPoints[0]} Q250 ${200-loadPoints[1]} 500 ${200-loadPoints[3]} Q750 ${200-loadPoints[5]} 1000 ${200-loadPoints[6]} V200 H0 Z`} fill="url(#g1)" className="transition-all duration-1000" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default SystemMonitorView;
