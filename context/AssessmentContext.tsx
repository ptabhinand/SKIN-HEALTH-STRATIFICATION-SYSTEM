
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Assessment, AssessmentContextType, LifestyleData, RiskLevel } from '../types';
import { calculateLifestyleScore, calculateSymptomScore, getSeverityMultiplier, determineFinalRisk } from '../utils/riskCalculator';
import { MOCK_DISEASES } from '../constants';

const AssessmentContext = createContext<AssessmentContextType | undefined>(undefined);

export const AssessmentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentAssessment, setCurrentAssessment] = useState<Partial<Assessment>>({});
  const [history, setHistory] = useState<Assessment[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('skin_assessments');
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  const updateLifestyle = (lifestyle: LifestyleData) => {
    setCurrentAssessment(prev => ({ ...prev, lifestyle }));
  };

  const updateSymptoms = (symptoms: string[], custom: string) => {
    setCurrentAssessment(prev => ({ ...prev, symptoms, customSymptom: custom }));
  };

  const completeAIAnalysis = (imageUrl: string | undefined, description: string) => {
    // Generate AI Prediction
    const randomDisease = MOCK_DISEASES[Math.floor(Math.random() * MOCK_DISEASES.length)];
    const confidence = Math.floor(Math.random() * 35) + 60; // 60-95%
    const severities: RiskLevel[] = ['Low', 'Moderate', 'High'];
    const randomSeverity = severities[Math.floor(Math.random() * severities.length)];

    const lifestyleScore = calculateLifestyleScore(currentAssessment.lifestyle!);
    const symptomScore = calculateSymptomScore(currentAssessment.symptoms!);
    const severityPoints = getSeverityMultiplier(randomSeverity);
    
    const totalScore = Math.min(lifestyleScore + symptomScore + severityPoints, 100);
    const finalRiskLevel = determineFinalRisk(totalScore);

    const completed: Assessment = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      lifestyle: currentAssessment.lifestyle!,
      symptoms: currentAssessment.symptoms!,
      customSymptom: currentAssessment.customSymptom || '',
      imageDescription: description,
      imageUrl,
      aiResult: {
        condition: randomDisease,
        confidence,
        severity: randomSeverity,
      },
      finalRiskScore: totalScore,
      finalRiskLevel
    };

    setCurrentAssessment(completed);
    const updatedHistory = [completed, ...history];
    setHistory(updatedHistory);
    localStorage.setItem('skin_assessments', JSON.stringify(updatedHistory));
  };

  const resetAssessment = () => setCurrentAssessment({});

  return (
    <AssessmentContext.Provider value={{
      currentAssessment,
      updateLifestyle,
      updateSymptoms,
      completeAIAnalysis,
      history,
      resetAssessment
    }}>
      {children}
    </AssessmentContext.Provider>
  );
};

export const useAssessment = () => {
  const context = useContext(AssessmentContext);
  if (!context) throw new Error('useAssessment must be used within provider');
  return context;
};
