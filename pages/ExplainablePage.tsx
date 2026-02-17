
import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, BrainCircuit, Activity, HeartPulse, Scale, AlertTriangle } from 'lucide-react';

const LogicItem = ({ title, weight, description, icon: Icon }: any) => (
  <div className="flex items-start space-x-4 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
      <Icon className="w-6 h-6" />
    </div>
    <div>
      <div className="flex justify-between items-center mb-1">
        <h4 className="font-bold text-slate-800">{title}</h4>
        <span className="text-xs font-black bg-blue-100 text-blue-600 px-2 py-0.5 rounded uppercase">Weight: {weight}%</span>
      </div>
      <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
    </div>
  </div>
);

const ExplainablePage = () => {
  return (
    <div className="max-w-3xl mx-auto space-y-12 pb-16">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Explainable AI Framework</h2>
        <p className="text-slate-500 max-w-xl mx-auto">
          SkinHealth AI uses a multi-modal scoring engine. Here is a transparent breakdown of how your risk levels are calculated.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <LogicItem 
          title="Lifestyle Factors"
          weight="30"
          icon={Activity}
          description="Sleep, stress, and hydration impact skin barrier function. Chronic stress increases cortisol, potentially triggering inflammation or worsening existing conditions."
        />
        <LogicItem 
          title="Symptom Clusters"
          weight="30"
          icon={HeartPulse}
          description="We analyze the presence of specific markers (Itching, Redness, etc.). Certain combinations of symptoms correlate higher with specific stratification tiers."
        />
        <LogicItem 
          title="Vision AI Severity"
          weight="40"
          icon={BrainCircuit}
          description="Our deep learning models analyze lesion morphology, color distribution, and texture to identify potential risk patterns in the uploaded skin images."
        />
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-3xl p-8 space-y-4">
        <div className="flex items-center space-x-3 text-amber-700">
          <ShieldCheck className="w-6 h-6" />
          <h3 className="text-xl font-bold">Ethical & Medical Compliance</h3>
        </div>
        <p className="text-amber-800 leading-relaxed">
          This system is an <strong>educational stratification tool</strong> and is NOT a medical device. 
          The results provided should be used as a supplementary reference to professional clinical examination.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          <div className="flex items-start space-x-2 text-sm text-amber-900">
            <Scale className="w-5 h-5 shrink-0" />
            <span>Regularly audited for bias in skin tone detection.</span>
          </div>
          <div className="flex items-start space-x-2 text-sm text-amber-900">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <span>Never replaces a biopsy or clinical diagnosis.</span>
          </div>
        </div>
      </div>

      <div className="text-center pt-8 border-t border-slate-200">
        <p className="text-slate-400 text-xs">
          Engine Version: 2.4.0 (Stable) | Model: Dermatol-Vision-L3
        </p>
      </div>
    </div>
  );
};

export default ExplainablePage;
