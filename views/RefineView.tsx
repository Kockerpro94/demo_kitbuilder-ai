
import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';

interface KitItem {
  id: string;
  name: string;
  desc: string;
  image: string;
  isRegenerating?: boolean;
}

const RefineView: React.FC = () => {
  const [items, setItems] = useState<KitItem[]>([
    { id: '1', name: 'Matte Thermal Bottle', desc: 'Double-walled stainless steel, 500ml.', image: 'https://picsum.photos/seed/bottle/400/300' },
    { id: '2', name: 'Recycled Notebook', desc: 'Stone paper pages, lay-flat binding.', image: 'https://picsum.photos/seed/notebook/400/300' },
    { id: '3', name: 'Bamboo Pen Set', desc: 'Refillable ink, biodegradable body.', image: 'https://picsum.photos/seed/pen/400/300' },
  ]);

  const steps = [
    { label: 'Idea', icon: 'check', status: 'completed' },
    { label: 'Analysis', icon: 'check', status: 'completed' },
    { label: 'Refine', icon: 'tune', status: 'active' },
    { label: 'Export', icon: 'ios_share', status: 'upcoming' },
  ];

  const handleRegenerateItem = async (id: string) => {
    setItems(items.map(item => item.id === id ? { ...item, isRegenerating: true } : item));
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      // 1. Generate Metadata
      const metaResponse = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Suggest a unique, eco-friendly corporate gift item to replace one in a kit. Return a JSON object with "name" and "description" (max 10 words).`,
        config: { responseMimeType: 'application/json' }
      });
      
      const data = JSON.parse(metaResponse.text || '{}');
      const itemName = data.name || 'New Item';
      const itemDesc = data.description || 'A unique addition to your kit.';

      // 2. Generate Image
      const imageResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: `A professional studio product shot of a high-end "${itemName}". Description: ${itemDesc}. Clean minimalistic aesthetic, soft lighting, 4k detail.` }]
        },
        config: {
          imageConfig: { aspectRatio: "1:1" }
        }
      });

      let imageUrl = `https://picsum.photos/seed/${Math.random()}/400/300`;
      for (const part of imageResponse.candidates[0].content.parts) {
        if (part.inlineData) {
          imageUrl = `data:image/png;base64,${part.inlineData.data}`;
          break;
        }
      }

      setItems(items.map(item => 
        item.id === id 
          ? { 
              ...item, 
              name: itemName, 
              desc: itemDesc, 
              image: imageUrl,
              isRegenerating: false 
            } 
          : item
      ));
    } catch (err) {
      console.error('Failed to regenerate item', err);
      setItems(items.map(item => item.id === id ? { ...item, isRegenerating: false } : item));
    }
  };

  const handleAddItem = async () => {
    const newItemId = Date.now().toString();
    const placeholderItem: KitItem = { 
      id: newItemId, 
      name: 'Generating...', 
      desc: 'Orchestrating new component...', 
      image: 'https://picsum.photos/seed/loading/400/300', 
      isRegenerating: true 
    };
    setItems([...items, placeholderItem]);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const metaResponse = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Suggest one more eco-friendly corporate swag item. Return JSON with "name" and "description".`,
        config: { responseMimeType: 'application/json' }
      });
      
      const data = JSON.parse(metaResponse.text || '{}');
      const itemName = data.name || 'Bonus Item';
      const itemDesc = data.description || 'Eco-curated asset.';

      const imageResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: `A professional studio product photo of a high-end "${itemName}". Description: ${itemDesc}. Minimalistic, white background, product photography style.` }]
        },
        config: {
          imageConfig: { aspectRatio: "1:1" }
        }
      });

      let imageUrl = `https://picsum.photos/seed/${Math.random()}/400/300`;
      for (const part of imageResponse.candidates[0].content.parts) {
        if (part.inlineData) {
          imageUrl = `data:image/png;base64,${part.inlineData.data}`;
          break;
        }
      }

      setItems(prev => prev.map(item => 
        item.id === newItemId 
          ? { 
              ...item, 
              name: itemName, 
              desc: itemDesc, 
              image: imageUrl,
              isRegenerating: false 
            } 
          : item
      ));
    } catch (err) {
      setItems(prev => prev.filter(i => i.id !== newItemId));
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      {/* Stepper */}
      <div className="relative w-full max-w-4xl mx-auto py-12 mb-8">
        <div className="absolute top-1/2 left-0 w-full h-1 bg-white/5 -translate-y-1/2 rounded-full"></div>
        <div className="absolute top-1/2 left-0 w-2/3 h-1 -translate-y-1/2 bg-gradient-to-r from-primary to-blue-400 rounded-full shadow-[0_0_10px_rgba(37,71,244,0.5)]"></div>
        <div className="relative flex justify-between w-full">
          {steps.map((s, i) => (
            <div key={s.label} className="flex flex-col items-center gap-3 relative">
              <div className={`size-12 rounded-full flex items-center justify-center border transition-all duration-500 z-10 ${
                s.status === 'active' 
                  ? 'bg-primary/20 border-primary text-white shadow-[0_0_20px_rgba(37,71,244,0.4)] scale-125' 
                  : s.status === 'completed'
                  ? 'bg-surface-dark border-primary/50 text-primary'
                  : 'bg-surface-dark border-white/10 text-slate-600'
              }`}>
                <span className={`material-symbols-outlined ${s.status === 'active' ? 'animate-pulse' : ''}`}>{s.icon}</span>
              </div>
              <span className={`text-[10px] uppercase font-bold tracking-[0.2em] absolute -bottom-8 ${s.status === 'active' ? 'text-white' : 'text-slate-500'}`}>
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card rounded-3xl p-10 mt-12 space-y-10">
        <header className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/5">
            <span className="size-1.5 rounded-full bg-primary animate-pulse"></span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Orchestrating Workspace</span>
          </div>
          <h2 className="text-5xl font-black text-white leading-tight">Refine Your Kit Components</h2>
          <p className="text-lg text-slate-400">Our AI has curated these items based on your prompt "Eco-friendly Corporate Welcome Pack". Select items to keep or regenerate.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map(item => (
            <div key={item.id} className="group glass-card rounded-2xl overflow-hidden border-white/5 hover:border-primary/50 transition-all">
              <div className="aspect-[4/3] relative overflow-hidden bg-slate-800">
                {item.isRegenerating ? (
                  <div className="absolute inset-0 animate-shimmer flex items-center justify-center">
                    <span className="material-symbols-outlined text-4xl text-primary/40 animate-spin">autorenew</span>
                  </div>
                ) : (
                  <img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                )}
                {!item.isRegenerating && (
                  <div className="absolute top-3 right-3 size-6 bg-primary rounded-full flex items-center justify-center text-white shadow-lg">
                    <span className="material-symbols-outlined text-[16px] font-bold">check</span>
                  </div>
                )}
              </div>
              <div className="p-4 space-y-1">
                <h4 className="font-bold text-white text-lg truncate">{item.name}</h4>
                <p className="text-xs text-slate-500 line-clamp-2 min-h-[32px]">{item.desc}</p>
                <button 
                  disabled={item.isRegenerating}
                  onClick={() => handleRegenerateItem(item.id)}
                  className="pt-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-primary hover:text-white transition-colors disabled:opacity-50"
                >
                  <span className={`material-symbols-outlined text-[14px] ${item.isRegenerating ? 'animate-spin' : ''}`}>autorenew</span>
                  {item.isRegenerating ? 'Imaging...' : 'Regenerate Item'}
                </button>
              </div>
            </div>
          ))}
          <button 
            onClick={handleAddItem}
            className="glass-card rounded-2xl border-dashed border-white/10 flex flex-col items-center justify-center min-h-[250px] hover:border-primary/50 transition-all group w-full"
          >
            <div className="size-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary transition-colors mb-4">
              <span className="material-symbols-outlined text-slate-400 group-hover:text-white">add</span>
            </div>
            <h4 className="font-bold">Add Component</h4>
            <p className="text-xs text-slate-500 mt-1">AI-Curated catalog</p>
          </button>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <button className="flex items-center gap-2 px-6 py-3 rounded-full font-bold hover:bg-white/5 transition-colors">
            <span className="material-symbols-outlined">arrow_back</span>
            Back to Analysis
          </button>
          <div className="flex items-center gap-6">
            <span className="text-xs text-slate-500 hidden md:block">Real-time sync active</span>
            <button className="flex items-center gap-3 px-10 py-4 bg-primary rounded-full font-bold shadow-lg shadow-primary/30 hover:scale-105 active:scale-95 transition-all">
              Finalize Kit
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RefineView;
