import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Trees, 
  Cloud, 
  Users, 
  ShieldCheck, 
  Info,
  Microscope,
  ScrollText,
  ThermometerSnowflake,
  Wind,
  BookOpen
} from 'lucide-react';
import { SAMPLE_GROVES } from '../../constants';

interface GroveDetailProps {
  id: string;
  onBack: () => void;
}

export default function GroveDetail({ id, onBack }: GroveDetailProps) {
  const grove = SAMPLE_GROVES.find(g => g.id === id);

  if (!grove) return null;

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-12">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-nature-600 font-medium hover:text-nature-900 transition-colors"
      >
        <ArrowLeft size={18} />
        Back to Directory
      </button>

      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="organic-pill inline-block text-nature-700 bg-nature-200/50">
            {grove.type} • {grove.district} District
          </div>
          <h1 className="text-6xl font-serif leading-tight">{grove.name}</h1>
          <p className="text-lg text-nature-600 font-light leading-relaxed">
            Located in the heart of Karnataka, this {grove.type.toLowerCase()} represents 
            centuries of ecological stewardship guided by local faith.
          </p>
          <div className="flex gap-8 border-y border-nature-100 py-6">
            <div className="text-center">
              <div className="text-3xl font-serif text-nature-700">{grove.biodiversityScore}%</div>
              <div className="text-[10px] uppercase tracking-widest text-nature-400 font-bold">Bio Intensity</div>
            </div>
            <div className="w-px bg-nature-100" />
            <div className="text-center">
              <div className="text-3xl font-serif text-nature-700">{grove.carbonAbsorption.split(' ')[0]}</div>
              <div className="text-[10px] uppercase tracking-widest text-nature-400 font-bold">CO2 Tons/Yr</div>
            </div>
            <div className="w-px bg-nature-100" />
            <div className="text-center">
              <div className="text-3xl font-serif text-nature-700">{grove.flora.length + grove.fauna.length}</div>
              <div className="text-[10px] uppercase tracking-widest text-nature-400 font-bold">Key Species</div>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="nature-card h-[500px] rotate-2 scale-95 group-hover:rotate-0 transition-transform duration-500 overflow-hidden">
            <img src={grove.images[0]} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-6 -left-6 nature-card p-6 w-64 bg-earth-50 border-earth-100 -rotate-3">
             <div className="flex items-center gap-3 mb-2 text-earth-800">
               <Water size={20} />
               <span className="font-bold text-sm">Water Source</span>
             </div>
             <p className="text-xs text-earth-700 leading-relaxed font-serif uppercase tracking-wide italic">
               "{grove.waterSources}"
             </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Traditional Heritage Section */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-earth-50 p-10 rounded-[40px] border border-earth-100 relative overflow-hidden group"
        >
          <div className="relative z-10">
            <div className="mb-6">
              <span className="organic-pill bg-earth-100 text-earth-400">Traditional Heritage</span>
            </div>
            <h3 className="text-4xl italic font-serif mb-6 text-earth-500">The Whispering Mythos</h3>
            <div className="space-y-6">
              <div className="prose prose-nature max-w-none text-earth-500/80 leading-relaxed italic">
                <p className="text-lg">"{grove.traditionalSignificance}"</p>
              </div>
              
              <div className="grid grid-cols-1 gap-4 pt-6 border-t border-earth-200">
                <div className="flex justify-between items-center text-sm font-serif">
                   <span className="text-earth-300">Guardian Deity</span>
                   <span className="text-earth-500 font-bold">{grove.deity}</span>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                   {grove.rituals.split(',').map((r, i) => (
                     <span key={i} className="text-[10px] uppercase tracking-widest font-sans font-bold text-earth-400 border border-earth-200 px-3 py-1 rounded-full">
                       {r.trim()}
                     </span>
                   ))}
                </div>
              </div>
            </div>

            <div className="mt-10 flex items-center justify-between font-sans-alt text-earth-300">
              <div className="flex items-center gap-2">
                <ScrollText size={16} />
                Preserved through Ritual
              </div>
              <BookOpen size={18} className="opacity-40" />
            </div>
          </div>
          <motion.div 
            className="absolute -right-10 -bottom-10 opacity-5 text-earth-500 pointer-events-none"
            whileHover={{ scale: 1.1, rotate: 15 }}
          >
            <Trees size={300} />
          </motion.div>
        </motion.div>

        {/* Scientific Audit Section */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-accent-green p-10 rounded-[40px] border border-accent-border relative overflow-hidden"
        >
          <div className="relative z-10">
            <div className="mb-6">
              <span className="organic-pill bg-nature-200/50 text-nature-400">Ecological Audit</span>
            </div>
            <h3 className="text-4xl font-serif font-bold mb-8 text-nature-500">Biodiversity Profile</h3>
            
            <div className="grid grid-cols-2 gap-6 mb-10">
              {[
                { label: 'Species Logged', value: grove.flora.length + grove.fauna.length, icon: Info },
                { label: 'CO2 Offset/yr', value: grove.carbonAbsorption.split(' ')[0], icon: Wind },
                { label: 'Bio Intensity', value: `${grove.biodiversityScore}%`, icon: Microscope },
                { label: 'Audit Status', value: 'Verified', icon: ShieldCheck },
              ].map((stat, i) => (
                <div key={i} className="bg-white/40 backdrop-blur-sm p-6 rounded-3xl border border-white/40 text-center flex flex-col items-center group hover:bg-white/60 transition-all">
                  <stat.icon size={16} className="text-nature-400 mb-2 opacity-60" />
                  <div className="text-3xl font-bold text-nature-500 mb-1">{stat.value}</div>
                  <div className="font-sans-alt text-nature-300 text-[8px] whitespace-nowrap">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-8 pt-6 border-t border-nature-200">
                <div>
                  <h4 className="font-sans-alt text-nature-300 mb-3">Dominant Flora</h4>
                  <ul className="text-sm italic text-nature-600 space-y-1">
                    {grove.flora.slice(0, 3).map(item => <li key={item}>• {item}</li>)}
                  </ul>
                </div>
                <div>
                   <h4 className="font-sans-alt text-nature-300 mb-3">Key Fauna</h4>
                   <ul className="text-sm italic text-nature-600 space-y-1">
                    {grove.fauna.slice(0, 3).map(item => <li key={item}>• {item}</li>)}
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-nature-200">
                <div className="flex justify-between items-center mb-2 font-sans-alt text-nature-400">
                  <span>Conservation Health Rank</span>
                  <span>{grove.biodiversityScore}%</span>
                </div>
                <div className="h-2 bg-nature-200/50 rounded-full overflow-hidden">
                  <motion.div 
                     initial={{ width: 0 }}
                     animate={{ width: `${grove.biodiversityScore}%` }}
                     className="h-full bg-nature-400 font-bold" 
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="nature-card p-12 text-center bg-white/40 backdrop-blur-sm border-dashed border-2 border-nature-200">
         <h3 className="text-2xl font-serif mb-4">Want to protect this Sacred Grove?</h3>
         <p className="text-nature-600 mb-8 max-w-lg mx-auto leading-relaxed">
           Your contributions as a citizen scientist and guardian can help preserve these ancient forests for generations to come.
         </p>
         <div className="flex justify-center gap-4">
           <button className="organic-pill bg-nature-400 text-nature-900 border-none font-bold px-8">Save Grove</button>
           <button className="organic-pill hover:bg-nature-100 px-8">Download PDF Guide</button>
         </div>
      </div>
    </div>
  );
}

function Water({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"></path>
    </svg>
  );
}
