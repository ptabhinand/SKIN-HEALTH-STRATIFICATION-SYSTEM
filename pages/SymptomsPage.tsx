
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAssessment } from '../context/AssessmentContext';
import { SYMPTOMS_LIST } from '../constants';
import { Check } from 'lucide-react';

const SymptomsPage = () => {
  const navigate = useNavigate();
  const { updateSymptoms } = useAssessment();
  const [selected, setSelected] = useState<string[]>([]);
  const [custom, setCustom] = useState('');

  const toggleSymptom = (s: string) => {
    setSelected(prev => 
      prev.includes(s) ? prev.filter(i => i !== s) : [...prev, s]
    );
  };

  const handleNext = () => {
    updateSymptoms(selected, custom);
    navigate('/assessment/analysis');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="max-w-2xl mx-auto"
    >
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">What are you feeling?</h2>
        <p className="text-slate-500">Select any symptoms you've noticed recently. Be as specific as possible.</p>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SYMPTOMS_LIST.map((symptom) => {
            const isSelected = selected.includes(symptom);
            return (
              <button
                key={symptom}
                onClick={() => toggleSymptom(symptom)}
                className={`flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${
                  isSelected 
                    ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-sm' 
                    : 'border-slate-100 bg-slate-50 text-slate-600 hover:border-slate-200'
                }`}
              >
                <span className="font-semibold">{symptom}</span>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                  isSelected ? 'bg-blue-600 text-white' : 'bg-slate-200'
                }`}>
                  {isSelected && <Check className="w-4 h-4" />}
                </div>
              </button>
            );
          })}
        </div>

        <div className="space-y-4">
          <label className="block text-sm font-bold text-slate-700">Other symptoms or notes</label>
          <textarea
            placeholder="Describe anything else you're experiencing..."
            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl h-32 focus:ring-2 focus:ring-blue-500 outline-none"
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
          />
        </div>

        <div className="flex space-x-4">
          <button 
            onClick={() => navigate(-1)}
            className="px-8 py-4 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition-all"
          >
            Back
          </button>
          <button 
            onClick={handleNext}
            className="flex-1 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all"
          >
            Next: Image Analysis
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default SymptomsPage;
