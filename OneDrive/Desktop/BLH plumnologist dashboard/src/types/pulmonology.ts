export type NavTab =
  | 'Dashboard'
  | 'Appointments'
  | 'Lab Tests'
  | 'Imaging'
  | 'Follow-ups'
  | 'Diet Planning'
  | 'Consultations';

export type PriorityLevel = 'High' | 'Medium' | 'Low';

export type AppointmentStatus =
  | 'Scheduled'
  | 'Checked In'
  | 'In Consultation'
  | 'Completed'
  | 'Not Arrived';

export type VisitCategory = 'Consultation' | 'Follow-up' | 'Emergency review';

export type AppointmentSourceType =
  | 'New Patient'
  | 'Follow-up'
  | 'Referred'
  | 'Online'
  | 'Onsite'
  | 'IP Patient';

export interface VitalReading {
  date: string;
  spo2: number; // %
  respiratoryRate: number; // breaths/min
  heartRate: number; // bpm
  bloodPressure: string; // mmHg
  temperature: number; // °F
  oxygenSupport: string; // e.g., 'Room Air', 'Nasal Cannula 2L/min', 'BiPAP'
}

export interface TimelineEvent {
  id: string;
  date: string;
  type:
    | 'Consultation'
    | 'Spirometry'
    | 'Pulmonary Function Test'
    | 'Chest X-ray'
    | 'CT Chest'
    | 'Diagnosis'
    | 'Treatment';
  title: string;
  findings: string;
  doctor: string;
  status?: 'Normal' | 'Abnormal' | 'Critical' | 'Improving';
}

export interface ConsultationNote {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  chiefComplaint: string;
  symptomDuration: string;
  coughType: string;
  breathingDifficulty: string;
  wheezing: boolean;
  chestPain: boolean;
  fever: boolean;
  medicalHistory: string;
  physicalExamination: string;
  respiratoryExamination: string;
  clinicalFindings: string;
  diagnosis: string;
  treatmentPlan: string;
  followUpDate: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  photo: string;
  phone: string;
  email: string;
  bloodGroup: string;
  smokingHistory: string;
  allergies: string[];
  respiratoryMedicalHistory: string[];
  previousSymptoms: string[];
  previousDiagnoses: string[];
  currentMedications: string[];
  previousClinicalAssessments: string;
  vitalsToday: VitalReading;
  vitalsHistory: VitalReading[];
  timeline: TimelineEvent[];
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientPhoto: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  date: string; // YYYY-MM-DD
  time: string; // e.g. '09:30 AM'
  durationMinutes: number;
  respiratoryComplaint: string;
  symptoms: string[];
  visitType: AppointmentSourceType;
  category: VisitCategory;
  priority: PriorityLevel;
  status: AppointmentStatus;
  mode: 'Online' | 'Onsite' | 'IP';
}

export interface ScheduleEvent {
  id: string;
  day: string; // e.g. 'Mon', 'Tue', etc. or date
  startTime: string;
  endTime: string;
  title: string;
  patientName?: string;
  type: 'Consultation' | 'Follow-up' | 'Break' | 'Ward Round' | 'PFT Review';
  duration: string;
  status: 'Confirmed' | 'Completed' | 'Available' | 'Break';
}

export interface ClinicalAlert {
  id: string;
  patientId: string;
  patientName: string;
  type:
    | 'Low SpO2'
    | 'Severe Dyspnea'
    | 'Abnormal Observation'
    | 'Pending Report'
    | 'Urgent Review';
  severity: 'Critical' | 'Warning' | 'Info';
  message: string;
  timestamp: string;
  acknowledged: boolean;
}
