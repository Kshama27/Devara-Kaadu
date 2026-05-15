import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trees, 
  Map as MapIcon, 
  Search, 
  BookOpen, 
  AlertTriangle, 
  User, 
  Home,
  CloudRain,
  ShieldCheck,
  Globe,
  Bell,
  Leaf,
  Database,
  Camera,
  Activity,
  History,
  Waves,
  MessageCircle
} from 'lucide-react';
import { auth, signInWithGoogle } from './lib/firebase';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { useRealtimeData } from './hooks/useRealtimeData';

// Components
import Hero from './components/home/Hero';
import Dashboard from './components/home/Dashboard';
import GroveDirectory from './components/grove/GroveDirectory';
import GroveDetail from './components/grove/GroveDetail';
import SpeciesScanner from './components/species/SpeciesScanner';
import SpeciesCatalog from './components/species/SpeciesCatalog';
import MythExplorer from './components/myth/MythExplorer';
import ReportForm from './components/report/ReportForm';
import ClimateImpact from './components/impact/ClimateImpact';
import GuardianSystem from './components/community/GuardianSystem';
import OfflineStatus from './components/common/OfflineStatus';

// Advanced Feature Components
import ARExplorer from './components/discovery/ARExplorer';
import HealthAudit from './components/impact/HealthAudit';
import ElderArchive from './components/community/ElderArchive';
import ClimateSimulator from './components/impact/ClimateSimulator';
import GuardianAI from './components/ai/GuardianAI';

type View = 'home' | 'directory' | 'species' | 'myths' | 'reports' | 'impact' | 'guardian' | 'profile' | 'scanner' | 'ar' | 'healthAudit' | 'archive' | 'visualizer' | 'ai';

