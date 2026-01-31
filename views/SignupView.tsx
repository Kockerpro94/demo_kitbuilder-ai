
import React from 'react';
import { useNavigate } from 'react-router-dom';

const SignupView: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-[#111218]">
      {/* Immersive Background */}
      <div className="absolute inset-0 z-0">
         <img src="https://picsum.photos/seed/abstract/1920/1080" className="w-full h-full object-cover opacity-20 scale-110" alt="Background" />
         <div className="absolute inset-0 bg-gradient-to-t from-[#111218] via-transparent to-transparent"></div>
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[600px] bg-primary/20 blur-[120px] rounded-full animate-pulse-slow"></div>
      </div>

      <div className="relative z-10 w-full max-w-lg px-6">
        <div className="glass-card p-12 rounded-[2rem] space-y-10 bg-[#1b1d27]/70 backdrop-blur-3xl shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]">
           <header className="text-center space-y-3">
             <h1 className="text-5xl font-black text-white tracking-tight leading-tight">Craft Your Reality.</h1>
             <p className="text-slate-400 text-lg">Turn abstract ideas into production-ready kits in seconds.</p>
           </header>

           <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); navigate('/login'); }}>
             <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors">person</span>
                <input className="w-full bg-background-dark/50 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-primary/50 transition-all placeholder:text-slate-600" placeholder="Full Name" type="text" required />
             </div>
             <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors">mail</span>
                <input className="w-full bg-background-dark/50 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-primary/50 transition-all placeholder:text-slate-600" placeholder="Work Email" type="email" required />
             </div>
             <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors">lock</span>
                <input className="w-full bg-background-dark/50 border border-white/10 rounded-xl py-4 pl-12 pr-12 text-white focus:outline-none focus:border-primary/50 transition-all placeholder:text-slate-600" placeholder="Create Password" type="password" required />
                <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white cursor-pointer transition-colors">visibility</span>
             </div>
             <button type="submit" className="w-full py-5 bg-primary text-white rounded-2xl font-black text-lg shadow-2xl shadow-primary/40 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 mt-6 group">
                Start Building Free
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
             </button>
           </form>

           <div className="relative py-4 flex items-center justify-center">
             <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10"></div></div>
             <div className="relative px-6 bg-[#1b1d27] text-[10px] font-bold uppercase tracking-[0.3em] text-slate-600">Or continue with</div>
           </div>

           <div className="grid grid-cols-2 gap-6">
              <button className="flex items-center justify-center gap-3 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all font-bold">
                 <img src="https://picsum.photos/seed/google/20/20" className="size-5 rounded-full" /> Google
              </button>
              <button className="flex items-center justify-center gap-3 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all font-bold">
                 <img src="https://picsum.photos/seed/github/20/20" className="size-5 rounded-full invert" /> GitHub
              </button>
           </div>

           <p className="text-center text-sm text-slate-500">
             Already have an account? <button onClick={() => navigate('/login')} className="text-primary font-bold hover:underline ml-1">Log In</button>
           </p>
        </div>
        <p className="text-center mt-10 text-[10px] text-slate-600 font-bold uppercase tracking-widest leading-relaxed">
           By signing up, you agree to our Terms of Service and Privacy Policy.<br/>Protected by reCAPTCHA.
        </p>
      </div>
    </div>
  );
};

export default SignupView;
