
import React, { useState } from 'react';

interface ExportFormat {
  name: string;
  desc: string;
  size: string;
  tag: string;
  icon: string;
  color: string;
  featured?: boolean;
}

const ExportView: React.FC = () => {
  const [exporting, setExporting] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState<string[]>([]);

  const formats: ExportFormat[] = [
    { name: 'Production PDF', desc: 'Vector-based layout optimized for professional printing.', size: '24.5 MB', tag: 'High Res', icon: 'picture_as_pdf', color: 'red' },
    { name: 'Raw Data JSON', desc: 'Complete dataset including style tokens and geometry.', size: '2.1 MB', tag: 'Metadata', icon: 'data_object', color: 'yellow' },
    { name: 'Visual Assets PNG', desc: 'High-fidelity raster exports with transparent backgrounds.', size: '15.8 MB', tag: 'Recommended', icon: 'image', color: 'blue', featured: true },
    { name: 'Project Archive', desc: 'Compressed ZIP containing all formats and assets.', size: '42.4 MB', tag: 'All-in-one', icon: 'folder_zip', color: 'purple' },
  ];

  const handleDownload = (name: string) => {
    if (exporting) return;
    setExporting(name);
    setProgress(0);
    
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setExporting(null);
          setCompleted(c => [...c, name]);
          return 100;
        }
        return prev + Math.random() * 20;
      });
    }, 400);
  };

  return (
    <div className="max-w-6xl mx-auto p-12">
      <header className="mb-12 space-y-4">
        <div className="flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 w-fit px-3 py-1">
          <span className="material-symbols-outlined text-primary text-[16px]">verified</span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Variant 12 of 24 Verified</span>
        </div>
        <h2 className="text-5xl font-black tracking-tight">Export Configuration</h2>
        <p className="text-xl text-slate-400">Choose a high-fidelity format to download your generated assets.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {formats.map((f) => (
          <div 
            key={f.name} 
            className={`glass-card p-8 rounded-2xl flex flex-col justify-between h-80 relative group hover:-translate-y-2 transition-all ${f.featured ? 'ring-2 ring-primary/50 bg-primary/5' : ''}`}
          >
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className={`size-14 rounded-2xl flex items-center justify-center border border-white/5 bg-${f.color}-500/10 text-${f.color}-400`}>
                  <span className="material-symbols-outlined text-3xl">{f.icon}</span>
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${f.featured ? 'bg-primary/20 text-primary' : 'bg-white/5 text-slate-500'}`}>
                  {completed.includes(f.name) ? 'Downloaded' : f.tag}
                </span>
              </div>
              <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">{f.name}</h3>
              <p className="text-sm text-slate-400 mt-2">{f.desc}</p>
            </div>

            <div className="space-y-4">
              {exporting === f.name && (
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase">
                    <span>Exporting Assets...</span>
                    <span>{Math.floor(progress)}%</span>
                  </div>
                  <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-primary transition-all duration-300" style={{ width: `${progress}%` }}></div>
                  </div>
                </div>
              )}
              
              <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-600">{f.size}</span>
                <button 
                  disabled={!!exporting}
                  onClick={() => handleDownload(f.name)}
                  className={`flex items-center gap-2 text-sm font-bold transition-all disabled:opacity-30 ${completed.includes(f.name) ? 'text-emerald-500' : f.featured ? 'px-4 py-2 bg-primary text-white rounded-lg shadow-lg shadow-primary/30' : 'text-slate-300 hover:text-white'}`}
                >
                  {completed.includes(f.name) ? 'Download Again' : 'Download'}
                  <span className={`material-symbols-outlined text-[18px] ${f.featured && !exporting ? 'animate-bounce' : ''}`}>
                    {completed.includes(f.name) ? 'verified' : 'download'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-1">
          <p className="font-bold">Need a different format?</p>
          <p className="text-sm text-slate-500">Custom export configurations are available in settings.</p>
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 font-bold hover:bg-white/10 transition-all">Export Settings</button>
          <button className="px-6 py-3 rounded-xl bg-white text-black font-bold hover:bg-slate-200 transition-all flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px]">layers</span>
            Batch Export All
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExportView;
