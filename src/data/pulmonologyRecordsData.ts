export interface LungFunctionPoint {
  month: string;
  fev1: number; // % predicted (fictional demo)
  fvc: number; // % predicted (fictional demo)
}

export interface PatientRecord {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female';
  phone: string;
  location: string;
  photo: string;
  condition: string;
  status: 'Active' | 'Under Review' | 'Follow-up';
  clinicalSummary: {
    primaryDiagnosis: string;
    mainComplaint: string;
    lastVisit: string;
    nextFollowUp: string;
    status: string;
  };
  vitals: {
    spo2: string;
    respiratoryRate: string;
    heartRate: string;
    temperature: string;
    bloodPressure: string;
    oxygenSupport: string;
  };
  lungFunction: LungFunctionPoint[];
  timeline: {
    id: string;
    date: string;
    title: string;
    description: string;
    color: 'cyan' | 'teal' | 'amber' | 'indigo';
  }[];
  reports: {
    id: string;
    title: string;
    date: string;
    type: string;
    summary: string;
    findings: string;
  }[];
  alerts: {
    id: string;
    title: string;
    recordedAt: string;
    priority: 'High' | 'Medium' | 'Low';
  }[];
  medicalHistory: {
    previousDiseases: string[];
    smokingHistory: string;
    allergies: string[];
    familyHistory: string;
    previousAdmissions: string;
  };
  symptoms: {
    persistentCough: boolean;
    breathlessness: string;
    wheezing: boolean;
    chestPain: boolean;
    fever: boolean;
    sputumProduction: string;
    duration: string;
  };
  pulmonaryTests: {
    pftSummary: string;
    spirometry: string;
    fev1: string;
    fvc: string;
    fev1FvcRatio: string;
    pef: string;
    sixMinWalkTest: string;
  };
  diagnosis: {
    previousDiagnoses: string[];
    confirmedDiagnosis: string;
    clinicalObservations: string;
    examinationFindings: string;
  };
  treatmentPlan: {
    medications: {
      name: string;
      dosage: string;
      frequency: string;
      duration: string;
    }[];
    treatmentNotes: string;
    followUpInstructions: string;
  };
}

