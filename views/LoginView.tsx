
import React from 'react';
import { useNavigate } from 'react-router-dom';

interface LoginViewProps {
  onLogin: () => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-[#050510]">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(rgba(37, 71, 244, 0.4) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      <div className="absolute top-[-10%] left-[-10%] size-[600px] bg-primary/20 rounded-full blur-[120px] animate-pulse-slow"></div>
      <div className="absolute bottom-[-10%] right-[-10%] size-[500px] bg-primary/15 rounded-full blur-[100px] animate-pulse-slow"></div>

      <div className="relative z-10 w-full max-w-md px-6">
        <div className="glass-card p-10 rounded-3xl space-y-8 bg-surface-dark/60">
          <header className="text-center space-y-2">
             <div className="flex items-center justify-center gap-3 mb-6">
               <span className="material-symbols-outlined text-primary text-4xl animate-pulse">hub</span>
               <h2 className="text-2xl font-bold tracking-tight">Kitbuilder AI</h2>
             </div>
             <h1 className="text-4xl font-black text-white">Welcome Back</h1>
             <p className="text-slate-400 text-sm">Enter your credentials to access your secure workspace.</p>
          </header>

          <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
             <div className="space-y-2">
               <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Email Address</label>
               <div className="relative group">
                 <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors">mail</span>
                 <input className="w-full bg-background-dark/50 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:border-primary/50 transition-all" placeholder="name@company.com" type="email" required />
               </div>
             </div>
             <div className="space-y-2">
               <div className="flex justify-between items-center ml-1">
                 <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Password</label>
                 <a href="#" className="text-xs font-bold text-slate-600 hover:text-primary transition-colors">Forgot?</a>
               </div>
               <div className="relative group">
                 <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors">lock</span>
                 <input className="w-full bg-background-dark/50 border border-white/10 rounded-xl py-3.5 pl-12 pr-12 text-sm focus:outline-none focus:border-primary/50 transition-all" placeholder="••••••••" type="password" required />
                 <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"><span className="material-symbols-outlined text-xl">visibility</span></button>
               </div>
             </div>
             <button type="submit" className="w-full py-4 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/40 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 mt-4">
                Log In to Workspace
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
             </button>
          </form>

          <div className="relative py-2">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
            <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-[0.2em] text-slate-600"><span className="bg-surface-dark px-4">Or continue with</span></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <button className="py-3 px-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all font-bold text-sm">Google</button>
             <button className="py-3 px-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all font-bold text-sm">GitHub</button>
          </div>

          <p className="text-center text-sm text-slate-500">
            Don't have an account? <button onClick={() => navigate('/signup')} className="text-primary font-bold hover:underline">Start Building</button>
          </p>
        </div>
        <div className="text-center mt-12 opacity-30 flex items-center justify-center gap-2">
          <span className="material-symbols-outlined text-sm">verified_user</span>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Secured by Kitbuilder Network 2.0</span>
        </div>
      </div>
    </div>
  );
};

export default LoginView;
