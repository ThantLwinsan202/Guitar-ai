import Metronome from '../components/Metronome';
import Tuner from '../components/Tuner';
import { motion } from 'motion/react';

export default function ToolsPage() {
  return (
    <div className="space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest font-mono">Performance Suite</h3>
        <h1 className="text-4xl md:text-6xl font-bold font-sans text-white tracking-tight">Precision <span className="text-sky-400">Tools</span></h1>
        <p className="text-slate-400">Keep your rhythm tight and your pitch perfect with our professional-grade digital utilities.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ delay: 0.1 }}
        >
          <Metronome />
        </motion.div>
        
        <motion.div
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ delay: 0.2 }}
        >
          <Tuner />
        </motion.div>
      </div>

      {/* Guide Section */}
      <section className="bg-slate-900/40 border border-slate-700/50 rounded-3xl p-8 max-w-3xl mx-auto text-sm text-slate-400 leading-relaxed shadow-inner">
        <h3 className="text-white font-bold mb-4 uppercase tracking-widest text-[10px] font-mono border-b border-white/5 pb-2 inline-block">Operation Guide</h3>
        <p className="mb-4">
            <strong className="text-white">Metronome:</strong> Set your target BPM and click the play button. 
            The first beat of every bar will hit a <span className="text-indigo-400">high-octane</span> note to help you stay oriented in complex timing.
        </p>
        <p>
            <strong className="text-white">Tuner:</strong> Calibrate your microphone access. 
            Pluck a single string. The display shows the nearest detected pitch and the precise cent variance. 
            Aim for the center <span className="text-sky-400">Perfect</span> mark until the indicator turns <span className="text-green-500">vibrant green</span>.
        </p>
      </section>
    </div>
  );
}
