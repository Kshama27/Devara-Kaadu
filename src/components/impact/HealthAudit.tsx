import { motion } from 'framer-motion';
import { 
  Activity, 
  Wind, 
  Droplets, 
  Trees, 
  AlertTriangle,
  ChevronRight,
  TrendingUp,
  Brain,
  ShieldCheck,
  Zap
} from 'lucide-react';

interface MetricProps {
  label: string;
  value: string;
  icon: any;
  color: string;
  trend: string;
  desc: string;
}

const MetricCard = ({ label, value, icon: Icon, color, trend, desc }: MetricProps) => (
  <div className="nature-card p-6 border-b-4 border-nature-100 group hover:border-nature-400 transition-all">
    <div className="flex justify-between items-start mb-4">
      <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center`}>
        <Icon size={20} />
      </div>
      <div className="flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">
        <TrendingUp size={10} />
        {trend}
      </div>
    </div>
    <div className="text-3xl font-serif text-nature-900 mb-1">{value}</div>
    <div className="text-[10px] uppercase tracking-widest font-bold text-nature-400 mb-2">{label}</div>
    <p className="text-[11px] text-nature-500 leading-relaxed italic">{desc}</p>
  </div>
);

export default function HealthAudit() {
  const healthScore = 88;

  const metrics = [
    { label: 'Canopy Density', value: '74%', icon: Trees, color: 'bg-nature-100 text-nature-600', trend: '+4%', desc: 'Calculated from satellite and ground sentinel lidar data.' },
    { label: 'Groundwater Level', value: '3.2m', icon: Droplets, color: 'bg-blue-100 text-blue-600', trend: 'Stable', desc: 'Average depth of sacred well recharge during summer.' },
    { label: 'Air Purity (AQI)', value: '18', icon: Wind, color: 'bg-teal-100 text-teal-600', trend: '-2%', desc: 'Excellent purity due to dense foliage interception.' },
    { label: 'Bio Complexity', value: 'High', icon: Activity, color: 'bg-orange-100 text-orange-600', trend: 'Growing', desc: 'Variety of symbiotic relationships detected in core areas.' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-nature-200 pb-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-nature-400 font-sans-alt text-xs font-bold uppercase tracking-widest">
            <ShieldCheck size={14} /> Ecosystem Audit System
          </div>
          <h2 className="text-5xl font-serif text-nature-900">Health Index</h2>
          <p className="text-nature-500 font-serif italic text-lg opacity-60">Real-time biological resonance of the sacred canopy.</p>
        </div>

        <div className="flex items-center gap-6 bg-nature-50 p-6 rounded-[2rem] border border-nature-100">
          <div className="relative w-24 h-24 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90">
              <circle cx="48" cy="48" r="40" fill="transparent" stroke="#E2E8F0" strokeWidth="8" />
              <motion.circle 
                cx="48" 
                cy="48" 
                r="40" 
                fill="transparent" 
                stroke={healthScore > 70 ? "#4A5D23" : "#F27D26"}
                strokeWidth="8" 
                strokeDasharray="251.2"
                initial={{ strokeDashoffset: 251.2 }}
                animate={{ strokeDashoffset: 251.2 * (1 - healthScore / 100) }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-serif text-nature-900">{healthScore}</span>
              <span className="text-[8px] uppercase font-bold text-nature-400">Score</span>
            </div>
          </div>
          <div>
            <div className="text-xs font-bold text-nature-900 uppercase mb-1">Ecosystem Vitality</div>
            <div className="text-xs text-nature-500">The forest is <span className="text-nature-600 font-bold">Thriving</span></div>
            <div className="mt-2 flex gap-1">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className={`h-1 w-4 rounded-full ${i <= 4 ? 'bg-nature-400' : 'bg-nature-100'}`} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((m, i) => <MetricCard key={i} {...m} />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 nature-card p-10 bg-nature-900 text-white overflow-hidden relative">
          <div className="relative z-10 space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                <Brain className="text-nature-400" size={24} />
              </div>
              <div>
                <h4 className="text-xl font-serif">AI Synthesis Insights</h4>
                <p className="text-xs text-nature-400 font-sans-alt">Predictive Bioremediation Engine</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: 'Regeneration Alert', text: 'Sapling survival rate has increased by 12% in the core zonations.', icon: Zap },
                { title: 'Hydration Model', text: 'Deep aquifers reached optimal saturation after the last monsoon cycle.', icon: Droplets },
              ].map((insight, i) => (
                <div key={i} className="p-6 bg-white/5 rounded-3xl border border-white/5 space-y-3">
                  <div className="flex items-center gap-2 text-nature-400 font-bold uppercase text-[10px]">
                    <insight.icon size={12} /> {insight.title}
                  </div>
                  <p className="text-sm leading-relaxed opacity-70 italic">{insight.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-nature-400/10 blur-[100px]" />
        </div>

        <div className="nature-card p-10 border-l-8 border-nature-600 bg-nature-50">
          <h4 className="text-lg font-serif mb-6 flex items-center gap-2">
            <AlertTriangle className="text-orange-500" size={20} />
            Risk Assessment
          </h4>
          <div className="space-y-6">
            {[
              { risk: 'Soil Erosion', level: 'Low', color: 'bg-green-100 text-green-600' },
              { risk: 'Human Incursion', level: 'Moderate', color: 'bg-orange-100 text-orange-600' },
              { risk: 'Fungal Infection', level: 'Minimal', color: 'bg-green-100 text-green-600' },
            ].map((r, i) => (
              <div key={i} className="flex justify-between items-center pb-4 border-b border-nature-100 last:border-0 last:pb-0">
                <span className="text-sm font-sans-alt">{r.risk}</span>
                <span className={`organic-pill ${r.color} text-[10px]`}>{r.level}</span>
              </div>
            ))}
          </div>
          <button className="mt-8 w-full py-3 bg-nature-100 text-nature-600 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-nature-200 transition-colors flex items-center justify-center gap-2">
            Download Audit Report <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
