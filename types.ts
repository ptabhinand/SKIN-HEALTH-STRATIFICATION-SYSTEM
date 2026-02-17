
export type RiskLevel = 'Low' | 'Moderate' | 'High';

export interface LifestyleData {
  sleepHours: number;
  stressLevel: number;
  waterIntake: number;
  diet: 'Healthy' | 'Balanced' | 'Processed' | 'Vegetarian';
  exercise: 'Daily' | 'Weekly' | 'Monthly' | 'Rarely';
  smoking: boolean;
  alcohol: boolean;
}

export interface Assessment {
  id: string;
  timestamp: number;
  lifestyle: LifestyleData;
  symptoms: string[];
  customSymptom: string;
  imageDescription: string;
  imageUrl?: string;
  aiResult: {
    condition: string;
    confidence: number;
    severity: RiskLevel;
  };
  finalRiskScore: number;
  finalRiskLevel: RiskLevel;
}

export interface AssessmentContextType {
  currentAssessment: Partial<Assessment>;
  updateLifestyle: (data: LifestyleData) => void;
  updateSymptoms: (symptoms: string[], custom: string) => void;
  completeAIAnalysis: (imageUrl: string | undefined, description: string) => void;
  history: Assessment[];
  resetAssessment: () => void;
}
