import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  Pause, 
  Mic, 
  History, 
  Flower2, 
  CloudSun,
  Search,
  Filter,
  Volume2,
  ChevronRight,
  User,
  Quote,
  Clock,
  Waves
} from 'lucide-react';

interface ArchiveItem {
  id: string;
  elderName: string;
  topic: string;
  category: string;
  duration: string;
  quote: string;
  content: string;
  village: string;
  audioUrl?: string; // Real or realistic placeholder
}

const ARCHIVE: ArchiveItem[] = [
  {
    id: '1',
    elderName: 'Basappa Gowda',
    topic: 'Medicine from the Wet Soil',
    category: 'Herbal Wisdom',
    duration: '02:44',
    quote: "The soil remembers what the humans forget. Every root is a letter to the future.",
    content: "Basappa explains the specific harvest cycle of the 'Sanjeevani' moss found only during the first thunder of the monsoon...",
    village: 'Kodagu Valley',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' // Placeholder that actually works
  },
  {
    id: '2',
    elderName: 'Gowramma Hegde',
    topic: 'The Singing Stream',
    category: 'Sacred Rituals',
    duration: '01:15',
    quote: "We don't pray to the trees; we listen to them. They were here before our names existed.",
    content: "An oral history of the water-invocation ritual performed at the headwaters of the Kaveri during droughts...",
    village: 'Sirsi Highlands',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
  }
];

