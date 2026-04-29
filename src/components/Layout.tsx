import { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { Home, MessageSquare, Wrench, PlayCircle, LogIn, User, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface LayoutProps {
  children: ReactNode;
  user: any;
  onLogout: () => void;
}

export default function Layout({ children, user, onLogout }: LayoutProps) {
  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/50 backdrop-blur-md border-b border-slate-800 flex items-center justify-between h-16 px-4 sm:px-8">
        <NavLink to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-sky-400 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:rotate-6 transition-transform">
            <Music className="text-white" size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight text-white hidden sm:block">Guitar Assistant <span className="text-sky-400">AI</span></span>
        </NavLink>

        <div className="flex items-center gap-2 sm:gap-8 text-sm font-medium text-slate-400">
          <NavIcon to="/" icon={<Home size={18} />} label="Home" />
          <NavIcon to="/chat" icon={<MessageSquare size={18} />} label="Assistant" />
          <NavIcon to="/tools" icon={<Wrench size={18} />} label="Tools" />
          <NavIcon to="/courses" icon={<PlayCircle size={18} />} label="Courses" />
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="hidden md:flex flex-col items-end">
                <span className="text-[10px] text-slate-500 font-mono font-bold">STUDENT</span>
                <span className="text-xs text-white line-clamp-1">{user.email?.split('@')[0]}</span>
              </div>
              <button 
                onClick={onLogout}
                className="w-10 h-10 rounded-full bg-slate-700 border border-slate-600 flex items-center justify-center hover:bg-slate-600 transition-colors"
                title="Logout"
              >
                <User size={18} />
              </button>
            </div>
          ) : (
            <NavLink 
              to="/login"
              className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold shadow-lg shadow-indigo-600/20 transition-all"
            >
              Login
            </NavLink>
          )}
        </div>
      </nav>

      <main className="pt-24 pb-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={window.location.pathname}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="max-w-7xl mx-auto px-4"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="border-t border-slate-800 py-6 mt-auto bg-slate-950/50">
        <div className="max-w-7xl mx-auto px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
          <div className="flex items-center gap-6">
            <span>DATABASE: <span className="text-green-500">Connected</span></span>
            <span>ENGINE: <span className="text-slate-300">Google Gemini</span></span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">v1.2.0-STABLE</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function NavIcon({ to, icon, label }: { to: string, icon: ReactNode, label: string }) {
  return (
    <NavLink 
      to={to} 
      className={({ isActive }) => cn(
        "flex flex-col sm:flex-row items-center gap-1 sm:gap-2 transition-colors py-1",
        isActive ? "text-sky-400" : "hover:text-white"
      )}
    >
      {icon}
      <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider hidden xs:block">{label}</span>
    </NavLink>
  );
}
