import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Camera, 
  Upload, 
  Search, 
  ShieldCheck, 
  Info, 
  Leaf, 
  Activity,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { analyzeSpecies } from '../../lib/gemini';
import { cn } from '../../lib/utils';

interface AnalysisResult {
  speciesName: string;
  scientificName: string;
  medicinalUses: string;
  conservationStatus: string;
  ecologicalImportance: string;
  traditionalSignificance: string;
  confidenceScore: number;
}

export default function SpeciesScanner() {
  const [image, setImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImage(e.target?.result as string);
        setResult(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop, 
    accept: { 'image/*': [] },
    multiple: false 
  });

  const handleAnalyze = async () => {
    if (!image) return;
    
    setAnalyzing(true);
    setResult(null);
    setError(null);

    try {
      const base64 = image.split(',')[1];
      const data = await analyzeSpecies(base64);
      setResult(data);
    } catch (err) {
      setError("Failed to analyze image. Please try again with a clearer photo of the species.");
      console.error(err);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="text-center space-y-4 mb-12">
        <div className="w-16 h-16 bg-nature-100 text-nature-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <Camera size={32} />
        </div>
        <h2 className="text-4xl font-serif">Species Identifier</h2>
        <p className="text-nature-600 max-w-lg mx-auto">
          Upload or capture an image of a plant, tree, or animal found in a sacred grove 
          to identify it and learn its significance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div className="space-y-6">
          <div 
            {...getRootProps()} 
            className={cn(
              "nature-card h-80 flex flex-col items-center justify-center cursor-pointer transition-all border-2 border-dashed",
              isDragActive ? "border-nature-500 bg-nature-50" : "border-nature-200 hover:border-nature-400",
              image ? "p-0 border-solid" : "p-8"
            )}
          >
            <input {...getInputProps()} />
            {image ? (
              <img src={image} alt="Upload" className="w-full h-full object-cover" />
            ) : (
              <>
                <Upload size={40} className="text-nature-300 mb-4" />
                <p className="text-sm font-medium text-nature-600">Click to upload or drag & drop</p>
                <p className="text-xs text-nature-400 mt-2">PNG, JPG up to 10MB</p>
              </>
            )}
          </div>

          <div className="flex gap-4">
            <button 
              onClick={() => setImage(null)}
              className="flex-1 py-3 px-6 rounded-full border border-nature-200 text-nature-600 hover:bg-nature-50 transition-colors disabled:opacity-50"
              disabled={!image || analyzing}
            >
              Clear
            </button>
            <button 
              onClick={handleAnalyze}
              disabled={!image || analyzing}
              className="flex-2 py-3 px-8 rounded-full bg-nature-900 text-white font-bold hover:bg-nature-800 transition-all flex items-center justify-center gap-2 disabled:bg-nature-200 shadow-xl shadow-nature-900/10"
            >
              {analyzing ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  >
                    <Activity size={18} />
                  </motion.div>
                  Analyzing...
                </>
              ) : (
                <>
                  <Search size={18} />
                  Identify Species
                </>
              )}
            </button>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-50 border border-red-100 p-4 rounded-2xl flex gap-3 text-red-600 text-sm"
            >
              <AlertCircle size={18} className="shrink-0" />
              {error}
            </motion.div>
          )}
        </div>

        <div className="space-y-6">
          <AnimatePresence mode="wait">
            {analyzing ? (
              <motion.div
                key="analyzing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="nature-card p-12 text-center space-y-6 bg-nature-50/50"
              >
                <div className="relative w-24 h-24 mx-auto">
                  <motion.div
                    animate={{ 
                      scale: [1, 1.2, 1],
                      rotate: [0, 90, 180, 270, 360],
                      borderRadius: ["20%", "50%", "20%"]
                    }}
                    transition={{ repeat: Infinity, duration: 3 }}
                    className="absolute inset-0 bg-nature-200 opacity-30"
                  />
                  <div className="absolute inset-0 flex items-center justify-center text-nature-600">
                    <Leaf size={40} />
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-serif">Simulating AI Analysis</h3>
                  <div className="flex justify-center gap-1">
                    {[0, 1, 2].map(i => (
                      <motion.div
                        key={i}
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                        className="w-1.5 h-1.5 bg-nature-400 rounded-full"
                      />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-nature-500 uppercase tracking-widest font-bold">
                  Consulting Botanical Libraries...
                </p>
              </motion.div>
            ) : result ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="nature-card overflow-hidden"
              >
                 <div className="bg-nature-900 p-6 text-white ">
                   <div className="flex items-center justify-between mb-4">
                     <span className="text-[10px] uppercase tracking-widest bg-nature-400/20 px-2 py-1 rounded-full">Analysis Complete</span>
                     <div className="flex items-center gap-2">
                        <span className="text-xs font-bold">{result.confidenceScore}% Confidence</span>
                        <div className="w-12 h-1.5 bg-nature-800 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${result.confidenceScore}%` }}
                            className="h-full bg-nature-400"
                          />
                        </div>
                     </div>
                   </div>
                   <h3 className="text-4xl font-serif">{result.speciesName}</h3>
                   <p className="text-nature-300 italic font-serif">({result.scientificName})</p>
                 </div>

                 <div className="p-8 space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-nature-50 p-4 rounded-2xl">
                        <div className="text-[10px] uppercase tracking-wider text-nature-500 mb-1 font-bold">Conservation</div>
                        <div className="text-sm font-bold text-nature-900">{result.conservationStatus}</div>
                      </div>
                      <div className="bg-earth-50 p-4 rounded-2xl">
                         <div className="text-[10px] uppercase tracking-wider text-earth-500 mb-1 font-bold">Significance</div>
                         <div className="text-sm font-bold text-earth-900">Traditional Site</div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-nature-100 text-nature-600 rounded-xl">
                          <Leaf size={16} />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold">Medicinal Uses</h4>
                          <p className="text-sm text-nature-600 leading-relaxed mt-1">{result.medicinalUses}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-nature-100 text-nature-600 rounded-xl">
                          <Activity size={16} />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold">Ecological Importance</h4>
                          <p className="text-sm text-nature-600 leading-relaxed mt-1">{result.ecologicalImportance}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-earth-100 text-earth-600 rounded-xl">
                          <ShieldCheck size={16} />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold">Sacred Context</h4>
                          <p className="text-sm text-nature-600 leading-relaxed mt-1">{result.traditionalSignificance}</p>
                        </div>
                      </div>
                    </div>

                    <button 
                      className="w-full py-4 bg-nature-50 border border-nature-200 rounded-full text-nature-700 font-bold hover:bg-white transition-all flex items-center justify-center gap-2"
                    >
                      <CheckCircle2 size={18} />
                      Save to My Journal
                    </button>
                 </div>
              </motion.div>
            ) : (
              <div className="nature-card p-12 text-center space-y-4 bg-white/50 border-dashed">
                <div className="w-16 h-16 rounded-full bg-nature-100 flex items-center justify-center mx-auto text-nature-300">
                  <Info size={32} />
                </div>
                <h3 className="text-xl font-serif text-nature-400">Analysis Results</h3>
                <p className="text-sm text-nature-500">
                  Upload an image of a leaf, bark, or seed to see its scientific and traditional identity here.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
