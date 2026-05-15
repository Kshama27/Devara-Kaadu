import { motion } from 'framer-motion';
import { Trees, Compass, Shield, BookOpen } from 'lucide-react';

interface HeroProps {
  onStart: () => void;
}

export default function Hero({ onStart }: HeroProps) {
  return (
    <div className="relative h-[60vh] min-h-[500px] flex items-center overflow-hidden mb-12">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=2000" 
          alt="Ancient forest" 
          className="w-full h-full object-cover grayscale-[0.3]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-nature-50/95 via-nature-50/40 to-transparent" />
      </div>

      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        className="relative z-10 max-w-2xl px-10"
      >
        <span className="text-earth-300 italic text-2xl font-serif mb-4 block">Featured Heritage</span>
        <h2 className="text-7xl font-serif font-light leading-[1.1] mb-6 text-nature-600">
          The Whispering <br /> 
          <span className="italic">Canopies of Kodagu</span>
        </h2>
        <p className="text-lg text-nature-300 font-serif max-w-md mb-10 leading-relaxed border-l-2 border-nature-200 pl-6 cursor-default">
          Unveiling the sacred geography of Karnataka—where every tree is a temple and 
          every grove is a living legacy of ecological wisdom.
        </p>
        <div className="flex items-center gap-6">
          <button 
            onClick={onStart}
            className="bg-nature-400 text-white font-sans-alt px-10 py-5 rounded-full shadow-2xl shadow-nature-400/20 hover:scale-105 transition-all text-sm"
          >
            Explore the Directory
          </button>
          <button className="font-sans-alt text-nature-400 hover:text-nature-500 transition-colors">
            Our Conservation Mission
          </button>
        </div>
      </motion.div>

      <div className="absolute bottom-10 right-10 flex flex-col items-end pointer-events-none">
        <p className="font-sans-alt text-[8px] text-nature-300 opacity-60 mb-2">Current Region</p>
        <p className="font-serif text-2xl text-nature-400">Western Ghats, India</p>
      </div>
    </div>
  );
}
