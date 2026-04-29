import { useState, useRef, useEffect } from 'react';
import { Send, Music, Book, Info } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { chatWithAI } from '../services/geminiService';
import { Message } from '../types';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', content: "Mingalarpar! I'm your Guitar Assistant. How can I help you today? (မြန်မာလိုလည်း မေးလို့ရပါတယ်!)" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const response = await chatWithAI([...messages, userMessage]);
    setMessages(prev => [...prev, { role: 'model', content: response }]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)] max-w-4xl mx-auto border border-slate-700/50 rounded-3xl overflow-hidden bg-slate-800/40">
      {/* Chat Header */}
      <div className="p-4 border-b border-slate-700/50 flex items-center justify-between bg-slate-800/60">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-sky-400 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Music size={20} className="text-white" />
          </div>
          <div>
            <h2 className="font-bold flex items-center gap-2">
              AI Tutor Assistance
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            </h2>
            <p className="text-[10px] text-slate-400 font-mono uppercase tracking-widest font-bold">Burmese/English Support</p>
          </div>
        </div>
        <div className="flex gap-2">
          <span className="text-[10px] px-2 py-1 rounded bg-slate-700 text-slate-300 font-bold">EN</span>
          <span className="text-[10px] px-2 py-1 rounded bg-indigo-600 text-white font-bold">MY</span>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth bg-slate-900/10">
        {messages.map((msg, i) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={i}
            className={cn(
              "flex flex-col max-w-[85%]",
              msg.role === 'user' ? "ml-auto items-end" : "mr-auto items-start"
            )}
          >
            <div className={cn(
              "p-4 rounded-2xl text-[13px] leading-relaxed",
              msg.role === 'user' 
                ? "bg-indigo-600 text-white rounded-tr-none shadow-lg shadow-indigo-600/10" 
                : "bg-slate-700/50 text-slate-200 rounded-tl-none border border-slate-600 shadow-sm"
            )}>
              <ReactMarkdown 
                components={{
                  code: ({node, ...props}) => <code className="bg-black/40 px-1 rounded text-sky-400" {...props} />,
                  pre: ({node, ...props}) => <pre className="bg-slate-900/80 p-3 rounded-lg my-2 overflow-x-auto font-mono text-[11px] border border-slate-700 text-sky-300" {...props} />
                }}
              >
                {msg.content}
              </ReactMarkdown>
            </div>
            <span className="text-[10px] text-slate-500 mt-2 uppercase tracking-widest font-bold font-mono">
              {msg.role === 'user' ? 'YOU' : 'AI ASSISTANT'}
            </span>
          </motion.div>
        ))}
        {isLoading && (
          <div className="flex gap-2 p-4 bg-slate-800/40 rounded-2xl w-24 border border-slate-700/30">
            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" />
            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.2s]" />
            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.4s]" />
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-slate-900/40 border-t border-slate-700/50">
        <div className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about chords, theory or scales..."
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 pr-14 text-sm focus:outline-none focus:border-indigo-500 transition-all text-slate-200"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="absolute right-2 top-1.5 w-10 h-10 bg-indigo-600 disabled:opacity-50 disabled:bg-slate-800 rounded-lg flex items-center justify-center text-white hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/20"
          >
            <Send size={18} />
          </button>
        </div>
        <div className="flex gap-4 mt-3 px-2">
          <QuickAction onClick={() => setInput("Show me C Major scale patterns")} icon={<Book size={14}/>} label="Scales" />
          <QuickAction onClick={() => setInput("Essential guitar practice tips")} icon={<Music size={14}/>} label="Practice" />
        </div>
      </div>
    </div>
  );
}

function QuickAction({ icon, label, onClick }: { icon: React.ReactNode, label: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-orange-500 transition-colors"
    >
      {icon} {label}
    </button>
  );
}