export const DEMO_PATIENT_RECORDS: PatientRecord[] = [
  {
    id: 'PUL-1001',
    name: 'Arjun Kumar',
    age: 45,
    gender: 'Male',
    phone: '+91 98450 11223',
    location: 'Bengaluru, Karnataka',
    photo:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=256&q=80',
    condition: 'Asthma',
    status: 'Active',
    clinicalSummary: {
      primaryDiagnosis: 'Asthma',
      mainComplaint: 'Breathlessness',
      lastVisit: '12 Dec 2026',
      nextFollowUp: '22 Dec 2026',
      status: 'Active',
    },
    vitals: {
      spo2: '96%',
      respiratoryRate: '18/min',
      heartRate: '78 bpm',
      temperature: '36.8°C',
      bloodPressure: '124/80 mmHg',
      oxygenSupport: 'Room Air',
    },
    lungFunction: [
      { month: 'November', fev1: 72, fvc: 84 },
      { month: 'December', fev1: 78, fvc: 88 },
      { month: 'January', fev1: 84, fvc: 91 },
    ],
    timeline: [
      {
        id: 'tl-1',
        date: '22 Dec 2026',
        title: 'Follow-up Consultation',
        description:
          'Scheduled asthma control review and inhaler technique check.',
        color: 'cyan',
      },
      {
        id: 'tl-2',
        date: '12 Dec 2026',
        title: 'PFT Test',
        description:
          'Post-bronchodilator FEV1 improved to 78% predicted (fictional demo).',
        color: 'teal',
      },
      {
        id: 'tl-3',
        date: '05 Dec 2026',
        title: 'Chest X-ray',
        description:
          'Clear lung fields; no focal consolidation or pleural effusion.',
        color: 'amber',
      },
      {
        id: 'tl-4',
        date: '28 Nov 2026',
        title: 'Initial Consultation',
        description:
          'Presented with nocturnal wheezing and exertional breathlessness.',
        color: 'indigo',
      },
    ],
    reports: [
      {
        id: 'rep-1',
        title: 'PFT Report',
        date: '12 Dec 2026',
        type: 'Pulmonary Function Test',
        summary: 'Mild obstructive defect with significant reversibility (+15%).',
        findings: 'FEV1: 78% pred | FVC: 88% pred | FEV1/FVC: 0.74 (Demo Data)',
      },
      {
        id: 'rep-2',
        title: 'Chest X-ray',
        date: '05 Dec 2026',
        type: 'Chest Radiograph PA',
        summary: 'Normal cardiomediastinal silhouette and lung parenchyma.',
        findings: 'No acute pulmonary infiltrate or pneumothorax (Demo Data)',
      },
      {
        id: 'rep-3',
        title: 'CT Chest',
        date: '28 Nov 2026',
        type: 'HRCT Thorax',
        summary: 'Mild bronchial wall thickening; no bronchiectasis.',
        findings: 'Consistent with mild-to-moderate bronchial asthma (Demo Data)',
      },
    ],
    alerts: [
      {
        id: 'al-1',
        title: 'Low SpO2 observation',
        recordedAt: '12 Dec 2026, 09:40 AM',
        priority: 'High',
      },
      {
        id: 'al-2',
        title: 'Increased Respiratory Rate',
        recordedAt: '10 Dec 2026, 06:15 PM',
        priority: 'Medium',
      },
      {
        id: 'al-3',
        title: 'Pending PFT Report',
        recordedAt: '05 Dec 2026, 11:20 AM',
        priority: 'Low',
      },
    ],
    medicalHistory: {
      previousDiseases: ['Childhood Allergic Rhinitis', 'Seasonal Bronchitis'],
      smokingHistory: 'Never Smoker',
      allergies: ['Dust Mites', 'Pollen'],
      familyHistory: 'Mother has Bronchial Asthma',
      previousAdmissions: 'None in the past 5 years',
    },
    symptoms: {
      persistentCough: true,
      breathlessness: 'Mild on exertion (mMRC Grade 1)',
      wheezing: true,
      chestPain: false,
      fever: false,
      sputumProduction: 'Minimal clear mucoid',
      duration: '3 weeks',
    },
    pulmonaryTests: {
      pftSummary: 'Mild reversible airflow obstruction (Demo Data)',
      spirometry: 'FEV1/FVC 0.74, +15% post-bronchodilator response',
      fev1: '78% predicted',
      fvc: '88% predicted',
      fev1FvcRatio: '0.74',
      pef: '420 L/min',
      sixMinWalkTest: '485 meters (SpO2 stable at 96%)',
    },
    diagnosis: {
      previousDiagnoses: ['Allergic Rhinitis', 'Intermittent Asthma'],
      confirmedDiagnosis: 'Mild-to-Moderate Persistent Bronchial Asthma',
      clinicalObservations: 'Bilateral occasional expiratory wheeze.',
      examinationFindings: 'Air entry equal bilaterally, no cyanosis.',
    },
    treatmentPlan: {
      medications: [
        {
          name: 'Budesonide / Formoterol MDI',
          dosage: '200/6 mcg',
          frequency: '2 puffs twice daily',
          duration: '3 months',
        },
        {
          name: 'Montelukast',
          dosage: '10 mg',
          frequency: 'Once daily at night',
          duration: '30 days',
        },
      ],
      treatmentNotes:
        'Use spacer with MDI and rinse mouth after each inhaled corticosteroid dose.',
      followUpInstructions:
        'Return on 22 Dec 2026 with peak flow diary.',
    },
  },
  {
    id: 'PUL-1002',
    name: 'Ramesh Kumar',
    age: 58,
    gender: 'Male',
    phone: '+91 99001 44512',
    location: 'Mysuru, Karnataka',
    photo:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80',
    condition: 'COPD',
    status: 'Under Review',
    clinicalSummary: {
      primaryDiagnosis: 'COPD',
      mainComplaint: 'Chronic productive cough & dyspnea',
      lastVisit: '14 Dec 2026',
      nextFollowUp: '24 Dec 2026',
      status: 'Under Review',
    },
    vitals: {
      spo2: '91%',
      respiratoryRate: '22/min',
      heartRate: '88 bpm',
      temperature: '37.1°C',
      bloodPressure: '136/86 mmHg',
      oxygenSupport: 'Nasal Cannula 2L/min',
    },
    lungFunction: [
      { month: 'November', fev1: 48, fvc: 68 },
      { month: 'December', fev1: 52, fvc: 71 },
      { month: 'January', fev1: 55, fvc: 74 },
    ],
    timeline: [
      {
        id: 'tl-201',
        date: '14 Dec 2026',
        title: 'COPD Exacerbation Review',
        description: 'Adjusted bronchodilator regimen; SpO2 91% on room air.',
        color: 'cyan',
      },
      {
        id: 'tl-202',
        date: '02 Dec 2026',
        title: 'Spirometry & DLCO',
        description: 'FEV1 52% predicted, moderate-to-severe obstruction.',
        color: 'teal',
      },
    ],
    reports: [
      {
        id: 'rep-201',
        title: 'PFT Report',
        date: '02 Dec 2026',
        type: 'Complete PFT',
        summary: 'GOLD Stage II–III airflow limitation (Demo Data).',
        findings: 'FEV1: 52% pred | FVC: 71% pred | DLCO: 58% pred',
      },
    ],
    alerts: [
      {
        id: 'al-201',
        title: 'Low SpO2 observation',
        recordedAt: '14 Dec 2026, 10:15 AM',
        priority: 'High',
      },
    ],
    medicalHistory: {
      previousDiseases: ['Chronic Bronchitis', 'Hypertension'],
      smokingHistory: 'Ex-smoker (25 pack-years, quit 2022)',
      allergies: ['Sulfa drugs'],
      familyHistory: 'No significant respiratory history',
      previousAdmissions: '1 admission in 2025 for COPD exacerbation',
    },
    symptoms: {
      persistentCough: true,
      breathlessness: 'Moderate (mMRC Grade 2)',
      wheezing: true,
      chestPain: false,
      fever: false,
      sputumProduction: 'Mucopurulent, morning predominant',
      duration: '2 years (worsened 1 week)',
    },
    pulmonaryTests: {
      pftSummary: 'Moderate-to-severe fixed airflow obstruction (Demo Data)',
      spirometry: 'FEV1/FVC 0.58',
      fev1: '52% predicted',
      fvc: '71% predicted',
      fev1FvcRatio: '0.58',
      pef: '290 L/min',
      sixMinWalkTest: '340 meters',
    },
    diagnosis: {
      previousDiagnoses: ['Chronic Bronchitis'],
      confirmedDiagnosis: 'COPD – GOLD Group B',
      clinicalObservations: 'Barrel chest, prolonged expiration.',
      examinationFindings: 'Diminished breath sounds bilaterally.',
    },
    treatmentPlan: {
      medications: [
        {
          name: 'Tiotropium DPI',
          dosage: '18 mcg',
          frequency: 'Once daily',
          duration: 'Ongoing',
        },
      ],
      treatmentNotes: 'Enrolled in pulmonary rehabilitation.',
      followUpInstructions: 'Monitor SpO2 twice daily.',
    },
  },
  {
    id: 'PUL-1003',
    name: 'Sunita Devi',
    age: 38,
    gender: 'Female',
    phone: '+91 97654 88120',
    location: 'Hubballi, Karnataka',
    photo:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=256&q=80',
    condition: 'Bronchitis',
    status: 'Active',
    clinicalSummary: {
      primaryDiagnosis: 'Acute Bronchitis',
      mainComplaint: 'Productive cough & chest tightness',
      lastVisit: '15 Dec 2026',
      nextFollowUp: '26 Dec 2026',
      status: 'Active',
    },
    vitals: {
      spo2: '98%',
      respiratoryRate: '16/min',
      heartRate: '74 bpm',
      temperature: '37.2°C',
      bloodPressure: '118/76 mmHg',
      oxygenSupport: 'Room Air',
    },
    lungFunction: [
      { month: 'November', fev1: 86, fvc: 90 },
      { month: 'December', fev1: 88, fvc: 92 },
      { month: 'January', fev1: 91, fvc: 94 },
    ],
    timeline: [
      {
        id: 'tl-301',
        date: '15 Dec 2026',
        title: 'Bronchitis Consultation',
        description: 'Prescribed mucolytic and bronchodilator.',
        color: 'teal',
      },
    ],
    reports: [
      {
        id: 'rep-301',
        title: 'Chest X-ray',
        date: '15 Dec 2026',
        type: 'Chest Radiograph',
        summary: 'No pneumonia; mild peribronchial thickening.',
        findings: 'Normal lung volumes (Demo Data)',
      },
    ],
    alerts: [],
    medicalHistory: {
      previousDiseases: ['Seasonal Upper Respiratory Infections'],
      smokingHistory: 'Never Smoker',
      allergies: ['None known'],
      familyHistory: 'Nil',
      previousAdmissions: 'None',
    },
    symptoms: {
      persistentCough: true,
      breathlessness: 'None',
      wheezing: false,
      chestPain: false,
      fever: true,
      sputumProduction: 'Clear to mucoid',
      duration: '10 days',
    },
    pulmonaryTests: {
      pftSummary: 'Normal spirometry (Demo Data)',
      spirometry: 'Normal flow-volume loop',
      fev1: '88% predicted',
      fvc: '92% predicted',
      fev1FvcRatio: '0.81',
      pef: '410 L/min',
      sixMinWalkTest: '520 meters',
    },
    diagnosis: {
      previousDiagnoses: ['Viral URI'],
      confirmedDiagnosis: 'Acute Bronchitis',
      clinicalObservations: 'Scattered coarse rhonchi.',
      examinationFindings: 'SpO2 98% on room air.',
    },
    treatmentPlan: {
      medications: [
        {
          name: 'Acetylcysteine',
          dosage: '600 mg',
          frequency: 'Once daily',
          duration: '10 days',
        },
      ],
      treatmentNotes: 'Adequate hydration and steam inhalation.',
      followUpInstructions: 'Follow up if fever persists.',
    },
  },
  {
    id: 'PUL-1004',
    name: 'Vikram Singh',
    age: 52,
    gender: 'Male',
    phone: '+91 98220 11904',
    location: 'Mangaluru, Karnataka',
    photo:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&q=80',
    condition: 'Pneumonia',
    status: 'Follow-up',
    clinicalSummary: {
      primaryDiagnosis: 'Community-Acquired Pneumonia',
      mainComplaint: 'Resolving fever & cough',
      lastVisit: '11 Dec 2026',
      nextFollowUp: '21 Dec 2026',
      status: 'Follow-up',
    },
    vitals: {
      spo2: '95%',
      respiratoryRate: '19/min',
      heartRate: '82 bpm',
      temperature: '36.9°C',
      bloodPressure: '128/82 mmHg',
      oxygenSupport: 'Room Air',
    },
    lungFunction: [
      { month: 'November', fev1: 74, fvc: 79 },
      { month: 'December', fev1: 80, fvc: 85 },
      { month: 'January', fev1: 86, fvc: 90 },
    ],
    timeline: [
      {
        id: 'tl-401',
        date: '11 Dec 2026',
        title: 'Post-Antibiotic Follow-up',
        description: 'Clinical improvement; repeat X-ray scheduled.',
        color: 'cyan',
      },
    ],
    reports: [
      {
        id: 'rep-401',
        title: 'Chest X-ray',
        date: '11 Dec 2026',
        type: 'Chest Radiograph',
        summary: 'Right lower zone consolidation resolving.',
        findings: 'Significant radiographic clearing (Demo Data)',
      },
    ],
    alerts: [
      {
        id: 'al-401',
        title: 'Pending PFT Report',
        recordedAt: '11 Dec 2026, 02:30 PM',
        priority: 'Low',
      },
    ],
    medicalHistory: {
      previousDiseases: ['Type 2 Diabetes Mellitus'],
      smokingHistory: 'Never Smoker',
      allergies: ['Penicillin'],
      familyHistory: 'Nil',
      previousAdmissions: 'None',
    },
    symptoms: {
      persistentCough: true,
      breathlessness: 'Mild',
      wheezing: false,
      chestPain: true,
      fever: false,
      sputumProduction: 'Minimal',
      duration: '2 weeks',
    },
    pulmonaryTests: {
      pftSummary: 'Deferred until complete resolution (Demo Data)',
      spirometry: 'Pending',
      fev1: '80% predicted',
      fvc: '85% predicted',
      fev1FvcRatio: '0.78',
      pef: '390 L/min',
      sixMinWalkTest: '450 meters',
    },
    diagnosis: {
      previousDiagnoses: ['CAP – Right Lower Lobe'],
      confirmedDiagnosis: 'Resolving Community-Acquired Pneumonia',
      clinicalObservations: 'Decreased crackles at right base.',
      examinationFindings: 'Afebrile, hemodynamically stable.',
    },
    treatmentPlan: {
      medications: [
        {
          name: 'Levofloxacin',
          dosage: '750 mg',
          frequency: 'Once daily',
          duration: 'Completed 7 days',
        },
      ],
      treatmentNotes: 'Incentive spirometry 10x/hour.',
      followUpInstructions: 'Repeat Chest X-ray in 4 weeks.',
    },
  },
  {
    id: 'PUL-1005',
    name: 'Priya Nair',
    age: 36,
    gender: 'Female',
    phone: '+91 98111 77432',
    location: 'Belagavi, Karnataka',
    photo:
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=256&q=80',
    condition: 'Persistent Cough',
    status: 'Active',
    clinicalSummary: {
      primaryDiagnosis: 'Post-Infectious Cough',
      mainComplaint: 'Dry cough for 4 weeks',
      lastVisit: '16 Dec 2026',
      nextFollowUp: '29 Dec 2026',
      status: 'Active',
    },
    vitals: {
      spo2: '99%',
      respiratoryRate: '15/min',
      heartRate: '72 bpm',
      temperature: '36.6°C',
      bloodPressure: '114/74 mmHg',
      oxygenSupport: 'Room Air',
    },
    lungFunction: [
      { month: 'November', fev1: 92, fvc: 95 },
      { month: 'December', fev1: 94, fvc: 96 },
      { month: 'January', fev1: 95, fvc: 97 },
    ],
    timeline: [
      {
        id: 'tl-501',
        date: '16 Dec 2026',
        title: 'Initial Pulmonology Consult',
        description: 'Evaluated for persistent post-viral cough.',
        color: 'indigo',
      },
    ],
    reports: [
      {
        id: 'rep-501',
        title: 'Spirometry Report',
        date: '16 Dec 2026',
        type: 'Spirometry',
        summary: 'Normal spirometry without obstruction.',
        findings: 'FEV1: 94% pred | FVC: 96% pred (Demo Data)',
      },
    ],
    alerts: [],
    medicalHistory: {
      previousDiseases: ['Allergic Rhinitis'],
      smokingHistory: 'Never Smoker',
      allergies: ['None known'],
      familyHistory: 'Nil',
      previousAdmissions: 'None',
    },
    symptoms: {
      persistentCough: true,
      breathlessness: 'None',
      wheezing: false,
      chestPain: false,
      fever: false,
      sputumProduction: 'Dry',
      duration: '4 weeks',
    },
    pulmonaryTests: {
      pftSummary: 'Normal lung function (Demo Data)',
      spirometry: 'Normal',
      fev1: '94% predicted',
      fvc: '96% predicted',
      fev1FvcRatio: '0.84',
      pef: '440 L/min',
      sixMinWalkTest: '540 meters',
    },
    diagnosis: {
      previousDiagnoses: ['Viral URI'],
      confirmedDiagnosis: 'Post-Infectious Bronchial Hyperreactivity',
      clinicalObservations: 'Clear chest auscultation.',
      examinationFindings: 'Normal respiratory exam.',
    },
    treatmentPlan: {
      medications: [
        {
          name: 'Fluticasone Nasal Spray',
          dosage: '50 mcg',
          frequency: '2 sprays each nostril OD',
          duration: '2 weeks',
        },
      ],
      treatmentNotes: 'Avoid cold air triggers.',
      followUpInstructions: 'Review in 2 weeks.',
    },
  },
  {
    id: 'PUL-1006',
    name: 'Divya Menon',
    age: 70,
    gender: 'Female',
    phone: '+91 98451 22334',
    location: 'Kochi, Kerala',
    photo:
      'https://images.unsplash.com/photo-1566616213894-2d4e1baee5d8?auto=format&fit=crop&w=256&q=80',
    condition: 'ILD / Fibrosis',
    status: 'Under Review',
    clinicalSummary: {
      primaryDiagnosis: 'Idiopathic Pulmonary Fibrosis',
      mainComplaint: 'Progressive exertional dyspnea',
      lastVisit: '14 Dec 2026',
      nextFollowUp: '28 Dec 2026',
      status: 'Under Review',
    },
    vitals: {
      spo2: '92%',
      respiratoryRate: '21/min',
      heartRate: '84 bpm',
      temperature: '36.7°C',
      bloodPressure: '130/78 mmHg',
      oxygenSupport: 'Room Air',
    },
    lungFunction: [
      { month: 'November', fev1: 60, fvc: 61 },
      { month: 'December', fev1: 62, fvc: 63 },
      { month: 'January', fev1: 63, fvc: 64 },
    ],
    timeline: [],
    reports: [],
    alerts: [],
    medicalHistory: {
      previousDiseases: ['GERD'],
      smokingHistory: 'Never Smoker',
      allergies: ['Iodine contrast'],
      familyHistory: 'Nil',
      previousAdmissions: 'None',
    },
    symptoms: {
      persistentCough: true,
      breathlessness: 'Moderate',
      wheezing: false,
      chestPain: false,
      fever: false,
      sputumProduction: 'Dry',
      duration: '1 year',
    },
    pulmonaryTests: {
      pftSummary: 'Restrictive ventilatory defect (Demo Data)',
      spirometry: 'FVC 62% predicted',
      fev1: '62% predicted',
      fvc: '63% predicted',
      fev1FvcRatio: '0.86',
      pef: '310 L/min',
      sixMinWalkTest: '320 meters',
    },
    diagnosis: {
      previousDiagnoses: ['ILD'],
      confirmedDiagnosis: 'Idiopathic Pulmonary Fibrosis',
      clinicalObservations: 'Bilateral basal velcro crackles.',
      examinationFindings: 'Clubbing present.',
    },
    treatmentPlan: {
      medications: [
        {
          name: 'Nintedanib',
          dosage: '150 mg',
          frequency: 'Twice daily',
          duration: 'Ongoing',
        },
      ],
      treatmentNotes: 'Monitor LFTs monthly.',
      followUpInstructions: 'Follow up in 2 weeks.',
    },
  },
  {
    id: 'PUL-1007',
    name: 'Karthik R',
    age: 31,
    gender: 'Male',
    phone: '+91 98802 33445',
    location: 'Bengaluru, Karnataka',
    photo:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=256&q=80',
    condition: 'Allergic Rhinitis',
    status: 'Active',
    clinicalSummary: {
      primaryDiagnosis: 'Allergic Bronchitis',
      mainComplaint: 'Morning cough & wheeze',
      lastVisit: '15 Dec 2026',
      nextFollowUp: '29 Dec 2026',
      status: 'Active',
    },
    vitals: {
      spo2: '98%',
      respiratoryRate: '16/min',
      heartRate: '72 bpm',
      temperature: '36.6°C',
      bloodPressure: '118/76 mmHg',
      oxygenSupport: 'Room Air',
    },
    lungFunction: [
      { month: 'November', fev1: 88, fvc: 92 },
      { month: 'December', fev1: 90, fvc: 94 },
      { month: 'January', fev1: 92, fvc: 95 },
    ],
    timeline: [],
    reports: [],
    alerts: [],
    medicalHistory: {
      previousDiseases: ['Allergic Rhinitis'],
      smokingHistory: 'Never Smoker',
      allergies: ['Pollen'],
      familyHistory: 'Nil',
      previousAdmissions: 'None',
    },
    symptoms: {
      persistentCough: true,
      breathlessness: 'Mild',
      wheezing: true,
      chestPain: false,
      fever: false,
      sputumProduction: 'Minimal',
      duration: '2 weeks',
    },
    pulmonaryTests: {
      pftSummary: 'Normal spirometry (Demo Data)',
      spirometry: 'Normal',
      fev1: '90% predicted',
      fvc: '94% predicted',
      fev1FvcRatio: '0.82',
      pef: '460 L/min',
      sixMinWalkTest: '550 meters',
    },
    diagnosis: {
      previousDiagnoses: ['Allergic Rhinitis'],
      confirmedDiagnosis: 'Allergic Bronchitis',
      clinicalObservations: 'Clear chest.',
      examinationFindings: 'Normal.',
    },
    treatmentPlan: {
      medications: [
        {
          name: 'Levocetirizine',
          dosage: '5 mg',
          frequency: 'Once daily',
          duration: '14 days',
        },
      ],
      treatmentNotes: 'Avoid dust exposure.',
      followUpInstructions: 'Review in 2 weeks.',
    },
  },
  {
    id: 'PUL-1008',
    name: 'Nandhana',
    age: 61,
    gender: 'Female',
    phone: '+91 97412 55667',
    location: 'Chennai, Tamil Nadu',
    photo:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
    condition: 'Bronchiectasis',
    status: 'Follow-up',
    clinicalSummary: {
      primaryDiagnosis: 'Bronchiectasis',
      mainComplaint: 'Chronic productive cough',
      lastVisit: '13 Dec 2026',
      nextFollowUp: '27 Dec 2026',
      status: 'Follow-up',
    },
    vitals: {
      spo2: '94%',
      respiratoryRate: '19/min',
      heartRate: '80 bpm',
      temperature: '36.8°C',
      bloodPressure: '126/80 mmHg',
      oxygenSupport: 'Room Air',
    },
    lungFunction: [
      { month: 'November', fev1: 68, fvc: 78 },
      { month: 'December', fev1: 70, fvc: 80 },
      { month: 'January', fev1: 72, fvc: 81 },
    ],
    timeline: [],
    reports: [],
    alerts: [],
    medicalHistory: {
      previousDiseases: ['Childhood Pneumonia'],
      smokingHistory: 'Never Smoker',
      allergies: ['None known'],
      familyHistory: 'Nil',
      previousAdmissions: 'None',
    },
    symptoms: {
      persistentCough: true,
      breathlessness: 'Mild',
      wheezing: false,
      chestPain: false,
      fever: false,
      sputumProduction: 'Mucopurulent',
      duration: '3 years',
    },
    pulmonaryTests: {
      pftSummary: 'Mild obstruction (Demo Data)',
      spirometry: 'FEV1/FVC 0.68',
      fev1: '70% predicted',
      fvc: '80% predicted',
      fev1FvcRatio: '0.68',
      pef: '340 L/min',
      sixMinWalkTest: '410 meters',
    },
    diagnosis: {
      previousDiagnoses: ['Bronchiectasis'],
      confirmedDiagnosis: 'Non-CF Bronchiectasis',
      clinicalObservations: 'Coarse basal crepitations.',
      examinationFindings: 'Stable.',
    },
    treatmentPlan: {
      medications: [
        {
          name: 'Airway Clearance Physiotherapy',
          dosage: 'Daily',
          frequency: 'Twice daily',
          duration: 'Ongoing',
        },
      ],
      treatmentNotes: 'Continue chest physiotherapy.',
      followUpInstructions: 'Sputum culture review.',
    },
  },
  {
    id: 'PUL-1009',
    name: 'Suresh Babu',
    age: 58,
    gender: 'Male',
    phone: '+91 99011 77889',
    location: 'Hyderabad, Telangana',
    photo:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80',
    condition: 'Sleep Apnea',
    status: 'Active',
    clinicalSummary: {
      primaryDiagnosis: 'Obstructive Sleep Apnea',
      mainComplaint: 'Snoring & daytime fatigue',
      lastVisit: '10 Dec 2026',
      nextFollowUp: '24 Dec 2026',
      status: 'Active',
    },
    vitals: {
      spo2: '96%',
      respiratoryRate: '17/min',
      heartRate: '76 bpm',
      temperature: '36.7°C',
      bloodPressure: '132/84 mmHg',
      oxygenSupport: 'Room Air',
    },
    lungFunction: [
      { month: 'November', fev1: 84, fvc: 88 },
      { month: 'December', fev1: 85, fvc: 89 },
      { month: 'January', fev1: 86, fvc: 90 },
    ],
    timeline: [],
    reports: [],
    alerts: [],
    medicalHistory: {
      previousDiseases: ['Hypertension'],
      smokingHistory: 'Never Smoker',
      allergies: ['Aspirin'],
      familyHistory: 'Nil',
      previousAdmissions: 'None',
    },
    symptoms: {
      persistentCough: false,
      breathlessness: 'None',
      wheezing: false,
      chestPain: false,
      fever: false,
      sputumProduction: 'None',
      duration: '1 year',
    },
    pulmonaryTests: {
      pftSummary: 'Normal spirometry (Demo Data)',
      spirometry: 'Normal',
      fev1: '85% predicted',
      fvc: '89% predicted',
      fev1FvcRatio: '0.79',
      pef: '430 L/min',
      sixMinWalkTest: '470 meters',
    },
    diagnosis: {
      previousDiagnoses: ['OSA'],
      confirmedDiagnosis: 'Severe Obstructive Sleep Apnea',
      clinicalObservations: 'AHI 32/hr.',
      examinationFindings: 'Normal chest.',
    },
    treatmentPlan: {
      medications: [
        {
          name: 'Auto-CPAP',
          dosage: '8–14 cmH2O',
          frequency: 'Nocturnal',
          duration: 'Ongoing',
        },
      ],
      treatmentNotes: '92% CPAP compliance.',
      followUpInstructions: 'Review CPAP telemetry.',
    },
  },
  {
    id: 'PUL-1010',
    name: 'Anitha Rao',
    age: 44,
    gender: 'Female',
    phone: '+91 98455 99001',
    location: 'Bengaluru, Karnataka',
    photo:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=256&q=80',
    condition: 'Asthma',
    status: 'Active',
    clinicalSummary: {
      primaryDiagnosis: 'Bronchial Asthma',
      mainComplaint: 'Seasonal wheezing',
      lastVisit: '16 Dec 2026',
      nextFollowUp: '30 Dec 2026',
      status: 'Active',
    },
    vitals: {
      spo2: '97%',
      respiratoryRate: '17/min',
      heartRate: '74 bpm',
      temperature: '36.6°C',
      bloodPressure: '120/78 mmHg',
      oxygenSupport: 'Room Air',
    },
    lungFunction: [
      { month: 'November', fev1: 80, fvc: 87 },
      { month: 'December', fev1: 83, fvc: 89 },
      { month: 'January', fev1: 86, fvc: 91 },
    ],
    timeline: [],
    reports: [],
    alerts: [],
    medicalHistory: {
      previousDiseases: ['Asthma'],
      smokingHistory: 'Never Smoker',
      allergies: ['Dust'],
      familyHistory: 'Nil',
      previousAdmissions: 'None',
    },
    symptoms: {
      persistentCough: true,
      breathlessness: 'Mild',
      wheezing: true,
      chestPain: false,
      fever: false,
      sputumProduction: 'Minimal',
      duration: '1 week',
    },
    pulmonaryTests: {
      pftSummary: 'Mild reversible obstruction (Demo Data)',
      spirometry: 'Normal',
      fev1: '83% predicted',
      fvc: '89% predicted',
      fev1FvcRatio: '0.76',
      pef: '400 L/min',
      sixMinWalkTest: '500 meters',
    },
    diagnosis: {
      previousDiagnoses: ['Asthma'],
      confirmedDiagnosis: 'Mild Persistent Asthma',
      clinicalObservations: 'Mild wheeze.',
      examinationFindings: 'Stable.',
    },
    treatmentPlan: {
      medications: [
        {
          name: 'Budesonide Inhaler',
          dosage: '200 mcg',
          frequency: 'Twice daily',
          duration: 'Ongoing',
        },
      ],
      treatmentNotes: 'Continue controller inhaler.',
      followUpInstructions: 'Follow up in 2 weeks.',
    },
  },
];
