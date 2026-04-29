import { useState, useEffect, useRef } from 'react';
import { PitchDetector } from 'pitchy';
import { Mic, MicOff } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export default function Tuner() {
  const [isListening, setIsListening] = useState(false);
  const [pitch, setPitch] = useState<number | null>(null);
  const [clarity, setClarity] = useState(0);
  const [note, setNote] = useState('');
  const [cents, setCents] = useState(0);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  const startListening = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = stream;
      
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      audioContextRef.current = audioContext;
      
      const analyser = audioContext.createAnalyser();
      analyserRef.current = analyser;
      analyser.fftSize = 2048;
      
      const source = audioContext.createMediaStreamSource(stream);
      source.connect(analyser);
      
      const detector = PitchDetector.forFloat32Array(analyser.fftSize);
      const input = new Float32Array(detector.inputLength);
      
      setIsListening(true);
      
      const update = () => {
        analyser.getFloatTimeDomainData(input);
        const [p, c] = detector.findPitch(input, audioContext.sampleRate);
        
        if (c > 0.8) {
          setPitch(p);
          setClarity(c);
          
          // Calculate note
          const midi = 12 * (Math.log2(p / 440)) + 69;
          const noteIndex = Math.round(midi) % 12;
          const centDiff = (midi - Math.round(midi)) * 100;
          
          setNote(NOTES[noteIndex]);
          setCents(centDiff);
        }
        
        animationFrameRef.current = requestAnimationFrame(update);
      };
      
      update();
    } catch (err) {
      console.error("Mic error:", err);
      alert("Please allow microphone access to use the tuner.");
    }
  };

  const stopListening = () => {
    if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    if (micStreamRef.current) micStreamRef.current.getTracks().forEach(t => t.stop());
    if (audioContextRef.current) audioContextRef.current.close();
    setIsListening(false);
    setPitch(null);
    setNote('');
  };

  return (
    <div className="bg-slate-800/40 border border-slate-700/50 rounded-3xl p-8 flex flex-col items-center gap-8 min-h-[400px] shadow-xl">
      <div className="text-center w-full">
        <h3 className="text-slate-500 uppercase tracking-widest text-[10px] font-black mb-12">Chromatic Tuner</h3>
        
        <div className="relative h-32 flex items-center justify-center mb-16">
          {/* Cent Meter */}
          <div className="absolute inset-0 flex flex-col justify-end">
            <div className="flex justify-between text-[10px] text-slate-500 font-mono mb-2 px-4 uppercase font-bold">
              <span>-50</span>
              <span>-25</span>
              <span className="text-sky-400">Perfect</span>
              <span>+25</span>
              <span>+50</span>
            </div>
            <div className="h-1.5 bg-slate-900 rounded-full relative overflow-hidden border border-slate-800">
                <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-sky-400/50 z-10" />
                {isListening && pitch && (
                  <motion.div 
                    animate={{ left: `${50 + (cents)}%` }}
                    className={cn(
                        "absolute top-0 bottom-0 w-1.5 transition-all shadow-sm",
                        Math.abs(cents) < 5 ? "bg-green-500 shadow-[0_0_15px_#22c55e]" : "bg-indigo-500"
                    )}
                  />
                )}
            </div>
          </div>
          
          {/* Main Note */}
          <div className="text-9xl font-black tracking-tight tabular-nums flex items-end text-white drop-shadow-2xl">
            {note || '--'}
            <span className="text-2xl text-slate-600 mb-4 ml-3 font-mono">{note ? (cents > 0 ? '+' : '') + Math.round(cents) : ''}</span>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4">
            <button 
                onClick={isListening ? stopListening : startListening}
                className={cn(
                    "w-16 h-16 rounded-2xl flex items-center justify-center transition-all shadow-lg",
                    isListening ? "bg-red-500/80 hover:bg-red-500" : "bg-indigo-600 hover:bg-indigo-500 shadow-indigo-600/20"
                )}
            >
                {isListening ? <MicOff size={24} className="text-white" /> : <Mic size={24} className="text-white" />}
            </button>
            <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">
                {isListening ? "Listening Mode" : "Tap to calibrate"}
            </p>
        </div>
      </div>

      {isListening && pitch && (
        <div className="flex gap-12 text-center border-t border-slate-700/30 pt-6 w-full justify-center">
            <div>
                <p className="text-[10px] text-slate-500 uppercase font-black mb-1 font-mono">Frequency</p>
                <p className="font-mono text-sm text-sky-400 font-bold">{pitch.toFixed(1)} Hz</p>
            </div>
            <div>
                <p className="text-[10px] text-slate-500 uppercase font-black mb-1 font-mono">Precision</p>
                <p className={cn(
                    "text-sm font-bold uppercase tracking-widest",
                    Math.abs(cents) < 5 ? "text-green-500" : "text-indigo-400"
                )}>
                    {Math.abs(cents) < 5 ? "In Tune" : (cents > 0 ? "Sharp" : "Flat")}
                </p>
            </div>
        </div>
      )}
    </div>
  );
}
