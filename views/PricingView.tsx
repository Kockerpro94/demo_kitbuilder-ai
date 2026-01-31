
import React from 'react';

const PricingView: React.FC = () => {
  const tiers = [
    { name: 'Silver', price: '29', desc: 'The Hobbyist', icon: 'interests', features: ['50 AI Generations / mo', 'Standard Quality Export', 'Community Access'], color: 'slate' },
    { name: 'Gold', price: '79', desc: 'The Professional', icon: 'workspace_premium', features: ['500 AI Generations / mo', 'Fast Processing Queue', 'Commercial License', 'High-Res Downloads'], color: 'amber', popular: true },
    { name: 'Diamond', price: '199', desc: 'The Agency', icon: 'diamond', features: ['Unlimited Generations', 'API Access', 'White-labeling', '24/7 Priority Support'], color: 'blue' },
  ];

  return (
    <div className="max-w-6xl mx-auto py-20 px-6 text-center space-y-12">
      <header className="space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary mb-4">
          <span className="size-1.5 rounded-full bg-primary animate-pulse"></span>
          Flexible Plans for Every Creator
        </div>
        <h2 className="text-6xl font-black tracking-tight leading-tight">Choose how you <span className="text-primary">build.</span></h2>
        <p className="text-xl text-slate-400">Unlock your full potential with our premium AI generation tools. Generate kits, export assets, and scale your production.</p>
        
        <div className="pt-8 flex justify-center">
          <div className="bg-surface-dark border border-white/10 p-1 rounded-2xl flex items-center">
            <button className="px-6 py-2 rounded-xl text-sm font-bold text-slate-500">Monthly</button>
            <button className="px-6 py-2 rounded-xl text-sm font-bold text-white bg-white/10 shadow-sm flex items-center gap-2">
              Yearly <span className="text-primary text-[10px]">-20%</span>
            </button>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-8">
        {tiers.map(t => (
          <div 
            key={t.name} 
            className={`glass-card p-10 rounded-3xl flex flex-col text-left transition-all duration-500 hover:-translate-y-4 relative ${
              t.popular ? 'scale-105 border-amber-500/30 bg-amber-500/[0.02] shadow-[0_0_50px_rgba(245,158,11,0.1)]' : ''
            }`}
          >
            {t.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 text-[10px] font-bold uppercase tracking-widest text-white shadow-xl">
                Most Popular
              </div>
            )}
            <div className="mb-8">
              <div className={`size-14 rounded-2xl bg-${t.color}-500/20 text-${t.color}-500 flex items-center justify-center mb-6`}>
                <span className="material-symbols-outlined text-4xl">{t.icon}</span>
              </div>
              <h3 className="text-2xl font-bold">{t.name}</h3>
              <p className="text-sm text-slate-500 mt-1">{t.desc}</p>
            </div>
            <div className="mb-10">
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-black tracking-tighter">${t.price}</span>
                <span className="text-slate-500 text-sm font-bold">/month</span>
              </div>
              <p className="text-[10px] uppercase font-bold text-slate-600 mt-2 tracking-widest">Billed annually</p>
            </div>
            <ul className="space-y-4 flex-1 mb-10">
              {t.features.map(f => (
                <li key={f} className="flex items-center gap-3 text-sm text-slate-300">
                  <span className={`material-symbols-outlined text-[18px] ${t.popular ? 'text-amber-500' : 'text-slate-500'}`}>check_circle</span>
                  {f}
                </li>
              ))}
            </ul>
            <button className={`w-full py-4 rounded-2xl font-bold transition-all ${
              t.popular 
                ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                : 'bg-white/5 border border-white/10 hover:bg-white/10'
            }`}>
              {t.name === 'Diamond' ? 'Contact for Diamond' : `Get ${t.name}`}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PricingView;