export default function App() {
  const [view, setView] = useState<View>('home');
  const [selectedGroveId, setSelectedGroveId] = useState<string | null>(null);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [showSplash, setShowSplash] = useState(true);

  const { groves, species, stories, loading: dataLoading, seedInitialData } = useRealtimeData();

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2500);
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthLoading(false);
    });
    return () => {
      clearTimeout(timer);
      unsubscribe();
    };
  }, []);

  if (showSplash) {
    return (
      <div className="fixed inset-0 bg-nature-900 flex flex-col items-center justify-center z-50 text-white overflow-hidden">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          <Trees size={80} className="text-nature-400" />
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute -top-4 -right-4"
          >
             <Bell size={24} className="text-earth-300" />
          </motion.div>
        </motion.div>
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-4xl font-serif mt-6 tracking-wider"
        >
          Devara-Kaadu
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 1 }}
          className="mt-2 text-sm uppercase tracking-[0.3em] font-sans"
        >
          Guardians of the Green Temple
        </motion.p>
      </div>
    );
  }

  const renderView = () => {
    if (selectedGroveId) {
      return <GroveDetail id={selectedGroveId} onBack={() => setSelectedGroveId(null)} />;
    }

    switch (view) {
      case 'home':
        return <Dashboard 
          onNavigate={setView} 
          onSelectGrove={(id) => setSelectedGroveId(id)} 
          groves={groves}
        />;
      case 'directory':
        return <GroveDirectory 
          onSelectGrove={(id) => setSelectedGroveId(id)} 
          groves={groves}
        />;
      case 'species':
        return <SpeciesCatalog species={species} />;
      case 'scanner':
        return <SpeciesScanner />;
      case 'myths':
        return <MythExplorer stories={stories} />;
      case 'reports':
        return <ReportForm />;
      case 'impact':
        return <ClimateImpact />;
      case 'guardian':
        return <GuardianSystem />;
      case 'visualizer':
        return <ClimateSimulator />;
      case 'ai':
        return <GuardianAI />;
      case 'ar':
        return <ARExplorer onClose={() => setView('home')} />;
      case 'healthAudit':
        return <HealthAudit />;
      case 'archive':
        return <ElderArchive />;
      case 'profile':
        return (
          <div className="p-8 max-w-2xl mx-auto">
            <div className="nature-card p-8 flex flex-col items-center">
              {user ? (
                <>
                  <img src={user.photoURL || ''} alt="" className="w-24 h-24 rounded-full mb-4 border-4 border-nature-100" />
                  <h2 className="text-2xl font-serif">{user.displayName}</h2>
                  <p className="text-nature-600 mb-6">{user.email}</p>
                  
                  <div className="w-full space-y-4 mb-8">
                    <button 
                      onClick={() => seedInitialData()} 
                      className="w-full flex items-center justify-center gap-2 py-3 border border-nature-200 rounded-xl text-sm font-bold text-nature-400 hover:bg-nature-50 transition-all"
                    >
                      <Database size={16} />
                      Sync Local Datasets to Cloud
                    </button>
                    <p className="text-[10px] text-center text-nature-300 italic">
                      Use this if the database is empty or needs resetting with ancestral data.
                    </p>
                  </div>

                  <button onClick={() => auth.signOut()} className="organic-pill text-red-600 border-red-200">Sign Out</button>
                </>
              ) : (
                <>
                  <User size={64} className="text-nature-200 mb-4" />
                  <h2 className="text-2xl font-serif mb-4">Welcome, Guardian</h2>
                  <p className="text-center text-nature-600 mb-6">Join our community to help preserve the sacred groves of Karnataka.</p>
                  <button 
                    onClick={signInWithGoogle}
                    className="flex items-center gap-2 bg-nature-900 text-white px-6 py-3 rounded-full hover:bg-nature-800 transition-colors"
                  >
                    <Globe size={18} />
                    Sign in with Google
                  </button>
                </>
              )}
            </div>
          </div>
        );
      default:
        return <Dashboard 
          onNavigate={setView} 
          onSelectGrove={(id) => setSelectedGroveId(id)} 
          groves={groves}
        />;
    }
  };

  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'directory', icon: MapIcon, label: 'Groves' },
    { id: 'species', icon: Leaf, label: 'Library' },
    { id: 'myths', icon: BookOpen, label: 'Legends' },
    { id: 'archive', icon: History, label: 'Voices' },
    { id: 'ai', icon: MessageCircle, label: 'Guard' },
  ];

  return (
    <div className="min-h-screen pb-24 leaf-pattern bg-fixed">
      {/* Offline Status Overlay */}
      <OfflineStatus />
      {/* Header */}
      <header className="sticky top-0 z-40 bg-nature-50/90 backdrop-blur-md border-b border-nature-200 px-10 py-6 flex items-center justify-between">
        <div className="flex flex-col cursor-pointer" onClick={() => { setView('home'); setSelectedGroveId(null); }}>
          <div className="flex items-center gap-2">
            <Trees className="text-nature-400" />
            <h1 className="text-3xl font-serif font-bold tracking-tight text-nature-400">Devara-Kaadu</h1>
          </div>
          <p className="font-sans-alt text-nature-300 mt-1">Guardians of the Green Temple</p>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-2 font-sans-alt text-nature-400">
            <span className="w-2 h-2 rounded-full bg-nature-400"></span>
            Explorer Mode: ON
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setView('impact')} className="p-2 hover:bg-nature-100 rounded-full transition-colors relative group">
              <CloudRain size={18} className="text-nature-300" />
            </button>
            <button onClick={() => setView('guardian')} className="p-2 hover:bg-nature-100 rounded-full transition-colors relative group">
              <ShieldCheck size={18} className="text-nature-300" />
            </button>
            <button 
              onClick={() => setView('profile')} 
              className="w-10 h-10 rounded-full bg-nature-100 border border-nature-200 overflow-hidden flex items-center justify-center transition-transform hover:scale-110"
            >
              {user?.photoURL ? (
                <img src={user.photoURL} alt="profile" className="w-full h-full object-cover" />
              ) : (
                <span className="font-sans font-bold text-xs text-nature-300">
                  {user?.displayName ? user.displayName.substring(0, 2).toUpperCase() : 'GU'}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 pt-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={view + (selectedGroveId || '')}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Mobile Navigation */}
      <nav className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-nature-50/95 backdrop-blur-lg border border-nature-200 shadow-2xl rounded-full px-4 py-2.5 flex items-center gap-2 z-50">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => { setView(item.id as View); setSelectedGroveId(null); }}
            className={`flex items-center gap-2 px-6 py-2 rounded-full transition-all duration-300 ${
              view === item.id 
                ? 'bg-nature-400 text-white shadow-xl shadow-nature-400/20 scale-105' 
                : 'text-nature-300 hover:bg-nature-100 hover:text-nature-400'
            }`}
          >
            <item.icon size={18} />
            {view === item.id && <span className="font-sans-alt">{item.label}</span>}
          </button>
        ))}
      </nav>
    </div>
  );
}
