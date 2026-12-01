export type UserRole = 'medico' | 'utente';

export type AuthMode = 'login' | 'register';

export interface DemoSession {
  name: string;
  email: string;
  role: UserRole;
  specialty?: string;
  center?: string;
  orderNumber?: string;
  birthYear?: string;
}

export type SimMode = 'aula' | 'solo';

export type AulaFormat = 'singolo' | 'coppie' | 'squadra';

export interface SimMetrics {
  alignment: number;
  windowAdherence: number;
  patientClarity: number;
  riskControl: number;
}

export interface SimOption {
  id: string;
  code: string;
  label: string;
  rationale: string;
  aulaHint: string;
  deltas: SimMetrics;
  outcomeTag: 'ottimale' | 'parziale' | 'critico';
  reportNote: string;
}

export interface SimNode {
  id: string;
  stepNumber: number;
  title: string;
  clinicalContext: string;
  question: string;
  aulaGuidance: string;
  options: SimOption[];
}

export type SimCaseSpecialty =
  | 'Uro-oncologia'
  | 'Gineco-oncologia'
  | 'Toraco-polmonare'
  | 'Gastro-intestinale';

export interface SimCase {
  id: string;
  code: string;
  specialty: SimCaseSpecialty;
  pairLabel: string;
  title: string;
  patientSummary: string;
  durationMin: number;
  priceEur: number;
  recommendedTrial?: boolean;
  initialMetrics: SimMetrics;
  nodes: SimNode[];
}

export interface CourseApplication {
  id: string;
  centerName: string;
  city: string;
  disciplinePair: string;
  oncologistName: string;
  oncologistEmail: string;
  surgeonName: string;
  surgeonEmail: string;
  requestedEdition: string;
  submittedAt: string;
}

export type HealthCategory = 'terapie' | 'appuntamenti' | 'anamnesi' | 'esami';

export interface HealthEntry {
  id: string;
  day: number;
  dateLabel: string;
  time: string;
  category: HealthCategory;
  title: string;
  detail: string;
  locationOrNote: string;
  completed?: boolean;
}

export type SimRentalCaseChoice = 'su-misura' | 'archivio' | 'entrambi';

export interface SimRentalInquiry {
  id: string;
  fullName: string;
  organization: string;
  email: string;
  oncologyArea: string;
  eventDate: string;
  caseChoice: SimRentalCaseChoice;
  estimatedParticipants: string;
  notes: string;
  submittedAt: string;
}