export default function ElderArchive() {
  const [activeItem, setActiveItem] = useState<ArchiveItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (activeItem && isPlaying) {
      audioRef.current?.play().catch(e => {
        console.warn("Audio play blocked by browser. User interaction needed.", e);
        setIsPlaying(false);
      });
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, activeItem]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', () => setIsPlaying(false));
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
    };
  }, [activeItem]);

  const selectItem = (item: ArchiveItem) => {
    if (activeItem?.id === item.id) {
      setIsPlaying(!isPlaying);
    } else {
      setActiveItem(item);
      setIsPlaying(true);
      setProgress(0);
      if (audioRef.current) audioRef.current.currentTime = 0;
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <audio ref={audioRef} src={activeItem?.audioUrl} key={activeItem?.id} />
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-nature-200 pb-10">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-nature-400 font-sans-alt text-xs font-bold uppercase tracking-widest">
             <History size={14} /> Oral Traditions Repository
          </div>
          <h2 className="text-6xl font-serif text-nature-900">Elder Knowledge</h2>
          <p className="text-nature-500 font-serif italic text-xl opacity-60">Preserving the ecological whispers of the village sentinels.</p>
        </div>
        
        <div className="flex items-center gap-4">
           {/* Ambient Chorus Toggle */}
           <div className="flex items-center gap-2 px-4 py-2 bg-nature-50 rounded-full border border-nature-100">
              <Waves size={14} className="text-nature-400 animate-pulse" />
              <span className="text-[10px] font-bold text-nature-600 uppercase tracking-widest">Ambient Mode: ON</span>
           </div>
           
           <div className="flex bg-white border border-nature-100 rounded-full p-2">
            {['Kannada', 'English'].map(lang => (
              <button key={lang} className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${lang === 'English' ? 'bg-nature-900 text-white shadow-xl' : 'text-nature-400 hover:text-nature-600'}`}>
                {lang}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-serif text-2xl">Recent Testimonies</h3>
            <div className="flex gap-2">
              <Search className="text-nature-300" size={20} />
              <Filter className="text-nature-300" size={20} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ARCHIVE.map((item) => (
              <motion.div
                key={item.id}
                whileHover={{ y: -5 }}
                onClick={() => selectItem(item)}
                className={`nature-card p-8 cursor-pointer transition-all border-b-4 ${activeItem?.id === item.id ? 'border-nature-600 bg-nature-50' : 'border-nature-100 hover:border-nature-300'}`}
              >
                <div className="flex justify-between items-start mb-6">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${activeItem?.id === item.id && isPlaying ? 'bg-nature-600 text-white' : 'bg-nature-100 text-nature-600'}`}>
                    {activeItem?.id === item.id && isPlaying ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-nature-400 flex items-center gap-1">
                    <Clock size={10} /> {item.duration}
                  </span>
                </div>
                <div className="space-y-4">
                  <span className="text-[10px] font-bold text-nature-400 uppercase tracking-widest">{item.category}</span>
                  <h4 className="text-2xl font-serif text-nature-900">{item.topic}</h4>
                  <div className="flex items-center gap-2 text-nature-500 font-sans-alt text-xs italic">
                    By {item.elderName} • {item.village}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="nature-card p-10 bg-nature-600 text-white flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1 space-y-4">
              <h4 className="text-2xl font-serif">Record a Testimony</h4>
              <p className="text-sm text-nature-100 leading-relaxed italic">Are you an elder or do you know someone with sacred knowledge? Add a voice to the archive.</p>
              <button className="flex items-center gap-3 bg-white text-nature-900 px-8 py-3 rounded-full font-bold text-xs uppercase tracking-widest hover:scale-105 transition-all">
                <Mic size={18} /> Start Session
              </button>
            </div>
            <div className="w-32 h-32 rounded-full border-4 border-white/20 flex items-center justify-center">
               <div className="w-20 h-20 rounded-full border border-white/40 flex items-center justify-center animate-pulse">
                  <Mic size={32} className="text-white" />
               </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <h3 className="font-serif text-2xl">Listening Chamber</h3>
          <AnimatePresence mode="wait">
            {activeItem ? (
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="nature-card p-10 space-y-8 border-t-8 border-nature-400 sticky top-32"
              >
                <div className="space-y-4 text-center">
                  <div className="w-24 h-24 bg-nature-100 rounded-full mx-auto flex items-center justify-center text-nature-900 shadow-inner relative">
                    <div className={`absolute inset-0 rounded-full border-2 border-nature-400 border-dashed ${isPlaying ? 'animate-spin-slow' : ''}`} />
                    <User size={40} className="relative z-10" />
                  </div>
                  <div>
                    <h5 className="text-xl font-serif text-nature-900">{activeItem.topic}</h5>
                    <p className="text-xs text-nature-400 font-sans-alt uppercase tracking-widest mt-1">
                      {isPlaying ? 'Whispering Now' : 'Voice Paused'}
                    </p>
                  </div>
                </div>

                <div className="relative p-6 bg-nature-50 rounded-3xl border border-nature-100">
                  <Quote className="absolute -top-3 -left-2 text-nature-200" size={40} />
                  <p className="text-sm italic text-nature-700 leading-relaxed relative z-10">
                    "{activeItem.quote}"
                  </p>
                </div>

                <div className="space-y-6">
                  {/* Realistic Audio Visualizer */}
                  <div className="h-12 flex items-center justify-center gap-1.5 px-4 bg-nature-100/30 rounded-2xl">
                    {Array.from({ length: 30 }).map((_, i) => (
                      <motion.div 
                        key={i} 
                        className={`w-0.5 rounded-full transition-colors ${isPlaying ? 'bg-nature-400' : 'bg-nature-200'}`}
                        animate={{ 
                          height: isPlaying ? [10, Math.random() * 40 + 5, 15, Math.random() * 40 + 5, 10] : 10 
                        }}
                        transition={{ 
                          duration: 0.4, 
                          repeat: Infinity, 
                          delay: i * 0.03,
                          ease: "easeInOut"
                        }}
                      />
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-nature-400 font-mono">
                      {audioRef.current ? Math.floor(audioRef.current.currentTime / 60).toString().padStart(2, '0') + ':' + Math.floor(audioRef.current.currentTime % 60).toString().padStart(2, '0') : '00:00'}
                    </span>
                    <div className="flex items-center gap-6">
                      <button 
                        onClick={() => { if(audioRef.current) audioRef.current.currentTime -= 10 }}
                        className="text-nature-400 hover:text-nature-900 transition-colors"
                      >
                        <History size={20} />
                      </button>
                      <button 
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="w-16 h-16 bg-nature-900 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all"
                      >
                        {isPlaying ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
                      </button>
                      <button className="text-nature-300 cursor-not-allowed">
                        <ChevronRight size={20} />
                      </button>
                    </div>
                    <span className="text-[10px] font-bold text-nature-400 font-mono">{activeItem.duration}</span>
                  </div>
                </div>

                <div className="pt-6 border-t border-nature-100">
                   <div className="flex items-center justify-center gap-3">
                      <Volume2 size={16} className="text-nature-400" />
                      <div className="h-1 flex-1 bg-nature-100 rounded-full overflow-hidden relative">
                         <motion.div 
                           className="absolute inset-y-0 left-0 bg-nature-600"
                           style={{ width: `${progress}%` }}
                           transition={{ type: 'spring', bounce: 0, duration: 0.1 }}
                         />
                      </div>
                   </div>
                </div>
              </motion.div>
            ) : (
              <div className="nature-card p-20 text-center space-y-4 opacity-40">
                 <Mic size={48} className="mx-auto mb-2" />
                 <p className="font-serif text-xl italic">Select a testimony to listen to the whispers of the grove.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
