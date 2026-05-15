import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Book, 
  Volume2, 
  Languages, 
  PlayCircle, 
  PauseCircle,
  ArrowRight,
  History,
  Feather
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { StoryData } from '../../hooks/useRealtimeData';

interface MythExplorerProps {
  stories: StoryData[];
}

export default function MythExplorer({ stories }: MythExplorerProps) {
  const [selectedStory, setSelectedStory] = useState<StoryData | null>(stories[0] || null);
  const [isKannada, setIsKannada] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Sync selected story when stories load
  useEffect(() => {
    if (stories.length > 0 && (!selectedStory || !selectedStory.id)) {
      setSelectedStory(stories[0]);
    }
  }, [stories, selectedStory]);

  if (stories.length === 0) {
    return (
      <div className="max-w-4xl mx-auto text-center py-20 space-y-6">
        <div className="w-24 h-24 bg-nature-100 rounded-full flex items-center justify-center mx-auto mb-6 text-nature-400">
          <Book size={48} />
        </div>
        <h3 className="font-serif text-3xl text-nature-900">The Archives are Quiet</h3>
        <p className="text-nature-600 font-serif text-xl italic max-w-lg mx-auto">
          The cloud database hasn't been synchronized with our ancestral data yet. 
        </p>
        <div className="bg-white p-8 rounded-[2rem] border border-nature-100 shadow-sm max-w-md mx-auto">
          <p className="text-sm text-nature-500 leading-relaxed mb-6">
            To restore the stories and species library, please visit your **Guardian Profile** and click **"Sync Local Datasets"**.
          </p>
          <div className="flex items-center justify-center gap-2 text-nature-400 text-xs font-bold uppercase tracking-widest">
            <div className="w-2 h-2 rounded-full bg-nature-400 animate-ping" />
            Waiting for Connection
          </div>
        </div>
      </div>
    );
  }

  if (!selectedStory) return null;

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-12">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-earth-100 text-earth-700 rounded-2xl flex items-center justify-center">
            <Feather size={24} />
          </div>
          <div>
            <h2 className="text-4xl font-serif">Myths & Legends</h2>
            <p className="text-nature-600">Ancient stories that preserved the green temples of Karnataka.</p>
          </div>
        </div>
        
        <button 
          onClick={() => setIsKannada(!isKannada)}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-nature-200 rounded-full text-sm font-bold text-nature-700 hover:bg-nature-50 transition-all hover:shadow-lg"
        >
          <Languages size={18} />
          {isKannada ? 'English Mode' : 'ಕನ್ನಡದಲ್ಲಿ ಓದಿ'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left: Content Area */}
        <div className="lg:col-span-2 space-y-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedStory.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="nature-card p-10 bg-white shadow-xl relative"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3 text-earth-600 font-bold uppercase tracking-widest text-xs">
                  <History size={16} />
                  Village Lore • {selectedStory.id === '1' ? 'Coastal' : 'Western Ghats'}
                </div>
                {selectedStory.audio && (
                  <button 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold text-xs transition-all ${
                      isPlaying ? 'bg-earth-500 text-white' : 'bg-earth-100 text-earth-700'
                    }`}
                  >
                    {isPlaying ? <PauseCircle size={18} /> : <PlayCircle size={18} />}
                    {isPlaying ? 'Playing Audio' : 'Play Narration'}
                  </button>
                ) }
              </div>

              <div className="prose prose-nature max-w-none">
                <h1 className="text-5xl font-serif mb-6 text-nature-900">
                  {isKannada ? selectedStory.kannadaTitle : selectedStory.title}
                </h1>
                <div className="text-nature-700 leading-relaxed font-serif text-xl space-y-6">
                  <ReactMarkdown>
                    {isKannada && selectedStory.kannadaContent ? selectedStory.kannadaContent : selectedStory.content}
                  </ReactMarkdown>
                </div>
              </div>

              <div className="mt-12 flex items-center justify-between p-6 bg-nature-50 rounded-3xl border border-nature-100">
                <div className="flex -space-x-3">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-earth-200 flex items-center justify-center text-earth-600 font-bold text-xs">
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-nature-900 flex items-center justify-center text-white text-xs">
                    +12
                  </div>
                </div>
                <p className="text-xs text-nature-500 font-medium">Stories contributed by local elders and botanists.</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: Story List */}
        <div className="space-y-6">
          <h3 className="font-serif text-2xl px-2">Scroll through Ages</h3>
          <div className="space-y-4">
            {stories.map((story) => (
              <motion.div
                key={story.id}
                whileHover={{ x: 5 }}
                onClick={() => setSelectedStory(story)}
                className={`nature-card cursor-pointer transition-all ${
                  selectedStory.id === story.id 
                    ? 'border-earth-400 bg-earth-50 ring-2 ring-earth-100 ring-offset-2' 
                    : 'hover:bg-nature-50'
                }`}
              >
                <div className="flex gap-4 p-4">
                  <img src={story.imageUrl || 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=200'} alt="" className="w-20 h-20 rounded-xl object-cover" />
                  <div className="flex-1">
                    <h4 className="font-serif font-bold text-lg">{story.title}</h4>
                    <p className="text-xs text-nature-500 line-clamp-2 mt-1">{story.content.substring(0, 80)}...</p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex gap-2">
                         <Book size={12} className="text-nature-400" />
                         <span className="text-[10px] text-nature-400 font-bold uppercase tracking-wider">Mythology</span>
                      </div>
                      {selectedStory.id === story.id && <ArrowRight size={14} className="text-earth-500" />}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            <div className="nature-card p-6 border-dashed border-2 bg-nature-50/50 text-center">
               <Volume2 size={32} className="mx-auto text-nature-200 mb-4" />
               <p className="text-xs text-nature-400 font-medium">Coming Soon: Audio Archive of Native Elders' Folklore</p>
               <button className="mt-4 text-earth-600 text-xs font-bold uppercase tracking-widest hover:underline">Support Archive</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
