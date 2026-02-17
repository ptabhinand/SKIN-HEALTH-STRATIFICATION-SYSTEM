
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface RiskGaugeProps {
  score: number;
}

const RiskGauge: React.FC<RiskGaugeProps> = ({ score }) => {
  // Normalize score to 0-100
  const normalizedScore = Math.min(Math.max(score, 0), 100);
  
  const data = [
    { value: normalizedScore },
    { value: 100 - normalizedScore },
  ];

  const getColor = (val: number) => {
    if (val < 35) return '#22c55e'; // Green
    if (val < 75) return '#eab308'; // Yellow
    return '#ef4444'; // Red
  };

  return (
    <div className="w-full h-48 relative flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="100%"
            startAngle={180}
            endAngle={0}
            innerRadius={60}
            outerRadius={90}
            paddingAngle={0}
            dataKey="value"
            stroke="none"
          >
            <Cell fill={getColor(normalizedScore)} />
            <Cell fill="#e2e8f0" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute bottom-0 text-center">
        <span className="text-4xl font-bold block text-slate-800">{normalizedScore}</span>
        <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">Risk Index</span>
      </div>
    </div>
  );
};

export default RiskGauge;
