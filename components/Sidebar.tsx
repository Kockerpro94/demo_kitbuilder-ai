
import React from 'react';
import { NavLink } from 'react-router-dom';

interface SidebarProps {
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onLogout }) => {
  const navItems = [
    { to: '/', icon: 'dashboard', label: 'Dashboard' },
    { to: '/comparison', icon: 'compare_arrows', label: 'Comparison' },
    { to: '/export', icon: 'output', label: 'Export Center' },
    { to: '/refine', icon: 'auto_fix_high', label: 'Refine' },
    { to: '/orchestration', icon: 'schema', label: 'Orchestration' },
    { to: '/monitor', icon: 'monitoring', label: 'System Monitor' },
    { to: '/pricing', icon: 'workspace_premium', label: 'Pricing' },
    { to: '/settings', icon: 'settings', label: 'Settings' },
  ];

  return (
    <aside className="w-72 hidden lg:flex flex-col border-r border-white/10 bg-[#111218] flex-shrink-0 z-50">
      <div className="flex h-20 items-center gap-3 px-6">
        <div className="flex size-10 items-center justify-center rounded-lg bg-primary/20 text-primary shadow-[0_0_15px_rgba(37,71,244,0.3)]">
          <span className="material-symbols-outlined text-[24px]">deployed_code</span>
        </div>
        <div>
          <h1 className="text-lg font-bold leading-none tracking-tight">Kitbuilder AI</h1>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Enterprise Core</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => 
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
                isActive 
                  ? 'bg-primary/10 text-primary border border-primary/20' 
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`
            }
          >
            <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">
              {item.icon}
            </span>
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5">
        <div className="p-4 rounded-xl bg-gradient-to-br from-primary/10 to-transparent border border-white/5 mb-4">
          <div className="flex justify-between items-center mb-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">GPU Usage</p>
            <p className="text-[10px] text-primary font-bold">75%</p>
          </div>
          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-primary w-3/4 shadow-[0_0_10px_rgba(37,71,244,0.5)]"></div>
          </div>
        </div>

        <button 
          onClick={onLogout}
          className="flex w-full items-center gap-3 p-3 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
        >
          <div className="size-10 rounded-full bg-cover bg-center border border-white/10" style={{ backgroundImage: 'url(https://picsum.photos/seed/user/100/100)' }}></div>
          <div className="flex flex-col text-left overflow-hidden">
            <span className="text-sm font-bold truncate">Alex Chen</span>
            <span className="text-xs text-slate-500">Pro Account</span>
          </div>
          <span className="material-symbols-outlined ml-auto text-lg">logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
