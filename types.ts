export interface Vaccine {
  id: string;
  name: string;
  dateGiven: string;
  nextDueDate: string;
}

export interface DogProfile {
  name: string;
  breed: string;
  weight: number; // kg
  birthDate: string;
  vaccines: Vaccine[];
  conditions: string[];
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  AI_ANALYZER = 'AI_ANALYZER',
  CLINICS = 'CLINICS',
  PROFILE = 'PROFILE'
}

export interface Clinic {
  name: string;
  address: string;
  rating?: string;
  openNow?: boolean;
  uri?: string;
}

export interface AnalysisResponse {
  severity: 'LOW' | 'MODERATE' | 'CRITICAL' | 'UNKNOWN';
  assessment: string;
  firstAid: string[];
  recommendation: string;
}
