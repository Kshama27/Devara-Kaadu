import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { 
  ThermometerSnowflake, 
  Droplets, 
  Wind, 
  CloudRain,
  ArrowDownCircle,
  TrendingUp,
  Leaf
} from 'lucide-react';
import { motion } from 'framer-motion';

const TEMP_DATA = [
  { name: 'City Center', temp: 32 },
  { name: 'Suburbs', temp: 30 },
  { name: 'Rural Area', temp: 28 },
  { name: 'Sacred Grove', temp: 24 },
];

const WATER_DATA = [
  { month: 'Jan', city: 20, grove: 45 },
  { month: 'Feb', city: 15, grove: 40 },
  { month: 'Mar', city: 10, grove: 35 },
  { month: 'Apr', city: 30, grove: 60 },
  { month: 'May', city: 45, grove: 85 },
  { month: 'Jun', city: 80, grove: 120 },
];

export default function ClimateImpact() {
  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-12">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <CloudRain size={32} />
        </div>
        <h2 className="text-4xl font-serif">Ecological Shield</h2>
        <p className="text-nature-600">
          Sacred groves are not just religious sites; they are critical environmental 
          infrastructures that mitigate the effects of climate change.
        </p>
      </div>

      {/* Main Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { label: 'Temp Reduction', value: '-8°C', desc: 'Lower temperature inside groves compared to urban centers.', icon: ThermometerSnowflake, color: 'bg-earth-100 text-earth-500' },
          { label: 'Water Recharge', value: '3.5x', desc: 'Higher groundwater absorption rate than open landscapes.', icon: Droplets, color: 'bg-nature-100 text-nature-400' },
          { label: 'CO2 Sequestration', value: '450t', desc: 'Metric tons of carbon absorbed annually by a typical 5-acre grove.', icon: Leaf, color: 'bg-accent-green text-nature-500' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="nature-card p-10 group hover:border-nature-400 transition-all border-b-8 border-nature-200"
          >
            <div className={`w-12 h-12 ${stat.color} rounded-2xl flex items-center justify-center mb-6`}>
              <stat.icon size={24} />
            </div>
            <div className="text-5xl font-serif mb-2 text-nature-600">{stat.value}</div>
            <h4 className="font-sans-alt text-nature-300 mb-4">{stat.label}</h4>
            <p className="text-sm text-nature-400 leading-relaxed italic">{stat.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Temp Chart */}
        <div className="nature-card p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-serif">Micro-Climate Control</h3>
              <p className="text-xs text-nature-500 font-bold uppercase mt-1">Temperature Variance (°C)</p>
            </div>
            <div className="bg-nature-100 p-2 rounded-xl text-nature-600">
              <ThermometerSnowflake size={20} />
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={TEMP_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: 'rgba(116, 148, 77, 0.05)' }}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Bar 
                  dataKey="temp" 
                  fill="#74944d" 
                  radius={[10, 10, 0, 0]} 
                  label={{ position: 'top', fontSize: 10, fill: '#74944d', fontWeight: 'bold' }} 
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-8 flex items-start gap-4 p-4 bg-nature-50 rounded-2xl">
             <div className="bg-nature-900 text-white p-2 rounded-xl h-fit">
               <ArrowDownCircle size={16} />
             </div>
             <p className="text-xs text-nature-600 leading-relaxed font-medium">
               Dense canopy cover and high transpiration rates create a "Natural Air Conditioning" effect, 
               crucial for animal survival during heatwaves.
             </p>
          </div>
        </div>

        {/* Water Chart */}
        <div className="nature-card p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-serif">Groundwater Retention</h3>
              <p className="text-xs text-nature-500 font-bold uppercase mt-1">Rainwater Absorption (mm/hr)</p>
            </div>
            <div className="bg-blue-100 p-2 rounded-xl text-blue-600">
              <Droplets size={20} />
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={WATER_DATA}>
                <defs>
                  <linearGradient id="colorGrove" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="month" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                   contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Area type="monotone" dataKey="grove" stroke="#3b82f6" fillOpacity={1} fill="url(#colorGrove)" strokeWidth={3} name="Grove Soil" />
                <Area type="monotone" dataKey="city" stroke="#94a3b8" fillOpacity={0} strokeWidth={2} strokeDasharray="5 5" name="Normal Soil" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-8 flex items-start gap-4 p-4 bg-blue-50 rounded-2xl">
             <div className="bg-blue-600 text-white p-2 rounded-xl h-fit">
               <TrendingUp size={16} />
             </div>
             <p className="text-xs text-blue-800 leading-relaxed font-medium">
               Sacred groves act as "Natural Sponges," purifying and recharging aquifers that supply water 
               to surrounding agricultural lands during dry spells.
             </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="nature-card p-10 bg-nature-900 text-white overflow-hidden relative">
           <h3 className="text-3xl font-serif mb-4 relative z-10">Carbon Credits & Metrics</h3>
           <p className="text-nature-300 text-sm mb-8 max-w-sm relative z-10 leading-relaxed font-light">
             Quantifying the invisible labor of our ancient forests. A single Devarabana sequestering carbon 
             equivalent to removing 50 cars from the road every year.
           </p>
           <div className="flex gap-4 relative z-10">
              <div className="bg-white/10 p-4 rounded-2xl border border-white/10 backdrop-blur-md">
                <div className="text-3xl font-bold mb-1">12k</div>
                <div className="text-[10px] uppercase tracking-wider opacity-60">Total CO2 Tons</div>
              </div>
              <div className="bg-white/10 p-4 rounded-2xl border border-white/10 backdrop-blur-md">
                <div className="text-3xl font-bold mb-1">94%</div>
                <div className="text-[10px] uppercase tracking-wider opacity-60">Purity Rating</div>
              </div>
           </div>
           <Wind className="absolute top-10 right-10 w-48 h-48 opacity-10 rotate-12" />
        </div>

        <div className="nature-card p-10 flex flex-col justify-center">
           <h3 className="text-3xl font-serif mb-4">Soil Erosion Prevention</h3>
           <p className="text-nature-600 text-sm mb-6 leading-relaxed">
             Complex root networks of endemic giants like the Ficus species hold the soil together, 
             preventing landslides and topsoil loss in the hilly regions of Karnataka.
           </p>
           <div className="space-y-4">
             {[
               { label: 'Root Density', val: 88 },
               { label: 'Topsoil Depth', val: 74 },
               { label: 'Siltation Control', val: 92 },
             ].map(item => (
               <div key={item.label} className="space-y-1">
                 <div className="flex justify-between text-[10px] uppercase tracking-widest font-bold text-nature-500">
                    <span>{item.label}</span>
                    <span>{item.val}%</span>
                 </div>
                 <div className="h-1 bg-nature-100 rounded-full overflow-hidden">
                   <motion.div 
                     initial={{ width: 0 }}
                     whileInView={{ width: `${item.val}%` }}
                     viewport={{ once: true }}
                     className="h-full bg-nature-500" 
                   />
                 </div>
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
}
