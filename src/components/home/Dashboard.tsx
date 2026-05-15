import { motion } from 'framer-motion';
import { 
  Trees, 
  Search, 
  BookOpen, 
  AlertTriangle, 
  ArrowUpRight, 
  Droplets,
  Wind,
  Thermometer,
  ShieldAlert,
  Camera,
  Activity,
  History,
  Waves,
  MessageCircle,
  Sparkles
} from 'lucide-react';
import Hero from './Hero';

interface DashboardProps {
  onNavigate: (view: any) => void;
  onSelectGrove: (id: string) => void;
  groves: any[];
}

export default function Dashboard({ onNavigate, onSelectGrove, groves }: DashboardProps) {
  const stats = [
    { label: 'Groundwater', value: '+12%', icon: Droplets, color: 'text-nature-400' },
    { label: 'Avg Temp', value: '-2°C', icon: Thermometer, color: 'text-earth-400' },
    { label: 'Bio-index', value: 'High', icon: Trees, color: 'text-nature-500' },
    { label: 'Air Quality', value: 'Pure', icon: Wind, color: 'text-nature-400' },
  ];

  const categories = [
    { id: 'directory', icon: Search, title: 'Explore Groves', count: '1,240+' },
    { id: 'ar', icon: Camera, title: 'Vision Mode', count: 'AR Explorer' },
    { id: 'healthAudit', icon: Activity, title: 'Health Score', count: 'Audit Active' },
    { id: 'ai', icon: MessageCircle, title: 'Green Assistant', count: 'AI Guide' },
  ];

  return (
    <div className="space-y-12">
      <Hero onStart={() => onNavigate('directory')} />

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {categories.map((cat, i) => (
          <motion.button
            key={cat.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => onNavigate(cat.id)}
            className="nature-card p-6 text-left group hover:bg-nature-100 transition-all border-b-2 border-nature-200"
          >
            <div className="w-12 h-12 rounded-2xl bg-nature-100 flex items-center justify-center text-nature-400 mb-4 group-hover:bg-nature-400 group-hover:text-white transition-all duration-300">
              <cat.icon size={24} />
            </div>
            <h3 className="font-serif text-2xl mb-1">{cat.title}</h3>
            <div className="flex items-center justify-between">
              <span className="font-sans-alt text-nature-300">{cat.count}</span>
              <ArrowUpRight size={16} className="text-nature-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </motion.button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Nearby Groves Section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between border-b border-nature-200 pb-4">
            <h2 className="text-4xl font-serif">Featured Sanctuaries</h2>
            <button 
              onClick={() => onNavigate('directory')} 
              className="font-sans-alt text-nature-400"
            >
              View Full Directory
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {groves.slice(0, 4).map((grove, i) => (
              <motion.div
                key={grove.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + (i * 0.1) }}
                className="group cursor-pointer"
                onClick={() => onSelectGrove(grove.id)}
              >
                <div className="relative h-64 nature-card mb-4">
                  <img 
                    src={grove.images[0]} 
                    alt={grove.name}
                    className="w-full h-full object-cover grayscale-[0.2] transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="organic-pill bg-white/90">{grove.type}</span>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-nature-600/90 text-white px-3 py-1 rounded-full text-[10px] font-sans-alt flex items-center gap-1">
                    <Trees size={10} />
                    {grove.biodiversityScore}% Bio-Audit
                  </div>
                </div>
                <h3 className="font-serif text-3xl mb-1 group-hover:text-nature-400 transition-colors">{grove.name}</h3>
                <p className="font-sans-alt text-nature-300 flex items-center gap-2">
                  <MapPin size={10} />
                  {grove.district}, Karnataka
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Climate & Conservation Feed */}
        <div className="space-y-10">
          <div className="nature-card p-8 bg-nature-600 text-nature-50 relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="font-serif text-3xl mb-6">Climate Metrics</h3>
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat) => (
                  <div key={stat.label} className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                    <div className="flex items-center gap-2 mb-2">
                      <stat.icon size={16} className="text-nature-200" />
                      <span className="font-sans-alt text-nature-200 opacity-60">{stat.label}</span>
                    </div>
                    <div className="text-2xl font-bold">{stat.value}</div>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => onNavigate('healthAudit')}
                className="mt-8 w-full py-3 bg-nature-50 text-nature-600 rounded-full font-sans-alt hover:bg-nature-100 transition-colors"
              >
                Detailed Audit
              </button>
              <button 
                onClick={() => onNavigate('visualizer')}
                className="mt-3 w-full py-2 border border-white/20 text-white rounded-full font-sans-alt text-xs hover:bg-white/10 transition-colors"
              >
                Climate Visualizer
              </button>
            </div>
            <Trees className="absolute bottom-[-10%] right-[-10%] opacity-5 w-48 h-48" />
          </div>

          <button 
            onClick={() => onNavigate('archive')}
            className="nature-card p-10 bg-earth-900 text-earth-50 group hover:scale-[1.02] transition-all relative overflow-hidden"
          >
            <div className="relative z-10 space-y-4">
               <div className="flex items-center gap-3">
                  <History className="text-earth-400" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">Oral Tradition</span>
               </div>
               <h3 className="text-3xl font-serif">Elder Knowledge Archive</h3>
               <p className="text-sm opacity-70 italic">Preserving local ecological wisdom through the voices of village sentinels.</p>
               <div className="pt-4 flex items-center gap-2 text-earth-300 font-bold uppercase text-[10px] tracking-widest">
                  Listen to voices <ArrowUpRight size={10} />
               </div>
            </div>
            <Sparkles className="absolute top-4 right-4 text-earth-400/20" size={100} />
          </button>

          <div className="nature-card p-8 bg-white space-y-6">
             <div className="flex items-center justify-between border-b border-nature-100 pb-4">
              <h3 className="font-serif text-xl">Conservation Feed</h3>
              <ShieldAlert size={18} className="text-nature-400" />
            </div>
            {[
              { title: 'Encroachment Reported', location: 'Kodagu', time: '2h ago', status: 'Verifying', color: 'bg-red-500' },
              { title: 'Water Spring Revived', location: 'Udupi', time: '1d ago', status: 'Success', color: 'bg-blue-500' },
            ].map((alert, i) => (
              <div key={i} className="flex gap-4 group cursor-pointer border-b border-nature-50 pb-4 last:border-0 last:pb-0">
                <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${alert.color}`}></div>
                <div>
                  <h4 className="text-sm font-bold text-nature-700">{alert.title}</h4>
                  <p className="font-sans-alt text-nature-300 mt-0.5">{alert.location} • {alert.time}</p>
                </div>
                <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight size={14} className="text-nature-400" />
                </div>
              </div>
            ))}
            <button 
              onClick={() => onNavigate('reports')}
              className="font-sans-alt w-full py-4 border border-nature-100 rounded-full text-red-700 hover:bg-red-50 transition-colors mt-4"
            >
              Report Threat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper icons needed in file
import { MapPin } from 'lucide-react';
