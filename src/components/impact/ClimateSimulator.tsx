import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CloudSun, 
  Wind, 
  Thermometer, 
  Droplets,
  Trees,
  Maximize2,
  Info,
  Waves,
  Sun
} from 'lucide-react';

export default function ClimateSimulator() {
  const [canopyLevel, setCanopyLevel] = useState(80);
  
  // Simulated calculations based on canopy
  const tempDiff = -(canopyLevel * 0.1);
  const humidity = 60 + (canopyLevel * 0.2);
  const oxygen = 100 + (canopyLevel * 0.5);

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-nature-200 pb-10">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-nature-400 font-sans-alt text-xs font-bold uppercase tracking-widest">
             <Waves size={14} /> Environmental Resonance Lab
          </div>
          <h2 className="text-6xl font-serif text-nature-900">Climate Visualizer</h2>
          <p className="text-nature-500 font-serif italic text-xl opacity-60">Observe how the sacred canopy breathes life into the landscape.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-12">
          {/* Main Visualizer Stage */}
          <div className="relative aspect-square bg-[#e8f1df] rounded-[3rem] overflow-hidden border border-nature-200 shadow-inner">
            {/* Sky Background */}
            <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-blue-100/50 to-transparent" />
            
            {/* Sun/Heat Waves */}
            <motion.div 
              animate={{ opacity: (100 - canopyLevel) / 100 }}
              className="absolute top-10 right-10 text-orange-400"
            >
              <Sun size={64} className="animate-spin-slow" />
            </motion.div>

            {/* Simulated Canopy Visual */}
            <div className="absolute inset-0 flex items-end justify-center p-12">
              <div className="relative w-full h-[80%]">
                {Array.from({ length: 8 }).map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ 
                      height: `${40 + (Math.random() * 40)}%`,
                      scale: canopyLevel / 100,
                      opacity: canopyLevel / 100 
                    }}
                    className="absolute bottom-0 bg-nature-900 rounded-full"
                    style={{ 
                      width: '15%', 
                      left: `${i * 12}%`,
                      filter: 'blur(30px)',
                      opacity: 0.1 
                    }}
                  />
                ))}
                
                {/* Sharp Canopy */}
                {Array.from({ length: 12 }).map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ 
                      height: `${30 + (Math.random() * 50)}%`,
                      scale: 0.8 + (canopyLevel / 200),
                    }}
                    className="absolute bottom-0 bg-nature-600 rounded-t-full shadow-2xl"
                    style={{ 
                      width: '12%', 
                      left: `${i * 8}%`,
                      opacity: 0.8,
                      zIndex: 10 + i
                    }}
                  >
                     <div className="absolute top-0 inset-x-0 h-20 bg-nature-400 opacity-20 rounded-full" />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Particle Effects (Cooling Breeze) */}
            <AnimatePresence>
               {canopyLevel > 50 && Array.from({ length: 20 }).map((_, i) => (
                 <motion.div 
                   key={i}
                   className="absolute w-1 h-1 bg-white rounded-full opacity-40"
                   animate={{ 
                     x: [-20, window.innerWidth], 
                     y: [100 + (Math.random() * 200), 100 + (Math.random() * 200)] 
                   }}
                   transition={{ 
                     duration: 3 + Math.random() * 5, 
                     repeat: Infinity, 
                     delay: Math.random() * 5 
                   }}
                 />
               ))}
            </AnimatePresence>

            {/* Comparison Overlay */}
            <div className="absolute inset-x-0 bottom-0 p-8 flex justify-between">
               <div className="bg-white/80 backdrop-blur-md rounded-2xl p-4 border border-white">
                  <span className="text-[8px] uppercase font-bold text-nature-400 block">Inside Grove</span>
                  <p className="text-xl font-serif text-nature-900">{tempDiff.toFixed(1)}°C Reduction</p>
               </div>
               <div className="bg-orange-50/80 backdrop-blur-md rounded-2xl p-4 border border-orange-100">
                  <span className="text-[8px] uppercase font-bold text-orange-400 block">Outside Edge</span>
                  <p className="text-xl font-serif text-orange-900">Standard Ambient</p>
               </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex justify-between items-center text-sm font-bold uppercase tracking-widest text-nature-400 font-sans-alt">
              <span>Simulation Variable: Canopy Coverage</span>
              <span>{canopyLevel}%</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={canopyLevel}
              onChange={(e) => setCanopyLevel(parseInt(e.target.value))}
              className="w-full h-3 bg-nature-100 rounded-full appearance-none cursor-pointer accent-nature-600 border border-nature-200"
            />
            <div className="flex justify-between text-[10px] text-nature-300 font-bold uppercase italic">
              <span>Drought / Cleared</span>
              <span>Primary Forest</span>
            </div>
          </div>
        </div>

        <div className="space-y-12">
          <div className="grid grid-cols-2 gap-8">
            {[
              { label: 'Cooling Effect', value: `${tempDiff.toFixed(1)}°C`, icon: Thermometer, color: 'bg-orange-100 text-orange-600', desc: 'The ability of foliage to block thermal radiation.' },
              { label: 'Relative Humidity', value: `${humidity.toFixed(0)}%`, icon: Droplets, color: 'bg-blue-100 text-blue-600', desc: 'Water retention through transpirational cooling.' },
              { label: 'Oxygen Output', value: `${oxygen.toFixed(0)} units`, icon: Wind, color: 'bg-teal-100 text-teal-600', desc: 'Simulated gas exchange rate per square meter.' },
              { label: 'Carbon Sink', value: `${(canopyLevel * 1.5).toFixed(0)}t`, icon: CloudSun, color: 'bg-earth-100 text-earth-600', desc: 'Annual metric tons of CO2 absorbed by this density.' },
            ].map((stat, i) => (
              <div key={i} className="nature-card p-8 border-b-4 border-nature-100">
                <div className={`w-12 h-12 ${stat.color} rounded-2xl flex items-center justify-center mb-4`}>
                   <stat.icon size={24} />
                </div>
                <div className="text-3xl font-serif text-nature-900 mb-1">{stat.value}</div>
                <h4 className="text-[10px] uppercase font-bold text-nature-400 mb-2">{stat.label}</h4>
                <p className="text-[11px] text-nature-500 leading-relaxed italic">{stat.desc}</p>
              </div>
            ))}
          </div>

          <div className="p-10 nature-card bg-nature-900 text-white relative overflow-hidden">
             <div className="relative z-10 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest text-nature-400 border border-white/10">
                   <Info size={12} /> Scientific Insight
                </div>
                <h4 className="text-2xl font-serif">The "Sacred Sponge" Effect</h4>
                <p className="text-sm leading-relaxed opacity-60 italic">
                  A sacred grove with 80%+ canopy density functions as a thermal capacitor. It doesn't just block heat; it creates a micro-climate that can be up to 12 degrees cooler than the surrounding open wasteland, effectively acting as a natural air conditioner for a 2km radius.
                </p>
                <div className="flex gap-4">
                   <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex-1">
                      <span className="text-[8px] uppercase opacity-40 font-bold block mb-1">Impact</span>
                      <p className="text-xs font-sans-alt">Reduces evaporation in local streams by 40%</p>
                   </div>
                   <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex-1">
                      <span className="text-[8px] uppercase opacity-40 font-bold block mb-1">Heritage</span>
                      <p className="text-xs font-sans-alt">Supports 3x biodiversity compared to mono-crops</p>
                   </div>
                </div>
             </div>
             <div className="absolute top-0 right-0 p-8 transform rotate-12 opacity-10">
                <Trees size={200} />
             </div>
          </div>

          <button className="w-full py-4 bg-nature-100 text-nature-600 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-nature-200 transition-all flex items-center justify-center gap-3">
             <Maximize2 size={16} /> Enter Full-Screen Simulation Mode
          </button>
        </div>
      </div>
    </div>
  );
}
