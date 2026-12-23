import React, { useEffect, useState } from 'react';
import {
  DEMO_PATIENT_RECORDS,
  type PatientRecord,
} from '../data/pulmonologyRecordsData';
import { PatientSummaryCards } from './patient-records/PatientSummaryCards';
import { PatientList } from './patient-records/PatientList';
import { PatientProfileHeader } from './patient-records/PatientProfileHeader';
import {
  PatientProfileTabs,
  type ProfileTab,
} from './patient-records/PatientProfileTabs';
import { ClinicalSummary } from './patient-records/ClinicalSummary';
import { VitalSigns } from './patient-records/VitalSigns';
import { LungFunctionAnalysis } from './patient-records/LungFunctionAnalysis';
import { RespiratoryTimeline } from './patient-records/RespiratoryTimeline';
import { RecentReports } from './patient-records/RecentReports';
import { ClinicalAlerts } from './patient-records/ClinicalAlerts';
import { MedicalHistory } from './patient-records/MedicalHistory';
import { Symptoms } from './patient-records/Symptoms';
import { PulmonaryTests } from './patient-records/PulmonaryTests';
import { TreatmentPlan } from './patient-records/TreatmentPlan';
import { ReportPreviewModal } from './patient-records/ReportPreviewModal';
import { X } from 'lucide-react';

const STORAGE_KEY = 'bloomlife_pulmonology_records_v1';

interface PatientRecordsProps {
  onStartConsultation?: () => void;
}

