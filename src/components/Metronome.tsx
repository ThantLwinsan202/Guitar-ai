import { useState, useEffect, useRef } from 'react';
import * as Tone from 'tone';
import { Play, Square, Plus, Minus } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Metronome() {
  const [bpm, setBpm] = useState(120);
  const [isPlaying, setIsPlaying] = useState(false);
  const [beat, setBeat] = useState(0);
  const loopRef = useRef<Tone.Loop | null>(null);
  const synthRef = useRef<Tone.MembraneSynth | null>(null);

  useEffect(() => {
    synthRef.current = new Tone.MembraneSynth({
      pitchDecay: 0.05,
      octaves: 0.1,
      oscillator: { type: "sine" }
    }).toDestination();

    return () => {
      if (loopRef.current) loopRef.current.dispose();
      if (synthRef.current) synthRef.current.dispose();
    };
  }, []);

  const togglePlay = async () => {
    if (Tone.getContext().state !== 'running') {
      await Tone.start();
    }

    if (isPlaying) {
      Tone.getTransport().stop();
      if (loopRef.current) loopRef.current.stop();
      setIsPlaying(false);
      setBeat(0);
    } else {
      Tone.getTransport().bpm.value = bpm;
      
      loopRef.current = new Tone.Loop((time) => {
        const currentBeat = (Math.floor(Tone.getTransport().seconds * (bpm / 60)) % 4);
        setBeat(currentBeat);
        
        if (currentBeat === 0) {
          synthRef.current?.triggerAttackRelease("C4", "32n", time, 1);
        } else {
          synthRef.current?.triggerAttackRelease("G3", "32n", time, 0.5);
        }
      }, "4n").start(0);

      Tone.getTransport().start();
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    Tone.getTransport().bpm.value = bpm;
  }, [bpm]);

  const changeBpm = (val: number) => {
    const newBpm = Math.min(Math.max(bpm + val, 40), 220);
    setBpm(newBpm);
  };

  return (
    <div className="bg-slate-800/40 border border-slate-700/50 rounded-3xl p-8 flex flex-col items-center gap-8 shadow-xl">
      <div className="text-center">
        <h3 className="text-slate-500 uppercase tracking-widest text-[10px] font-black mb-2">Metronome</h3>
        <p className="text-6xl font-bold font-mono text-white">{bpm}<span className="text-xl text-slate-600 ml-2">BPM</span></p>
      </div>

      <div className="flex gap-4 items-center">
        {Array.from({ length: 4 }).map((_, i) => (
          <div 
            key={i}
            className={cn(
              "w-4 h-4 rounded-full transition-all duration-75",
              beat === i ? "bg-indigo-500 scale-125 shadow-[0_0_15px_rgba(79,70,229,0.5)]" : "bg-slate-700"
            )}
          />
        ))}
      </div>

      <div className="flex gap-4">
        <button onClick={() => changeBpm(-1)} className="w-12 h-12 rounded-xl border border-slate-700 flex items-center justify-center hover:bg-slate-700 transition-colors text-slate-400"><Minus size={20}/></button>
        <button 
          onClick={togglePlay}
          className={cn(
            "w-20 h-20 rounded-2xl flex items-center justify-center transition-all shadow-lg",
            isPlaying ? "bg-white text-slate-900 scale-95" : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/20"
          )}
        >
          {isPlaying ? <Square size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
        </button>
        <button onClick={() => changeBpm(1)} className="w-12 h-12 rounded-xl border border-slate-700 flex items-center justify-center hover:bg-slate-700 transition-colors text-slate-400"><Plus size={20}/></button>
      </div>

      <input 
        type="range" 
        min="40" 
        max="220" 
        value={bpm} 
        onChange={(e) => setBpm(parseInt(e.target.value))}
        className="w-full accent-indigo-600 opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
      />
    </div>
  );
}
