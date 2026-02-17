
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAssessment } from '../context/AssessmentContext';
import { DIET_OPTIONS, EXERCISE_OPTIONS } from '../constants';
import { Moon, Zap, Droplets, Utensils, Activity, Cigarette as Smoke, GlassWater } from 'lucide-react';

const LifestyleForm = () => {
  const navigate = useNavigate();
  const { updateLifestyle } = useAssessment();
  const [formData, setFormData] = useState({
    sleepHours: 7,
    stressLevel: 5,
    waterIntake: 2.0,
    diet: DIET_OPTIONS[1],
    exercise: EXERCISE_OPTIONS[1],
    smoking: false,
    alcohol: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateLifestyle(formData as any);
    navigate('/assessment/symptoms');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="max-w-2xl mx-auto"
    >
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">Lifestyle Assessment</h2>
        <p className="text-slate-500">Your daily habits play a huge role in skin health. Tell us a bit about yourself.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-8">
        <div className="space-y-6">
          {/* Sleep */}
          <div>
            <label className="flex items-center text-sm font-bold text-slate-700 mb-4">
              <Moon className="w-4 h-4 mr-2 text-blue-500" />
              Average Sleep: <span className="text-blue-600 ml-2 font-bold">{formData.sleepHours} Hours</span>
            </label>
            <input 
              type="range" min="0" max="12" step="0.5"
              value={formData.sleepHours}
              onChange={(e) => setFormData({...formData, sleepHours: parseFloat(e.target.value)})}
              className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          {/* Stress */}
          <div>
            <label className="flex items-center text-sm font-bold text-slate-700 mb-4">
              <Zap className="w-4 h-4 mr-2 text-yellow-500" />
              Stress Level: <span className="text-blue-600 ml-2 font-bold">{formData.stressLevel} / 10</span>
            </label>
            <input 
              type="range" min="1" max="10"
              value={formData.stressLevel}
              onChange={(e) => setFormData({...formData, stressLevel: parseInt(e.target.value)})}
              className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          {/* Water & Diet */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                Water Intake (Liters)
              </label>
              <div className="relative">
                <input 
                  type="number" step="0.1"
                  value={formData.waterIntake}
                  onChange={(e) => setFormData({...formData, waterIntake: parseFloat(e.target.value)})}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 text-slate-900 font-semibold outline-none transition-all"
                />
                <Droplets className="w-4 h-4 absolute left-3 top-4 text-blue-500" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Diet Type</label>
              <div className="relative">
                <select 
                  value={formData.diet}
                  onChange={(e) => setFormData({...formData, diet: e.target.value})}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 text-slate-900 font-semibold outline-none appearance-none transition-all"
                >
                  {DIET_OPTIONS.map(opt => <option key={opt} className="text-slate-900">{opt}</option>)}
                </select>
                <Utensils className="w-4 h-4 absolute left-3 top-4 text-emerald-500" />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Exercise Frequency</label>
            <div className="relative">
              <select 
                value={formData.exercise}
                onChange={(e) => setFormData({...formData, exercise: e.target.value})}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 text-slate-900 font-semibold outline-none appearance-none transition-all"
              >
                {EXERCISE_OPTIONS.map(opt => <option key={opt} className="text-slate-900">{opt}</option>)}
              </select>
              <Activity className="w-4 h-4 absolute left-3 top-4 text-orange-500" />
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-100">
            <label className="flex items-center cursor-pointer group">
              <input 
                type="checkbox"
                checked={formData.smoking}
                onChange={(e) => setFormData({...formData, smoking: e.target.checked})}
                className="hidden"
              />
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center border-2 transition-all ${formData.smoking ? 'bg-red-50 border-red-500 text-red-600' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                <Smoke className="w-6 h-6" />
              </div>
              <span className={`ml-3 text-sm font-semibold ${formData.smoking ? 'text-red-700' : 'text-slate-700'}`}>Smoking</span>
            </label>

            <label className="flex items-center cursor-pointer group">
              <input 
                type="checkbox"
                checked={formData.alcohol}
                onChange={(e) => setFormData({...formData, alcohol: e.target.checked})}
                className="hidden"
              />
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center border-2 transition-all ${formData.alcohol ? 'bg-amber-50 border-amber-500 text-amber-600' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                <GlassWater className="w-6 h-6" />
              </div>
              <span className={`ml-3 text-sm font-semibold ${formData.alcohol ? 'text-amber-700' : 'text-slate-700'}`}>Alcohol</span>
            </label>
          </div>
        </div>

        <button 
          type="submit"
          className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
        >
          Next Step: Symptoms
        </button>
      </form>
    </motion.div>
  );
};

export default LifestyleForm;
