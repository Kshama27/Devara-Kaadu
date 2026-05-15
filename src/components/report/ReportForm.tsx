import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  AlertTriangle, 
  MapPin, 
  Camera, 
  Send, 
  CheckCircle2, 
  FileText,
  ShieldCheck,
  Clock,
  ExternalLink
} from 'lucide-react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, auth, OperationType, handleFirestoreError } from '../../lib/firebase';
import { useDropzone } from 'react-dropzone';
import { cn } from '../../lib/utils';

type ReportType = 'Tree Cutting' | 'Waste Dumping' | 'Encroachment' | 'Water Pollution' | 'Forest Fire';

export default function ReportForm() {
  const [type, setType] = useState<ReportType>('Tree Cutting');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);

  const onDrop = (acceptedFiles: File[]) => {
    const reader = new FileReader();
    reader.onload = (e) => setImage(e.target?.result as string);
    reader.readAsDataURL(acceptedFiles[0]);
  };

  const { getRootProps, getInputProps } = useDropzone({ onDrop, accept: {'image/*': []}, multiple: false });

  const captureLocation = () => {
    // Simulated GPS capture
    navigator.geolocation.getCurrentPosition((pos) => {
      setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
    }, () => {
      // Fallback or error
      setLocation({ lat: 12.3, lng: 75.8 }); 
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser) return alert("Please sign in to report.");
    
    setSubmitting(true);
    const reportData = {
      userId: auth.currentUser.uid,
      type,
      description,
      imageUrl: image || '',
      location: location || { lat: 0, lng: 0 },
      status: 'pending',
      createdAt: serverTimestamp()
    };

    try {
      await addDoc(collection(db, 'reports'), reportData);
      setSubmitted(true);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'reports');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto text-center py-24 space-y-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 bg-nature-100 text-nature-600 rounded-full flex items-center justify-center mx-auto"
        >
          <CheckCircle2 size={48} />
        </motion.div>
        <h2 className="text-4xl font-serif">Report Submitted</h2>
        <p className="text-nature-600">
          Thank you for your vigilance. Our conservation experts and local authorities 
          will verify your report and take necessary action.
        </p>
        <div className="flex justify-center gap-4 pt-8">
           <button 
             onClick={() => setSubmitted(false)}
             className="organic-pill border-nature-600 text-nature-600"
           >
             Submit Another
           </button>
           <button className="organic-pill bg-nature-900 text-white border-none">
             Track Reports
           </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-12">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center">
          <AlertTriangle size={24} />
        </div>
        <div>
          <h2 className="text-4xl font-serif">Conservation Alert</h2>
          <p className="text-nature-600">Report threats to sacred groves to alert community guardians.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Form */}
        <div className="nature-card p-10 space-y-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-nature-500">Threat Type</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {['Tree Cutting', 'Waste Dumping', 'Encroachment', 'Water Pollution', 'Forest Fire'].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setType(t as ReportType)}
                    className={cn(
                      "text-left p-3 rounded-2xl border text-sm font-medium transition-all",
                      type === t ? "bg-nature-900 text-white border-nature-900" : "bg-white border-nature-100 hover:border-nature-300"
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-nature-500">Description</label>
              <textarea 
                required
                placeholder="Details about the threat, exact location within the grove, and people involved if any..."
                className="w-full bg-nature-50 border border-nature-100 rounded-2xl p-4 min-h-[120px] focus:outline-none focus:ring-2 focus:ring-nature-400 font-serif text-lg"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-nature-500">Evidence Image</label>
                <div 
                  {...getRootProps()}
                  className="nature-card border-dashed border-2 border-nature-100 h-32 flex flex-col items-center justify-center cursor-pointer hover:bg-nature-50 transition-colors overflow-hidden"
                >
                  <input {...getInputProps()} />
                  {image ? (
                    <img src={image} className="w-full h-full object-cover" alt="" />
                  ) : (
                    <>
                      <Camera size={24} className="text-nature-200 mb-2" />
                      <span className="text-[10px] text-nature-400 font-bold uppercase">Upload Photo</span>
                    </>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-nature-500">Location</label>
                <button
                  type="button"
                  onClick={captureLocation}
                  className={cn(
                    "w-full h-32 border-2 border-dashed rounded-3xl flex flex-col items-center justify-center gap-2 transition-all",
                    location ? "bg-nature-100 border-nature-300 text-nature-700" : "border-nature-100 text-nature-400 hover:border-nature-300"
                  )}
                >
                  <MapPin size={24} />
                  <span className="text-[10px] font-bold uppercase">
                    {location ? `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}` : 'Capture GPS'}
                  </span>
                  {location && <span className="text-[8px] bg-white px-2 py-0.5 rounded-full">Locked</span>}
                </button>
              </div>
            </div>

            <button
              disabled={submitting}
              className="w-full py-4 bg-nature-900 text-white rounded-full font-bold text-lg hover:bg-nature-800 transition-all flex items-center justify-center gap-2 shadow-2xl shadow-nature-900/20 disabled:opacity-50"
            >
              {submitting ? 'Submitting...' : (
                <>
                  <Send size={20} />
                  Submit Report
                </>
              )}
            </button>
          </form>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-8">
          <div className="nature-card p-8 bg-nature-50 border-nature-100">
            <h3 className="font-serif text-2xl mb-4">Why Reporting Matters</h3>
            <div className="space-y-4">
              {[
                { icon: ShieldCheck, text: "Verification of illegal activities within minutes." },
                { icon: Clock, text: "Real-time alerts sent to local forest officers." },
                { icon: FileText, text: "Permanent digital evidence for legal action." },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                   <div className="bg-white p-2 rounded-xl text-nature-600 h-fit">
                     <item.icon size={20} />
                   </div>
                   <p className="text-sm text-nature-700 leading-snug">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
             <h3 className="font-serif text-2xl px-2">Recent Reports</h3>
             <div className="space-y-3">
               {[
                 { type: 'Waste Dumping', location: 'Udupi Bana', status: 'In Review', color: 'bg-yellow-100 text-yellow-700' },
                 { type: 'Tree Cutting', location: 'Irupu Grove', status: 'Resolved', color: 'bg-green-100 text-green-700' },
               ].map((item, i) => (
                 <div key={i} className="nature-card p-4 flex items-center justify-between border-nature-50">
                    <div className="flex gap-4 items-center">
                       <div className="w-10 h-10 bg-nature-100 rounded-full flex items-center justify-center text-nature-600">
                         <MapPin size={16} />
                       </div>
                       <div>
                         <h4 className="text-sm font-bold">{item.type}</h4>
                         <p className="text-[10px] text-nature-500">{item.location}</p>
                       </div>
                    </div>
                    <div className={cn("text-[10px] font-bold px-2 py-1 rounded-full uppercase", item.color)}>
                      {item.status}
                    </div>
                 </div>
               ))}
               <button className="w-full py-3 flex items-center justify-center gap-2 text-nature-600 text-xs font-bold uppercase tracking-widest hover:bg-nature-50 rounded-2xl transition-all">
                  View Full History
                  <ExternalLink size={14} />
               </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
