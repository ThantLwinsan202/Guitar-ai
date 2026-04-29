import { useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { Mail, Lock, Music, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSupabaseConfigured) {
      setError("Supabase is not configured yet. Please add your VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in the Secrets panel.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const { data, error } = isSignUp 
        ? await supabase.auth.signUp({ 
            email, 
            password,
            options: {
              emailRedirectTo: window.location.origin
            }
          })
        : await supabase.auth.signInWithPassword({ email, password });

      if (error) {
        setError(error.message);
      } else if (isSignUp && !data.session) {
        setError("Sign up successful! Please check your email for a confirmation link before logging in.");
      }
    } catch (err: any) {
      setError(err?.message || "An unexpected error occurred during authentication.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-12">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-slate-800/40 border border-slate-700/50 p-10 rounded-3xl space-y-8 shadow-2xl"
      >
        {!isSupabaseConfigured && (
          <div className="p-4 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-xl flex items-start gap-3">
            <AlertCircle size={18} className="mt-0.5 flex-shrink-0" />
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-widest leading-none">Config Needed</p>
              <p className="text-[11px] leading-relaxed opacity-80">You must provide your Supabase URL and Anon Key in the <b>Secrets</b> panel for login to function.</p>
            </div>
          </div>
        )}

        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-sky-400 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-indigo-600/20">
            <Music size={32} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">{isSignUp ? 'Join the Student Pro' : 'Welcome Back'}</h1>
          <p className="text-slate-400 text-sm">Elevate your guitar skills with AI-powered personalized learning.</p>
        </div>

        <form onSubmit={handleAuth} className="space-y-4">
          {error && (
            <div className={cn(
              "p-4 border rounded-xl text-center uppercase tracking-widest leading-normal text-[10px] font-black",
              error.includes("successful") ? "bg-green-500/10 border-green-500/20 text-green-500" : "bg-red-500/10 border-red-500/20 text-red-500"
            )}>
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="text-[10px] uppercase font-black tracking-widest text-slate-500 ml-2 font-mono">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-slate-900 border border-slate-700 rounded-xl py-4 pl-12 pr-6 focus:outline-none focus:border-indigo-500 transition-colors text-sm text-slate-200" 
                placeholder="your@email.com"
              />
            </div>
          </div>

          <div className="space-y-2">
             <label className="text-[10px] uppercase font-black tracking-widest text-slate-500 ml-2 font-mono">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-slate-900 border border-slate-700 rounded-xl py-4 pl-12 pr-6 focus:outline-none focus:border-indigo-500 transition-colors text-sm text-slate-200" 
                placeholder="••••••••"
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-4 bg-indigo-600 rounded-xl font-bold text-white hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-600/20 disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : (isSignUp ? 'Sign Up Now' : 'Sign In')}
          </button>
        </form>

        <div className="text-center">
            <button 
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-[10px] uppercase font-black tracking-widest text-slate-500 hover:text-sky-400 transition-colors"
            >
                {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
            </button>
        </div>

        <div className="pt-6 border-t border-slate-700/50 text-center px-4">
             <p className="text-[10px] text-slate-600 leading-relaxed uppercase tracking-widest font-bold font-mono">
                 Server Status: <span className="text-green-500">Active</span>
             </p>
        </div>
      </motion.div>
    </div>
  );
}
