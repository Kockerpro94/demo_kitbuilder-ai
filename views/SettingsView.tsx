
import React, { useState } from 'react';
import { Integration } from '../types';

const SettingsView: React.FC = () => {
  const [integrations, setIntegrations] = useState<Integration[]>([
    { id: '1', name: 'OpenAI GPT-4', description: 'Large Language Model connection for text generation.', icon: 'neurology', active: true, color: 'slate-800' },
    { id: '2', name: 'Stripe Payments', description: 'Process subscriptions and one-time payments securely.', icon: 'payments', active: true, color: 'blue-600' },
    { id: '3', name: 'AWS S3 Bucket', description: 'Object storage for generated assets and uploads.', icon: 'cloud_queue', active: false, color: 'orange-500' },
    { id: '4', name: 'SendGrid SMTP', description: 'Transactional email delivery for user notifications.', icon: 'mail', active: true, color: 'blue-400' },
  ]);

  const [activeTab, setActiveTab] = useState('Integrations');
  const [searchQuery, setSearchQuery] = useState('');

  const toggleIntegration = (id: string) => {
    setIntegrations(prev => prev.map(i => i.id === id ? { ...i, active: !i.active } : i));
  };

  const filteredIntegrations = integrations.filter(i => 
    i.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    i.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto p-12 space-y-12">
       <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div className="space-y-2">
            <nav className="flex gap-2 text-sm text-slate-500 mb-4">
               <span>Home</span> <span className="material-symbols-outlined text-sm">chevron_right</span>
               <span>Settings</span> <span className="material-symbols-outlined text-sm">chevron_right</span>
               <span className="text-primary font-bold">{activeTab}</span>
            </nav>
            <h2 className="text-5xl font-black tracking-tight">System Configuration</h2>
            <p className="text-xl text-slate-400 max-w-2xl">Manage your AI model connections, data pipelines, and third-party API keys securely.</p>
          </div>
          <button className="px-8 py-3 bg-primary rounded-xl font-bold shadow-lg shadow-primary/30 hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px]">save</span>
            Save Changes
          </button>
       </header>

       <div className="border-b border-white/10">
         <div className="flex gap-8 overflow-x-auto">
            {['General', 'API Keys', 'Billing', 'Integrations', 'Notifications'].map(tab => (
              <button 
                key={tab} 
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-sm font-bold tracking-wide transition-all whitespace-nowrap ${tab === activeTab ? 'text-primary border-b-2 border-primary' : 'text-slate-500 hover:text-white'}`}
              >
                {tab}
              </button>
            ))}
         </div>
       </div>

       <div className="flex gap-4">
         <div className="relative flex-1">
           <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">search</span>
           <input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#1c1f2e] border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-primary/50" 
              placeholder="Filter integrations (e.g. OpenAI, Stripe)..." 
           />
         </div>
         <button className="px-6 py-3 bg-[#1c1f2e] border border-white/10 rounded-xl text-sm font-bold text-slate-400 flex items-center gap-2 hover:bg-white/5">
           <span className="material-symbols-outlined text-[18px]">tune</span>
           Filters
         </button>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {filteredIntegrations.map(i => (
           <div key={i.id} className="glass-card p-6 rounded-2xl space-y-6 relative overflow-hidden group">
              {i.active && <div className="absolute top-6 right-6 size-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></div>}
              <div className={`size-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:scale-110 transition-transform`}>
                 <span className="material-symbols-outlined text-3xl">{i.icon}</span>
              </div>
              <div className="space-y-1">
                <h4 className="text-xl font-bold group-hover:text-primary transition-colors">{i.name}</h4>
                <p className="text-sm text-slate-500 h-10 line-clamp-2">{i.description}</p>
              </div>
              <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                 <div className="flex items-center gap-3">
                   <button 
                     onClick={() => toggleIntegration(i.id)}
                     className={`w-10 h-5 rounded-full relative transition-colors ${i.active ? 'bg-primary' : 'bg-slate-700'}`}
                   >
                      <div className={`absolute top-0.5 size-4 bg-white rounded-full transition-all ${i.active ? 'left-[22px]' : 'left-0.5'}`}></div>
                   </button>
                   <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{i.active ? 'Active' : 'Inactive'}</span>
                 </div>
                 <button className="text-sm font-bold text-slate-400 hover:text-white flex items-center gap-1 transition-colors">
                   {i.active ? 'Configure' : 'Connect'}
                   <span className="material-symbols-outlined text-sm">{i.active ? 'arrow_forward' : 'link'}</span>
                 </button>
              </div>
           </div>
         ))}
         <div className="border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center gap-4 group hover:border-primary/50 cursor-pointer p-6 transition-all min-h-[220px]">
            <div className="size-14 rounded-full bg-white/5 flex items-center justify-center text-slate-500 group-hover:bg-primary group-hover:text-white transition-all">
               <span className="material-symbols-outlined text-3xl">add</span>
            </div>
            <div className="text-center">
              <h4 className="font-bold">Add Integration</h4>
              <p className="text-xs text-slate-600">Browse 50+ other apps</p>
            </div>
         </div>
       </div>
    </div>
  );
};

export default SettingsView;
