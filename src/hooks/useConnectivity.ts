import { useState, useEffect } from 'react';

export function useConnectivity() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isForcedOffline, setIsForcedOffline] = useState(() => {
    return localStorage.getItem('devara_kaadu_force_offline') === 'true';
  });

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const toggleForceOffline = () => {
    const newState = !isForcedOffline;
    setIsForcedOffline(newState);
    localStorage.setItem('devara_kaadu_force_offline', String(newState));
    // Optionally trigger a page reload or state reset if needed
    window.location.reload(); 
  };

  return {
    isOnline: isOnline && !isForcedOffline,
    isHardwareOnline: isOnline,
    isForcedOffline,
    toggleForceOffline
  };
}
