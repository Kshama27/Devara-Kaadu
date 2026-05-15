import { useState, useEffect } from 'react';
import { Wifi, WifiOff, CloudCheck, CloudOff, RefreshCw, ZapOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useConnectivity } from '../../hooks/useConnectivity';

export default function OfflineStatus() {
  const { isOnline, isHardwareOnline, isForcedOffline, toggleForceOffline } = useConnectivity();
  const [showStatus, setShowStatus] = useState(false);

  useEffect(() => {
    if (!isHardwareOnline || isForcedOffline) {
      setShowStatus(true);
    } else {
      setShowStatus(true);
      const timer = setTimeout(() => setShowStatus(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [isHardwareOnline, isForcedOffline]);

  return (
    <AnimatePresence>
      {showStatus && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-24 right-6 z-[60] flex flex-col items-end gap-3"
        >
          {/* Manual Toggle Chip */}
          <button 
            onClick={toggleForceOffline}
            className={`px-4 py-2 rounded-full shadow-lg text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 border backdrop-blur-md transition-all active:scale-95 ${
              isForcedOffline 
                ? 'bg-earth-900 border-earth-700 text-earth-100' 
                : 'bg-white/80 border-nature-100 text-nature-600'
            }`}
          >
            {isForcedOffline ? <ZapOff size={12} /> : <RefreshCw size={12} className="animate-spin-slow" />}
            {isForcedOffline ? 'Forced Offline' : 'Cloud Sync Active'}
            <div className={`w-2 h-2 rounded-full ${isForcedOffline ? 'bg-orange-400' : 'bg-green-400 animate-pulse'}`} />
          </button>

          {/* Connection Status Card */}
          <div className={`px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border backdrop-blur-xl ${
            isOnline 
              ? 'bg-nature-50/90 border-nature-200 text-nature-600' 
              : 'bg-red-50/90 border-red-200 text-red-600'
          }`}>
            {isOnline ? (
              <>
                <div className="bg-nature-100 p-2 rounded-xl">
                  <Wifi size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold font-sans-alt">Connected</span>
                  <span className="text-[10px] opacity-60">Syncing with forest database...</span>
                </div>
              </>
            ) : (
              <>
                <div className="bg-red-100 p-2 rounded-xl">
                  <WifiOff size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold font-sans-alt">Offline Mode</span>
                  <span className="text-[10px] opacity-60">{isHardwareOnline ? 'Manually disconnected' : 'Check network connection'}</span>
                </div>
              </>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
