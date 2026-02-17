
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAssessment } from '../context/AssessmentContext';
import RiskGauge from '../components/RiskGauge';
import { AlertCircle, CheckCircle, Info, ArrowRight, Share2, Printer, MapPin } from 'lucide-react';

const ResultsPage = () => {
  const navigate = useNavigate();
  const { currentAssessment } = useAssessment();

  if (!currentAssessment.aiResult) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold">No results found</h2>
        <button onClick={() => navigate('/')} className="mt-4 text-blue-600 font-semibold underline">Back to home</button>
      </div>
    );
  }

  const { aiResult, finalRiskLevel, finalRiskScore } = currentAssessment;

  const getRiskColor = (level: string) => {
    switch(level) {
      case 'High': return 'text-red-600 bg-red-50 border-red-200';
      case 'Moderate': return 'text-yellow-700 bg-yellow-50 border-yellow-200';
      default: return 'text-green-600 bg-green-50 border-green-200';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto space-y-8"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Analysis Results</h2>
          <p className="text-slate-500">Completed on {new Date().toLocaleDateString()} at {new Date().toLocaleTimeString()}</p>
        </div>
        <div className="flex space-x-2">
          <button className="p-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50"><Share2 className="w-5 h-5" /></button>
          <button className="p-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50"><Printer className="w-5 h-5" /></button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Risk Overview */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-slate-800">Risk Stratification</h3>
              <span className={`px-4 py-1.5 rounded-full text-sm font-bold border ${getRiskColor(finalRiskLevel!)}`}>
                {finalRiskLevel} Risk
              </span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <RiskGauge score={finalRiskScore!} />
              <div className="space-y-4">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <span className="text-xs font-bold text-slate-400 uppercase block mb-1">AI Prediction</span>
                  <span className="text-lg font-bold text-slate-800 block">{aiResult.condition}</span>
                  <span className="text-sm text-slate-500">{aiResult.confidence}% Confidence</span>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <span className="text-xs font-bold text-slate-400 uppercase block mb-1">AI Severity</span>
                  <span className={`text-lg font-bold block ${aiResult.severity === 'High' ? 'text-red-500' : 'text-slate-800'}`}>
                    {aiResult.severity}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold text-slate-800 mb-6">Key Observations</h3>
            <div className="space-y-4">
              {currentAssessment.symptoms?.map((s, i) => (
                <div key={i} className="flex items-center text-slate-600">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                  <span>Identified Symptom: <span className="font-semibold text-slate-800">{s}</span></span>
                </div>
              ))}
              <div className="pt-4 border-t border-slate-100 mt-4">
                <div className="flex items-start space-x-3 text-slate-600">
                  <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-800 block">Contributing Factors</span>
                    <p className="text-sm mt-1">
                      Based on your lifestyle report, your 
                      {currentAssessment.lifestyle?.stressLevel! > 7 ? ' high stress levels' : ''} 
                      {currentAssessment.lifestyle?.sleepHours! < 6 ? ' and lack of sleep' : ''} 
                      may be exacerbating skin reactivity.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Suggested Actions */}
        <div className="space-y-6">
          <div className="bg-blue-600 p-8 rounded-3xl text-white shadow-xl shadow-blue-100">
            <h3 className="text-xl font-bold mb-6">Next Steps</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 shrink-0 mt-1" />
                <span className="text-sm font-medium">Keep area clean and dry. Avoid harsh soaps.</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 shrink-0 mt-1" />
                <span className="text-sm font-medium">Monitor changes daily and update tracker.</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 shrink-0 mt-1" />
                <span className="text-sm font-medium">Improve hydration and sleep patterns.</span>
              </li>
            </ul>
            <button className="w-full mt-8 py-3 bg-white text-blue-600 font-bold rounded-xl flex items-center justify-center hover:bg-blue-50 transition-all">
              Add to Tracking <ArrowRight className="ml-2 w-4 h-4" />
            </button>
          </div>

          {finalRiskLevel === 'High' && (
            <div className="bg-red-50 border border-red-200 p-6 rounded-3xl space-y-4">
              <div className="flex items-center space-x-3 text-red-600">
                <AlertCircle className="w-6 h-6" />
                <h4 className="font-bold">Medical Consultation Recommended</h4>
              </div>
              <p className="text-sm text-red-700 leading-relaxed">
                Due to the severity score and symptoms reported, we strongly recommend consulting a board-certified dermatologist.
              </p>
              <button className="w-full py-3 bg-red-600 text-white font-bold rounded-xl flex items-center justify-center hover:bg-red-700 transition-all shadow-lg shadow-red-100">
                <MapPin className="w-4 h-4 mr-2" /> Find a Specialist
              </button>
            </div>
          )}

          <button 
            onClick={() => navigate('/explain')}
            className="w-full py-4 text-slate-500 text-sm font-semibold hover:text-blue-600 transition-colors"
          >
            How was this calculated? View Explained AI
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ResultsPage;
