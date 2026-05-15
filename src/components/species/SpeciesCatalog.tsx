import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  MapPin, 
  Heart, 
  Share2, 
  ArrowLeft,
  Filter,
  Info,
  Droplets,
  Wind,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { SpeciesData } from '../../hooks/useRealtimeData';

interface SpeciesCatalogProps {
  species: SpeciesData[];
}

export default function SpeciesCatalog({ species }: SpeciesCatalogProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState<SpeciesData | null>(null);
  const [isKannada, setIsKannada] = useState(false);

  const categories = ['All', 'Tree', 'Herb', 'Shrub', 'Medicinal'];

  const filteredSpecies = species.filter(s => {
    const term = searchTerm.toLowerCase();
    const matchesSearch = s.commonName.toLowerCase().includes(term) || 
                         s.scientificName.toLowerCase().includes(term) ||
                         (s.kannadaName && s.kannadaName.includes(term));
    const matchesCategory = selectedCategory === 'All' || s.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (selectedItem) {
    return (
      <div className="max-w-6xl mx-auto pb-12">
        <div className="flex justify-between items-center mb-8">
          <button 
            onClick={() => setSelectedItem(null)}
            className="flex items-center gap-2 text-nature-500 font-sans-alt hover:text-nature-600 transition-colors"
          >
            <ArrowLeft size={16} />
            {isKannada ? 'ಹಿಂತಿರುಗಿ' : 'Back to Catalog'}
          </button>
          
          <div className="flex bg-white border border-nature-100 rounded-full p-1 shadow-sm">
            <button 
              onClick={() => setIsKannada(false)}
              className={`px-6 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${!isKannada ? 'bg-nature-900 text-white shadow-md' : 'text-nature-400'}`}
            >
              English
            </button>
            <button 
              onClick={() => setIsKannada(true)}
              className={`px-6 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${isKannada ? 'bg-nature-900 text-white shadow-md' : 'text-nature-400'}`}
            >
              ಕನ್ನಡ
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="nature-card overflow-hidden h-[400px] lg:h-[600px]"
          >
            <img src={selectedItem.imageUrl} alt={selectedItem.commonName} className="w-full h-full object-cover" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div>
              <span className="organic-pill bg-nature-100 text-nature-400">{selectedItem.category}</span>
              <h2 className="text-6xl font-serif text-nature-600 mt-4">
                {isKannada && selectedItem.kannadaName ? selectedItem.kannadaName : selectedItem.commonName}
              </h2>
              <p className="text-xl italic font-serif text-nature-300 mt-2">{selectedItem.scientificName}</p>
              <div className="flex gap-4 mt-4 font-sans-alt text-nature-400">
                <span>Local Name: {selectedItem.localName}</span>
                {selectedItem.kannadaName && !isKannada && <span className="opacity-60 border-l border-nature-100 pl-4">{selectedItem.kannadaName}</span>}
              </div>
            </div>

            <div className="prose prose-nature max-w-none text-nature-500 border-l-2 border-nature-100 pl-6 py-2 italic text-lg leading-relaxed">
              {isKannada && selectedItem.kannadaDescription ? selectedItem.kannadaDescription : selectedItem.description}
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-earth-50 p-6 rounded-3xl border border-earth-100">
                <h4 className="font-sans-alt text-earth-300 mb-3 flex items-center gap-2">
                  <ShieldCheck size={14} /> {isKannada ? 'ಔಷಧೀಯ ಗುಣಗಳು' : 'Medicinal Uses'}
                </h4>
                <p className="text-sm text-earth-500 leading-relaxed">
                  {isKannada && selectedItem.kannadaMedicinal ? selectedItem.kannadaMedicinal : selectedItem.medicinalUses}
                </p>
              </div>
              <div className="bg-nature-50 p-6 rounded-3xl border border-nature-100">
                <h4 className="font-sans-alt text-nature-300 mb-3 flex items-center gap-2">
                  <Info size={14} /> {isKannada ? 'ಸಾಂಪ್ರದಾಯಿಕ ಬಳಕೆ' : 'Ritual Uses'}
                </h4>
                <p className="text-sm text-nature-500 leading-relaxed">
                  {isKannada && selectedItem.kannadaRitual ? selectedItem.kannadaRitual : selectedItem.ritualUses}
                </p>
              </div>
            </div>

            <button className="w-full py-4 bg-nature-400 text-white rounded-full font-sans-alt shadow-xl hover:scale-105 transition-all">
              {isKannada ? 'ಹತ್ತಿರದ ತೋಪುಗಳಲ್ಲಿ ಪತ್ತೆ ಮಾಡಿ' : 'Locate in Nearby Groves'}
            </button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-nature-200">
        <div>
          <h2 className="text-5xl font-serif text-nature-600">{isKannada ? 'ಜೀವಂತ ಗ್ರಂಥಾಲಯ' : 'The Living Library'}</h2>
          <p className="text-nature-300 font-serif text-xl mt-2 italic">
            {isKannada ? 'ಪವಿತ್ರ ನೆರಳುಗಳಲ್ಲಿ ಜೀವವೈವಿಧ್ಯದ ದಾಖಲೆ.' : 'Catalog of biodiversity in the sacred shadows.'}
          </p>
        </div>
        
        <div className="flex gap-4 items-center">
          <div className="flex bg-white border border-nature-100 rounded-full p-1 shadow-sm">
            <button 
              onClick={() => setIsKannada(false)}
              className={`px-6 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${!isKannada ? 'bg-nature-900 text-white shadow-md' : 'text-nature-400'}`}
            >
              EN
            </button>
            <button 
              onClick={() => setIsKannada(true)}
              className={`px-6 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${isKannada ? 'bg-nature-900 text-white shadow-md' : 'text-nature-400'}`}
            >
              KN
            </button>
          </div>

          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-nature-300" size={18} />
            <input 
              type="text" 
              placeholder={isKannada ? 'ಹುಡುಕಿ...' : 'Search species...'}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white border border-nature-200 rounded-full pl-12 pr-6 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-nature-400/20 w-64 transition-all"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredSpecies.map((item, i) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelectedItem(item)}
              className="group cursor-pointer"
            >
              <div className="relative h-64 nature-card mb-4 overflow-hidden">
                <img src={item.imageUrl} alt="" className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500" />
                <div className="absolute top-4 left-4">
                  <span className="organic-pill bg-white/90">{item.category}</span>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-serif text-2xl text-nature-600 group-hover:text-nature-400 transition-colors">
                    {isKannada && item.kannadaName ? item.kannadaName : item.commonName}
                  </h3>
                  <p className="text-sm italic font-serif text-nature-300">{item.scientificName}</p>
                </div>
                <button className="bg-nature-50 p-2 rounded-full text-nature-300 hover:text-nature-400 transition-colors">
                  <ChevronRight size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredSpecies.length === 0 && (
        <div className="text-center py-20 opacity-40">
           <Search size={48} className="mx-auto mb-4" />
           <p className="font-serif text-2xl italic">
            {isKannada ? 'ಯಾವುದೇ ಫಲಿತಾಂಶಗಳು ಕಂಡುಬಂದಿಲ್ಲ.' : 'No species found in current archives.'}
           </p>
        </div>
      )}
    </div>
  );
}
