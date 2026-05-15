import { useState } from 'react';
import { Search, Filter, MapPin, Trees, Info } from 'lucide-react';
import { GROVE_TYPES } from '../../constants';
import { motion } from 'framer-motion';

interface GroveDirectoryProps {
  onSelectGrove: (id: string) => void;
  groves: any[];
}

export default function GroveDirectory({ onSelectGrove, groves }: GroveDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);

  const districts = Array.from(new Set(groves.map(g => g.district)));

  const filteredGroves = groves.filter(grove => {
    const matchesSearch = grove.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = !selectedType || grove.type === selectedType;
    const matchesDistrict = !selectedDistrict || grove.district === selectedDistrict;
    return matchesSearch && matchesType && matchesDistrict;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2">
          <h2 className="text-4xl font-serif">Sacred Grove Directory</h2>
          <p className="text-nature-600">Discover over 1,200 hidden ecological treasures across Karnataka.</p>
        </div>
        
        <div className="flex flex-wrap gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-nature-400" size={18} />
            <input 
              type="text" 
              placeholder="Search groves..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white border border-nature-200 rounded-full pl-10 pr-6 py-2 focus:outline-none focus:ring-2 focus:ring-nature-400 w-64 shadow-sm"
            />
          </div>
          <div className="nature-card flex p-1 rounded-full bg-white shadow-sm">
            <select 
              className="bg-transparent px-4 py-1 text-sm focus:outline-none cursor-pointer"
              onChange={(e) => setSelectedType(e.target.value || null)}
            >
              <option value="">All Types</option>
              {GROVE_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
            </select>
            <div className="w-px bg-nature-100 my-1" />
            <select 
              className="bg-transparent px-4 py-1 text-sm focus:outline-none cursor-pointer"
              onChange={(e) => setSelectedDistrict(e.target.value || null)}
            >
              <option value="">All Districts</option>
              {districts.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Map Placeholder */}
        <div className="lg:col-span-3 nature-card relative h-[600px] bg-nature-100 overflow-hidden group">
          <div className="absolute inset-0 bg-[#f0f4e8]">
            {/* Visual representation of a map */}
            <div className="w-full h-full opacity-30 grayscale contrast-125" style={{ 
              backgroundImage: `url("https://www.google.com/maps/vt/pb=!1m5!1m4!1i10!2i735!3i465!4m2!1m1!1e0!5m3!1f0!2f0!3f0!5m2!1e0!1e4!6m1!1e1")`,
              backgroundSize: 'cover'
            }} />
            
            {/* Simulated Markers */}
            {filteredGroves.map((grove) => (
              <motion.div
                key={grove.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group/marker"
                style={{ 
                  left: `${((grove.location.lng - 74) / 3) * 100}%`, // Rough mapping
                  top: `${100 - ((grove.location.lat - 11) / 4) * 100}%` 
                }}
                onClick={() => onSelectGrove(grove.id)}
              >
                <div className="relative">
                  <div className="bg-nature-600 text-white p-2 rounded-full shadow-lg group-hover/marker:bg-earth-500 transition-colors">
                    <MapPin size={20} />
                  </div>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-nature-900 text-white text-[10px] px-2 py-1 rounded-md whitespace-nowrap opacity-0 group-hover/marker:opacity-100 transition-opacity">
                    {grove.name}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between pointer-events-none">
            <div className="bg-white/90 backdrop-blur-md p-4 rounded-3xl shadow-xl pointer-events-auto border border-nature-100 max-w-xs">
              <div className="flex gap-3">
                <div className="bg-nature-100 text-nature-600 p-2 rounded-xl h-fit">
                  <Info size={18} />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold">Map Guide</h4>
                  <p className="text-[10px] text-nature-500 mt-1">Markers represent protected sacred sites. Click a marker to view scientific and cultural details.</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col gap-2 pointer-events-auto">
              <button className="bg-white p-2 rounded-full shadow-lg hover:bg-nature-50 text-nature-600">
                <Plus size={20} />
              </button>
              <button className="bg-white p-2 rounded-full shadow-lg hover:bg-nature-50 text-nature-600">
                <Minus size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar List */}
        <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
          {filteredGroves.length === 0 ? (
            <div className="text-center py-12 nature-card bg-nature-50/50 border-dashed">
              <Search className="mx-auto text-nature-200 mb-2" size={32} />
              <p className="text-sm text-nature-500">No groves found in this area.</p>
            </div>
          ) : (
            filteredGroves.map((grove) => (
              <motion.div
                key={grove.id}
                layout
                whileHover={{ scale: 1.02 }}
                className="nature-card p-4 cursor-pointer hover:border-nature-400 transition-all group"
                onClick={() => onSelectGrove(grove.id)}
              >
                <img src={grove.images[0]} alt="" className="w-full h-24 object-cover rounded-2xl mb-3" />
                <h4 className="font-serif font-bold text-lg leading-tight group-hover:text-nature-600 transition-colors">
                  {grove.name}
                </h4>
                <div className="flex items-center gap-2 mt-2">
                   <div className="bg-nature-100 text-nature-700 text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                    {grove.type}
                  </div>
                  <span className="text-[10px] text-nature-500">{grove.district}</span>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function Plus({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  );
}

function Minus({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  );
}