export const PatientRecords: React.FC<PatientRecordsProps> = ({
  onStartConsultation,
}) => {
  const [records, setRecords] = useState<PatientRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback to demo data
    }
    return DEMO_PATIENT_RECORDS;
  });

  const [selectedId, setSelectedId] = useState<string>(
    records[0]?.id || 'PUL-1001'
  );
  const [activeTab, setActiveTab] = useState<ProfileTab>('Overview');
  const [previewReport, setPreviewReport] = useState<
    PatientRecord['reports'][number] | null
  >(null);
  const [editingPatient, setEditingPatient] = useState<boolean>(false);
  const [editPhone, setEditPhone] = useState('');
  const [editLocation, setEditLocation] = useState('');
  const [editCondition, setEditCondition] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
      // ignore storage quota errors
    }
  }, [records]);

  const patient =
    records.find((p) => p.id === selectedId) || records[0];

  const openEditModal = () => {
    setEditPhone(patient.phone);
    setEditLocation(patient.location);
    setEditCondition(patient.condition);
    setEditingPatient(true);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    setRecords((prev) =>
      prev.map((p) =>
        p.id === patient.id
          ? {
              ...p,
              phone: editPhone,
              location: editLocation,
              condition: editCondition,
            }
          : p
      )
    );
    setEditingPatient(false);
  };

  return (
    <div className="space-y-4">
      {/* Page Title */}
      <div>
        <h1 className="text-xl font-bold text-slate-900">Patient Records</h1>
        <p className="text-xs text-slate-500">
          Manage and review all respiratory patient records, history,
          investigations and treatment journey.
        </p>
      </div>

      {/* 5 Top Summary Cards */}
      <PatientSummaryCards />

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left Column (~25% -> 3 cols) */}
        <div className="lg:col-span-3">
          <PatientList
            patients={records}
            selectedPatientId={patient.id}
            onSelectPatient={(id) => {
              setSelectedId(id);
              setActiveTab('Overview');
            }}
          />
        </div>

        {/* Right Column (~75% -> 9 cols) */}
        <div className="lg:col-span-9 space-y-4">
          <PatientProfileHeader
            patient={patient}
            onStartConsultation={() => onStartConsultation?.()}
            onViewReports={() => setActiveTab('Reports')}
            onEditPatient={openEditModal}
          />

          <PatientProfileTabs
            activeTab={activeTab}
            onSelectTab={setActiveTab}
          />

          {/* Tab Content */}
          {activeTab === 'Overview' && (
            <div className="space-y-4">
              {/* Upper 3 Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <ClinicalSummary summary={patient.clinicalSummary} />
                <VitalSigns
                  vitals={patient.vitals}
                  onViewTrends={() => setActiveTab('Vital Signs')}
                />
                <LungFunctionAnalysis
                  data={patient.lungFunction}
                  onViewDetails={() => setActiveTab('Pulmonary Tests')}
                />
              </div>

              {/* Bottom 3 Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <RespiratoryTimeline
                  timeline={patient.timeline}
                  onViewAll={() => setActiveTab('Timeline')}
                />
                <RecentReports
                  reports={patient.reports}
                  onPreviewReport={setPreviewReport}
                />
                <ClinicalAlerts alerts={patient.alerts} />
              </div>
            </div>
          )}

          {activeTab === 'Medical History' && (
            <MedicalHistory history={patient.medicalHistory} />
          )}

          {activeTab === 'Symptoms' && (
            <Symptoms symptoms={patient.symptoms} />
          )}

          {activeTab === 'Vital Signs' && (
            <div className="rounded-2xl bg-white p-5 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100">
              <h3 className="text-sm font-bold text-slate-800 mb-4">
                Complete Respiratory Vital Signs (Demo Data)
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                {[
                  { label: 'SpO2', value: patient.vitals.spo2 },
                  {
                    label: 'Respiratory Rate',
                    value: patient.vitals.respiratoryRate,
                  },
                  { label: 'Heart Rate', value: patient.vitals.heartRate },
                  { label: 'Temperature', value: patient.vitals.temperature },
                  {
                    label: 'Blood Pressure',
                    value: patient.vitals.bloodPressure,
                  },
                  {
                    label: 'Oxygen Support',
                    value: patient.vitals.oxygenSupport,
                  },
                ].map((v) => (
                  <div
                    key={v.label}
                    className="rounded-xl bg-slate-50 p-3.5 border border-slate-100"
                  >
                    <div className="text-[11px] font-semibold text-slate-500">
                      {v.label}
                    </div>
                    <div className="mt-1 text-base font-extrabold text-slate-800">
                      {v.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'Pulmonary Tests' && (
            <PulmonaryTests tests={patient.pulmonaryTests} />
          )}

          {activeTab === 'Reports' && (
            <RecentReports
              reports={patient.reports}
              onPreviewReport={setPreviewReport}
            />
          )}

          {activeTab === 'Diagnosis' && (
            <div className="rounded-2xl bg-white p-5 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 space-y-3 text-xs">
              <h3 className="text-sm font-bold text-slate-800">
                Clinical Diagnosis &amp; Examination Findings
              </h3>
              <div className="rounded-xl bg-teal-50/70 p-3.5 border border-teal-100">
                <div className="font-bold text-teal-800">
                  Confirmed Diagnosis
                </div>
                <div className="mt-1 text-sm font-bold text-slate-900">
                  {patient.diagnosis.confirmedDiagnosis}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
                  <div className="font-bold text-slate-700">
                    Clinical Observations
                  </div>
                  <p className="mt-1 text-slate-600">
                    {patient.diagnosis.clinicalObservations}
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
                  <div className="font-bold text-slate-700">
                    Examination Findings
                  </div>
                  <p className="mt-1 text-slate-600">
                    {patient.diagnosis.examinationFindings}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Treatment Plan' && (
            <TreatmentPlan plan={patient.treatmentPlan} />
          )}

          {activeTab === 'Timeline' && (
            <RespiratoryTimeline
              timeline={patient.timeline}
              onViewAll={() => {}}
            />
          )}
        </div>
      </div>

      {/* Report Preview Modal */}
      <ReportPreviewModal
        report={previewReport}
        patientName={patient.name}
        onClose={() => setPreviewReport(null)}
      />

      {/* Edit Patient Info Modal */}
      {editingPatient && (
        <div
          onClick={() => setEditingPatient(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px] p-4"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSaveEdit}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-slate-200 space-y-4 relative"
          >
            <button
              type="button"
              onClick={() => setEditingPatient(false)}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <h3 className="text-base font-bold text-slate-800">
              Edit Patient Information ({patient.id})
            </h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Contact Number
                </label>
                <input
                  type="text"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-cyan-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Location
                </label>
                <input
                  type="text"
                  value={editLocation}
                  onChange={(e) => setEditLocation(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-cyan-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Respiratory Condition
                </label>
                <input
                  type="text"
                  value={editCondition}
                  onChange={(e) => setEditCondition(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-cyan-500 focus:outline-none"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingPatient(false)}
                className="rounded-xl bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-700 cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
