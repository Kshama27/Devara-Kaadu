import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, 
  Leaf, 
  Sparkles, 
  HelpCircle, 
  Trees, 
  ShieldCheck, 
  ArrowRight,
  User,
  MessageSquare,
  Bot
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

const SUGGESTIONS = [
  "Why are sacred groves important?",
  "Tell me about medicinal plants here.",
  "How can I help with conservation?",
  "What is the Devara-Kaadu system?"
];

export default function GuardianAI() {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', content: string }[]>([
    { role: 'ai', content: "Namaskara! I am your Green Guardian. How can I guide you through the sacred shadows today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    const userMessage = { role: 'user' as const, content: text };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: text,
        config: {
          systemInstruction: "You are the 'Green Guardian AI', a wise, respectful, and ecologically expert assistant for the Devara-Kaadu sacred grove platform in Karnataka, India. Your tone is poetic, scientific, and deeply respectful of local heritage. You provide specific knowledge about biodiversity, conservation, and cultural myths associated with sacred groves. Encourage community-led conservation.",
        },
      });

      const aiContent = response.text || "The forest is silent... Please try again later.";
      setMessages(prev => [...prev, { role: 'ai', content: aiContent }]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'ai', content: "The connection to the grove is weak. Please check your network." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[700px] flex flex-col bg-white rounded-[3rem] shadow-2xl border border-nature-100 overflow-hidden">
      {/* AI Header */}
      <div className="bg-nature-900 p-8 flex items-center justify-between text-white relative overflow-hidden">
        <div className="relative z-10 flex items-center gap-4">
          <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center relative">
            <Bot size={28} className="text-nature-400" />
            <motion.div 
              animate={{ scale: [1, 1.2, 1] }} 
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-nature-900" 
            />
          </div>
          <div>
            <h3 className="text-2xl font-serif">Green Guardian</h3>
            <p className="text-[10px] text-nature-400 uppercase tracking-widest font-bold">Nature-First Intelligence</p>
          </div>
        </div>
        <div className="relative z-10 flex gap-4">
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-nature-400 font-bold uppercase">Status</span>
            <span className="text-xs text-green-400 flex items-center gap-1">
              <Sparkles size={12} /> Connected
            </span>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-nature-400/10 blur-[100px]" />
      </div>

      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-10 space-y-8 bg-nature-50/30 scroll-smooth"
      >
        {messages.map((msg, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex gap-4 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-md ${msg.role === 'user' ? 'bg-nature-600 text-white' : 'bg-white text-nature-900'}`}>
                {msg.role === 'user' ? <User size={18} /> : <Leaf size={18} />}
              </div>
              <div className={`p-6 rounded-3xl shadow-sm border ${msg.role === 'user' ? 'bg-nature-900 text-white border-nature-900 rounded-tr-none' : 'bg-white text-nature-800 border-nature-100 rounded-tl-none'}`}>
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
          </motion.div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
             <div className="flex gap-4 max-w-[80%]">
               <div className="w-10 h-10 rounded-xl bg-white text-nature-900 flex items-center justify-center border border-nature-100">
                  <Leaf size={18} className="animate-pulse" />
               </div>
               <div className="p-4 bg-white rounded-3xl border border-nature-100 space-x-1 flex items-center">
                  <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-1.5 h-1.5 bg-nature-400 rounded-full" />
                  <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-nature-400 rounded-full" />
                  <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-nature-400 rounded-full" />
               </div>
             </div>
          </div>
        )}
      </div>

      {/* Suggested Chips */}
      <div className="px-10 py-4 bg-nature-50/50 flex gap-3 overflow-x-auto no-scrollbar">
        {SUGGESTIONS.map(s => (
          <button 
            key={s} 
            onClick={() => handleSend(s)}
            className="whitespace-nowrap px-4 py-2 bg-white border border-nature-200 rounded-full text-xs font-bold text-nature-500 hover:border-nature-400 transition-all flex items-center gap-2 shadow-sm"
          >
             <HelpCircle size={14} className="text-nature-300" />
             {s}
          </button>
        ))}
      </div>

      {/* Input Area */}
      <div className="p-8 bg-white border-t border-nature-100">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Whisper your question to the grove..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
            className="w-full bg-nature-50 border border-nature-200 rounded-full pl-6 pr-16 py-5 text-sm focus:outline-none focus:ring-4 focus:ring-nature-400/10 transition-all"
          />
          <button 
            onClick={() => handleSend(input)}
            className="absolute right-2 top-2 bottom-2 aspect-square bg-nature-900 text-white rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-xl"
          >
            <Send size={20} className="-mr-1" />
          </button>
        </div>
        <div className="mt-4 flex items-center justify-center gap-6 opacity-40">
           <div className="flex items-center gap-1.5">
             <ShieldCheck size={12} />
             <span className="text-[10px] font-bold uppercase tracking-tighter">Verified Science</span>
           </div>
           <div className="flex items-center gap-1.5">
             <Trees size={12} />
             <span className="text-[10px] font-bold uppercase tracking-tighter">Heritage First</span>
           </div>
        </div>
      </div>
    </div>
  );
}
