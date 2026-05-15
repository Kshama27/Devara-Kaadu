import { useState, useRef, useEffect } from 'react';
import Webcam from 'react-webcam';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Camera, 
  Info, 
  X, 
  ShieldCheck, 
  Leaf, 
  Volume2,
  Maximize2,
  Focus,
  Zap,
  Moon,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface ScanResult {
  name: string;
  scientificName: string;
  myth: string;
  uses: string;
  status: string;
  age: string;
  confidence: number;
}

export default function ARExplorer({ onClose }: { onClose: () => void }) {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [isNightMode, setIsNightMode] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const webcamRef = useRef<Webcam>(null);

  const analyzeImage = async () => {
    if (!webcamRef.current) return;
    
    setIsScanning(true);
    setError(null);
    setScanResult(null);

    try {
      const imageSrc = webcamRef.current.getScreenshot();
      if (!imageSrc) throw new Error("Could not capture image from lens.");

      const base64Data = imageSrc.split(',')[1];
      
      const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const prompt = `Analyze this image from a sacred grove (Devara-Kaadu) in India. 
      Identify the plant or environmental feature. 
      Return ONLY a JSON object with these fields:
      name (Common name), 
      scientificName, 
      myth (A short, poetic local myth or belief about it), 
      uses (Ecological or medicinal value), 
      status (e.g. Ancient, Regenerating, Rare), 
      age (Estimated if a tree, else description of growth),
      confidence (A whole number from 0-100 reflecting your assessment of the image quality and identification certainty).
      If you can't see a plant, describe the environment and provide a low confidence score.`;

      const result = await genAI.models.generateContent({
        model: "gemini-1.5-flash",
        contents: [
          {
            parts: [
              { text: prompt },
              { inlineData: { data: base64Data, mimeType: "image/jpeg" } }
            ]
          }
        ],
        config: {
          responseMimeType: "application/json"
        }
      });

      const text = result.text;
      const data = JSON.parse(text);
      setScanResult(data);
    } catch (err) {
      console.error("Lens Analysis Error:", err);
      setError("The lens is clouded. Ensure clear visibility of the plant.");
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className={`fixed inset-0 z-50 flex flex-col bg-black transition-colors duration-1000 ${isNightMode ? 'bg-[#0a0f14]' : ''}`}>
      {/* HUD Header */}
      <div className="absolute top-0 inset-x-0 z-10 p-6 flex justify-between items-start">
        <div className="flex gap-4">
          <button 
            onClick={onClose} 
            className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all"
          >
            <X size={24} />
          </button>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl px-4 py-2 border border-white/20">
            <span className="text-[10px] uppercase tracking-widest text-white/60 font-bold block">AI Vision Mode</span>
            <span className="text-white text-sm font-sans-alt">Bio-Identifier Active</span>
          </div>
        </div>
        
        <div className="flex flex-col gap-2">
          <button 
            onClick={() => setIsNightMode(!isNightMode)}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${isNightMode ? 'bg-indigo-500 text-white shadow-lg' : 'bg-white/10 text-white'}`}
          >
            <Moon size={20} />
          </button>
        </div>
      </div>

      {/* AR Viewport */}
      <div className="relative flex-1 flex items-center justify-center overflow-hidden">
        <Webcam
          ref={webcamRef}
          audio={false}
          screenshotFormat="image/jpeg"
          className="w-full h-full object-cover"
          videoConstraints={{ facingMode: 'environment' }}
        />

        {/* HUD Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-24 left-6 text-[10px] text-white/40 font-mono space-y-1">
             <p>LAT: 12.8712 N</p>
             <p>LNG: 75.1235 E</p>
             <p>SIGNAL: STABLE</p>
          </div>
        </div>

        {/* Scan Reticle */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-64 h-64 border-2 border-dashed border-white/30 rounded-3xl relative">
            <motion.div 
              animate={isScanning ? { y: [0, 240, 0], opacity: [0.3, 0.8, 0.3] } : { opacity: 0 }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-nature-400 to-transparent shadow-[0_0_15px_rgba(74,93,35,0.8)]"
            />
            <div className={`absolute inset-0 border-2 border-nature-400 rounded-3xl transition-all duration-500 ${isScanning ? 'scale-110 opacity-100' : 'scale-100 opacity-50'}`} />
            <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-white" />
            <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-white" />
            <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-white" />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-white" />
          </div>
        </div>

        {/* Results / Error Overlays */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              className="absolute top-32 px-6"
            >
              <div className="bg-red-500/90 backdrop-blur-md text-white px-6 py-3 rounded-full flex items-center gap-3 border border-red-400 shadow-xl">
                 <AlertCircle size={18} />
                 <span className="text-xs font-bold uppercase tracking-wider">{error}</span>
              </div>
            </motion.div>
          )}

          {scanResult && !isScanning && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              className="absolute bottom-12 w-full max-w-sm px-6"
            >
              <div className="bg-white/95 backdrop-blur-xl rounded-[2.5rem] p-8 shadow-2xl border border-white relative overflow-hidden group">
                {/* Confidence Meter */}
                <div className="absolute top-6 right-6 flex flex-col items-center">
                  <div className="relative w-12 h-12">
                    <svg className="w-full h-full" viewBox="0 0 36 36">
                      <path
                        className="stroke-nature-100"
                        strokeWidth="3"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <motion.path
                        className={`${scanResult.confidence >= 70 ? 'stroke-nature-500' : 'stroke-orange-500'}`}
                        strokeWidth="3"
                        strokeDasharray={`${scanResult.confidence}, 100`}
                        strokeLinecap="round"
                        fill="none"
                        initial={{ strokeDasharray: "0, 100" }}
                        animate={{ strokeDasharray: `${scanResult.confidence}, 100` }}
                        transition={{ duration: 1, delay: 0.5 }}
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center font-mono text-[10px] font-bold">
                      {scanResult.confidence}%
                    </div>
                  </div>
                  <span className="text-[8px] uppercase tracking-tighter font-bold mt-1 text-nature-400">Confidence</span>
                </div>

                <div className="space-y-4">
                  {scanResult.confidence < 70 && (
                    <div className="bg-orange-50 border border-orange-100 p-3 rounded-2xl flex items-start gap-3 mt-4">
                      <AlertCircle size={14} className="text-orange-500 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[10px] font-bold text-orange-800 uppercase tracking-wide">Analysis Threshold Low</p>
                        <p className="text-[10px] text-orange-600 leading-tight mt-0.5">Try moving closer or capturing the foliage under direct light for a sharper scan.</p>
                      </div>
                    </div>
                  )}

                  <div>
                    <h3 className="text-3xl font-serif text-nature-900 leading-tight flex items-center gap-2">
                       {scanResult.name} 
                       {scanResult.confidence >= 90 && <ShieldCheck size={18} className="text-blue-500" />}
                    </h3>
                    <p className="text-sm italic font-serif text-nature-400">{scanResult.scientificName}</p>
                  </div>

                  <div className="flex gap-2">
                    <span className="organic-pill bg-nature-100 text-nature-600 text-[10px]">{scanResult.status}</span>
                    <span className="organic-pill bg-earth-100 text-earth-600 text-[10px]">{scanResult.age}</span>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="flex gap-3">
                      <Zap size={16} className="text-nature-400 shrink-0 mt-1" />
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-nature-800 underline decoration-nature-200 underline-offset-4">Significance</span>
                        <p className="text-xs text-nature-600 leading-relaxed mt-1">{scanResult.uses}</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Volume2 size={16} className="text-earth-400 shrink-0 mt-1" />
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-earth-800 underline decoration-earth-200 underline-offset-4">Ancestral Voice</span>
                        <p className="text-xs text-nature-600 leading-relaxed italic mt-1 font-serif">"{scanResult.myth}"</p>
                      </div>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => setScanResult(null)}
                  className="mt-6 w-full py-4 bg-nature-900 text-white rounded-full font-bold text-xs uppercase tracking-widest hover:bg-black transition-colors"
                >
                  Analyze Again
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Control Bar */}
      <div className="bg-black/90 backdrop-blur-xl p-8 flex items-center justify-around border-t border-white/10">
        <button className="flex flex-col items-center gap-1 text-white/40 hover:text-white transition-colors">
          <Maximize2 size={24} />
          <span className="text-[8px] uppercase font-bold tracking-tighter">Toggle Grid</span>
        </button>
        
        <button 
          onClick={analyzeImage}
          disabled={isScanning}
          className={`w-24 h-24 rounded-full border-4 flex items-center justify-center transition-all ${isScanning ? 'border-nature-400 bg-nature-400/20' : 'border-white bg-white/5 active:scale-90'}`}
        >
          <div className={`w-18 h-18 rounded-full transition-all flex items-center justify-center ${isScanning ? 'scale-0' : 'bg-white scale-100'}`}>
             <div className="w-16 h-16 rounded-full border-2 border-black/5" />
          </div>
          {isScanning && <Focus className="text-nature-400 animate-spin" size={32} />}
        </button>

        <button className="flex flex-col items-center gap-1 text-white/40 hover:text-white transition-colors">
          <Info size={24} />
          <span className="text-[8px] uppercase font-bold tracking-tighter">Analysis Log</span>
        </button>
      </div>
    </div>
  );
}
