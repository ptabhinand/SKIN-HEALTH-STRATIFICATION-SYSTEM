
import React from 'react';
import { motion } from 'framer-motion';
import { useAssessment } from '../context/AssessmentContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Calendar, Trash2, ChevronRight } from 'lucide-react';

const TrackingPage = () => {
  const { history } = useAssessment();

  const chartData = history.slice().reverse().map(a => ({
    date: new Date(a.timestamp).toLocaleDateString(),
    score: a.finalRiskScore
  }));

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Health Timeline</h2>
          <p className="text-slate-500">Track your skin's health progress over time.</p>
        </div>
        <div className="text-right">
          <span className="text-sm font-bold text-slate-400 uppercase block mb-1">Total Logs</span>
          <span className="text-2xl font-bold text-blue-600">{history.length}</span>
        </div>
      </div>

      {history.length > 0 ? (
        <>
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm h-80">
            <h3 className="text-lg font-bold text-slate-800 mb-6">Risk Index Trend</h3>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis hide domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  labelStyle={{ fontWeight: 'bold', marginBottom: '4px' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#2563eb" 
                  strokeWidth={4} 
                  dot={{ fill: '#2563eb', strokeWidth: 2, r: 4, stroke: '#fff' }}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-800">Historical Assessments</h3>
            {history.map((a) => (
              <motion.div 
                key={a.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between group hover:border-blue-200 transition-all"
              >
                <div className="flex items-center space-x-6">
                  <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-sm text-slate-400 font-medium">{new Date(a.timestamp).toLocaleDateString()}</span>
                    <h4 className="font-bold text-slate-800">{a.aiResult.condition}</h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`text-[10px] uppercase font-black px-2 py-0.5 rounded ${
                        a.finalRiskLevel === 'High' ? 'bg-red-100 text-red-600' : 
                        a.finalRiskLevel === 'Moderate' ? 'bg-yellow-100 text-yellow-700' : 
                        'bg-green-100 text-green-600'
                      }`}>
                        {a.finalRiskLevel} Risk
                      </span>
                      <span className="text-xs text-slate-400">• Score: {a.finalRiskScore}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                   <button className="p-2 text-slate-300 hover:text-red-500 transition-colors">
                    <Trash2 className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-slate-300 hover:text-blue-600 transition-colors">
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </>
      ) : (
        <div className="text-center py-24 bg-white rounded-3xl border-2 border-dashed border-slate-200">
          <Calendar className="w-16 h-16 text-slate-200 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-400">No history yet</h3>
          <p className="text-slate-400 mt-2">Start your first assessment to begin tracking.</p>
        </div>
      )}
    </div>
  );
};

export default TrackingPage;
