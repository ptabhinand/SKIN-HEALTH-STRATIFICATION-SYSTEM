
import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAssessment } from '../context/AssessmentContext';
import { Camera, Upload, Image as ImageIcon, X, Loader2 } from 'lucide-react';

const AnalysisPage = () => {
  const navigate = useNavigate();
  const { completeAIAnalysis } = useAssessment();
  const [image, setImage] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!description.trim()) {
      alert("Please provide a brief description.");
      return;
    }
    setIsAnalyzing(true);
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 2500));
    completeAIAnalysis(image || undefined, description);
    setIsAnalyzing(false);
    navigate('/assessment/results');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="max-w-2xl mx-auto"
    >
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">Visual AI Scan</h2>
        <p className="text-slate-500">Provide an image of the affected area and a brief description for our AI model to analyze.</p>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-8">
        {!image ? (
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-slate-200 rounded-3xl p-12 text-center hover:border-blue-400 hover:bg-blue-50 transition-all cursor-pointer group"
          >
            <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-100 group-hover:text-blue-500 transition-colors">
              <Camera className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-700">Click to upload image</h3>
            <p className="text-sm text-slate-400 mt-2">Recommended: Well-lit, high-resolution close-ups.</p>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              accept="image/*" 
              className="hidden" 
            />
          </div>
        ) : (
          <div className="relative rounded-3xl overflow-hidden border border-slate-200 h-64 bg-slate-100">
            <img src={image} alt="Skin sample" className="w-full h-full object-cover" />
            <button 
              onClick={() => setImage(null)}
              className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-md rounded-full text-slate-700 hover:bg-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        <div className="space-y-4">
          <label className="block text-sm font-bold text-slate-700">Tell us what we're looking at</label>
          <textarea
            placeholder="e.g., 'A red rash on my forearm that appeared 2 days ago after gardening...'"
            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl h-32 focus:ring-2 focus:ring-blue-500 outline-none"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="flex space-x-4">
          <button 
            disabled={isAnalyzing}
            onClick={() => navigate(-1)}
            className="px-8 py-4 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition-all disabled:opacity-50"
          >
            Back
          </button>
          <button 
            disabled={isAnalyzing}
            onClick={handleAnalyze}
            className="flex-1 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 mr-3 animate-spin" />
                Processing AI Model...
              </>
            ) : (
              'Run Stratification Analysis'
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default AnalysisPage;
