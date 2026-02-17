
import { Assessment, LifestyleData, RiskLevel } from '../types';

export const calculateLifestyleScore = (data: LifestyleData): number => {
  let score = 0;
  if (data.sleepHours < 6) score += 10;
  if (data.stressLevel > 7) score += 15;
  if (data.waterIntake < 1.5) score += 10;
  if (data.smoking) score += 20;
  if (data.alcohol) score += 10;
  if (data.diet === 'Processed') score += 10;
  if (data.exercise === 'Rarely') score += 10;
  return score;
};

export const calculateSymptomScore = (symptoms: string[]): number => {
  return symptoms.length * 8;
};

export const getSeverityMultiplier = (severity: RiskLevel): number => {
  switch (severity) {
    case 'High': return 40;
    case 'Moderate': return 20;
    case 'Low': return 5;
    default: return 0;
  }
};

export const determineFinalRisk = (totalScore: number): RiskLevel => {
  if (totalScore > 75) return 'High';
  if (totalScore > 35) return 'Moderate';
  return 'Low';
};
