import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Award, 
  Trophy, 
  Zap, 
  Trees, 
  Map as MapIcon, 
  Camera, 
  MessageSquare,
  ChevronRight,
  TrendingUp,
  Star
} from 'lucide-react';
import { cn } from '../../lib/utils';

export default function GuardianSystem() {
  const stats = [
    { label: 'Guardian Points', value: '4,250', icon: Zap, color: 'text-yellow-500' },
    { label: 'Current Level', value: 'Lv. 12', icon: TrendingUp, color: 'text-nature-500' },
    { label: 'Rank', value: '#24', icon: Trophy, color: 'text-earth-500' },
  ];

  const badges = [
    { name: 'Seed Sower', icon: Trees, color: 'bg-green-100 text-green-600', earned: true, date: 'May 2025' },
    { name: 'Truth Teller', icon: ShieldCheck, color: 'bg-blue-100 text-blue-600', earned: true, date: 'Jun 2025' },
    { name: 'Lens Guardian', icon: Camera, color: 'bg-orange-100 text-orange-600', earned: true, date: 'Aug 2025' },
    { name: 'Map Maker', icon: MapIcon, color: 'bg-purple-100 text-purple-600', earned: false },
    { name: 'Elder Voice', icon: MessageSquare, color: 'bg-earth-100 text-earth-600', earned: false },
  ];

  const levels = [
    { name: 'Green Novice', min: 0, max: 1000, current: true },
    { name: 'Tree Watcher', min: 1001, max: 5000, current: false },
    { name: 'Grove Sentinel', min: 5001, max: 15000, current: false },
    { name: 'Elder Guardian', min: 15001, max: 50000, current: false },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="space-y-6">
          <div className="nature-card p-10 bg-nature-600 text-nature-50 relative overflow-hidden">
            <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-full border-4 border-nature-400/30 p-1">
                  <div className="w-full h-full bg-nature-700 rounded-full flex items-center justify-center">
                    <Trees size={32} className="text-nature-400" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-serif">Community Guardian</h3>
                  <p className="font-sans-alt text-nature-200">Grove Sentinel Rank</p>
                </div>
              </div>
              
              <div className="space-y-2">
                 <div className="flex justify-between font-sans-alt">
                   <span>Level 12 Explorer</span>
                   <span>4250 / 5000 XP</span>
                 </div>
                 <div className="h-2 bg-nature-700 rounded-full overflow-hidden">
                   <motion.div 
                     initial={{ width: 0 }}
                     animate={{ width: '85%' }}
                     className="h-full bg-nature-400" 
                   />
                 </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {stats.map((stat, i) => (
                  <div key={i} className="bg-white/5 p-3 rounded-2xl border border-white/5 text-center">
                    <stat.icon size={16} className={cn("mx-auto mb-1", stat.color)} />
                    <div className="text-sm font-bold">{stat.value}</div>
                    <div className="font-sans-alt text-[8px] opacity-50">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="nature-card p-8 space-y-6">
             <h4 className="font-serif text-xl border-b border-nature-100 pb-4">Progression Path</h4>
             <div className="space-y-6 relative">
                <div className="absolute left-[15px] top-2 bottom-2 w-0.5 bg-nature-100" />
                {levels.map((lvl, i) => (
                  <div key={i} className={cn(
                    "flex gap-4 relative z-10",
                    lvl.min <= 4250 ? "opacity-100" : "opacity-40"
                  )}>
                    <div className={cn(
                      "w-8 h-8 rounded-full border-4 border-white shadow-md flex items-center justify-center shrink-0",
                      lvl.min <= 4250 ? "bg-nature-500 text-white" : "bg-nature-100 text-nature-400"
                    )}>
                      {lvl.min <= 4250 ? <ShieldCheck size={14} /> : <div className="w-1.5 h-1.5 rounded-full bg-current" />}
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-nature-900">{lvl.name}</h5>
                      <p className="text-[10px] text-nature-500">{lvl.min.toLocaleString()} - {lvl.max.toLocaleString()} XP</p>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>

        {/* Badges & Achievements */}
        <div className="lg:col-span-2 space-y-12">
          <div className="space-y-6">
            <h3 className="text-3xl font-serif">Badges of Honor</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              {badges.map((badge, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className={cn(
                    "nature-card p-6 flex flex-col items-center text-center group transition-all",
                    badge.earned ? "bg-white border-nature-200 shadow-lg" : "bg-nature-50/50 border-nature-100 opacity-60 grayscale"
                  )}
                >
                  <div className={cn("w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-transform group-hover:scale-110", badge.color)}>
                    <badge.icon size={28} />
                  </div>
                  <h4 className="font-serif font-bold text-lg leading-tight">{badge.name}</h4>
                  {badge.earned ? (
                    <div className="mt-2 text-[10px] text-nature-400 font-bold uppercase tracking-widest bg-nature-50 px-2 py-0.5 rounded-md">
                      Earned {badge.date}
                    </div>
                  ) : (
                    <div className="mt-2 text-[10px] text-nature-400 font-bold uppercase tracking-widest italic">
                      Locked
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
             <div className="flex items-center justify-between">
               <h3 className="text-3xl font-serif">Community Leaderboard</h3>
               <div className="text-[10px] uppercase font-bold text-nature-400 tracking-widest">Region: Karnataka Central</div>
             </div>
             <div className="nature-card overflow-hidden">
               {[
                 { rank: 1, user: 'Arun K.', points: '12,450', impact: '32 Reports', photo: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=200&h=200&fit=crop' },
                 { rank: 2, user: 'Deepa Hegde', points: '11,200', impact: '24 Reports', photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop' },
                 { rank: 3, user: 'Kavya Rao', points: '9,800', impact: '18 Reports', photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop' },
                 { rank: 24, user: 'You', points: '4,250', impact: '5 Reports', photo: null, isCurrent: true },
               ].map((item, i) => (
                 <div 
                   key={i} 
                   className={cn(
                     "flex items-center gap-6 p-4 border-b border-nature-50 last:border-0 transition-colors",
                     item.isCurrent ? "bg-nature-900 text-white" : "hover:bg-nature-50"
                    )}
                  >
                   <div className={cn(
                     "w-8 text-center text-lg font-serif font-bold italic",
                     item.isCurrent ? "text-nature-400" : "text-nature-300"
                   )}>
                     #{item.rank}
                   </div>
                   <div className="w-12 h-12 rounded-full overflow-hidden bg-nature-100 border-2 border-white shadow-sm shrink-0">
                     {item.photo ? <img src={item.photo} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-nature-400"><Trees size={16}/></div>}
                   </div>
                   <div className="flex-1">
                      <h5 className="font-bold">{item.user}</h5>
                      <p className={cn("text-[10px] uppercase font-medium", item.isCurrent ? "opacity-60" : "text-nature-500")}>
                        {item.impact} Verified
                      </p>
                   </div>
                   <div className="text-right">
                      <div className="text-lg font-bold">{item.points}</div>
                      <div className={cn("text-[8px] uppercase tracking-wider", item.isCurrent ? "opacity-60" : "text-nature-400")}>Total Points</div>
                   </div>
                   <ChevronRight size={16} className={item.isCurrent ? "text-nature-700" : "text-nature-200"} />
                 </div>
               ))}
             </div>
             <button className="w-full py-4 bg-nature-50 border border-nature-100 rounded-3xl text-sm font-bold text-nature-600 hover:bg-nature-100 transition-all">
                See Global Leaderboard
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stars({ className }: { className?: string }) {
  return (
    <div className={cn("grid grid-cols-6 gap-2 p-4", className)}>
      {[...Array(24)].map((_, i) => (
        <Star key={i} size={12} className="text-white" />
      ))}
    </div>
  );
}
