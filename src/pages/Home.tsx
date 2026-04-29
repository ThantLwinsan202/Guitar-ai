import { NavLink } from 'react-router-dom';
import { motion } from 'motion/react';
import { Music, MessageSquare, Wrench, PlayCircle, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="space-y-24">
      {/* Hero Section */}
      <section className="relative py-20 px-4 flex flex-col items-center text-center overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px]"
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="absolute top-1/2 -right-24 w-96 h-96 bg-sky-600/10 rounded-full blur-[120px]"
        />

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-8xl font-bold tracking-tight mb-8 text-white"
        >
          Master Your <span className="text-sky-400 italic">Guitar</span> <br />
          with AI Intelligence.
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="max-w-2xl text-slate-400 text-lg md:text-xl mb-12"
        >
          The first all-in-one platform for guitarists in Myanmar. 
          Bilingual AI assistant, precision tools, and expert-led courses.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <NavLink 
            to="/chat" 
            className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all hover:gap-4 shadow-xl shadow-indigo-600/20"
          >
            Start Chatting <ArrowRight size={20} />
          </NavLink>
          <NavLink 
            to="/courses" 
            className="px-8 py-4 border border-slate-700 hover:bg-slate-800 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
          >
            Explore Courses
          </NavLink>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <FeatureCard 
          icon={<MessageSquare className="text-indigo-400" size={32} />}
          title="Bilingual AI Assistant"
          description="Speak in Burmese or English. Get chords, scales, and practice tips instantly."
          link="/chat"
        />
        <FeatureCard 
          icon={<Wrench className="text-sky-400" size={32} />}
          title="Precision Tuner"
          description="High-accuracy pitch detection to keep your guitar perfectly in tune."
          link="/tools"
        />
        <FeatureCard 
          icon={<Music className="text-indigo-400" size={32} />}
          title="Smart Metronome"
          description="Build your rhythm with our customizable audible metronome."
          link="/tools"
        />
        <FeatureCard 
          icon={<PlayCircle className="text-sky-400" size={32} />}
          title="Curated Courses"
          description="Step-by-step lessons from basic chords to advanced soloing."
          link="/courses"
        />
      </section>

      {/* Stats / Proof */}
      <section className="bg-slate-900/50 border border-slate-800 rounded-3xl p-12 flex flex-col md:flex-row justify-around gap-12 text-center">
        <div>
          <h3 className="text-4xl font-bold text-indigo-400 mb-2 font-mono">1,000+</h3>
          <p className="text-slate-500 uppercase tracking-widest text-[10px] font-bold">Active Students</p>
        </div>
        <div>
          <h3 className="text-4xl font-bold text-sky-400 mb-2 font-mono">50+</h3>
          <p className="text-slate-500 uppercase tracking-widest text-[10px] font-bold">HD Lessons</p>
        </div>
        <div>
          <h3 className="text-4xl font-bold text-indigo-400 mb-2 font-mono">24/7</h3>
          <p className="text-slate-500 uppercase tracking-widest text-[10px] font-bold">AI Support</p>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description, link }: { icon: React.ReactNode, title: string, description: string, link: string }) {
  return (
    <NavLink to={link} className="group p-8 bg-slate-800/40 border border-slate-700/50 rounded-3xl hover:bg-slate-800/60 transition-all hover:-translate-y-1">
      <div className="mb-6 group-hover:scale-110 transition-transform origin-left">{icon}</div>
      <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
    </NavLink>
  );
}
