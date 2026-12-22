import React, { useState } from 'react';
import { Save, CheckCircle2, FileText } from 'lucide-react';
import type { ConsultationNote, Patient } from '../types/pulmonology';

interface ConsultationFormProps {
  patients: Patient[];
  selectedPatientId: string;
  notes: ConsultationNote[];
  onSaveNote: (note: ConsultationNote) => void;
}

export const ConsultationForm: React.FC<ConsultationFormProps> = ({
  patients,
  selectedPatientId,
  notes,
  onSaveNote,
}) => {
  const [patientId, setPatientId] = useState(selectedPatientId);
  const patient = patients.find((p) => p.id === patientId) || patients[0];

  const [chiefComplaint, setChiefComplaint] = useState('');
  const [symptomDuration, setSymptomDuration] = useState('');
  const [coughType, setCoughType] = useState('Dry');
  const [breathingDifficulty, setBreathingDifficulty] = useState('Mild (mMRC 1)');
  const [wheezing, setWheezing] = useState(false);
  const [chestPain, setChestPain] = useState(false);
  const [fever, setFever] = useState(false);
  const [medicalHistory, setMedicalHistory] = useState(
    patient.respiratoryMedicalHistory.join('; ')
  );
  const [physicalExamination, setPhysicalExamination] = useState('');
  const [respiratoryExamination, setRespiratoryExamination] = useState('');
  const [clinicalFindings, setClinicalFindings] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [treatmentPlan, setTreatmentPlan] = useState('');
  const [followUpDate, setFollowUpDate] = useState('2026-12-28');
  const [savedBanner, setSavedBanner] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newNote: ConsultationNote = {
      id: `CN-${Date.now()}`,
      patientId: patient.id,
      patientName: patient.name,
      date: '2026-12-18',
      chiefComplaint: chiefComplaint || 'Respiratory consultation',
      symptomDuration: symptomDuration || '3 days',
      coughType,
      breathingDifficulty,
      wheezing,
      chestPain,
      fever,
      medicalHistory,
      physicalExamination,
      respiratoryExamination,
      clinicalFindings,
      diagnosis,
      treatmentPlan,
      followUpDate,
    };
    onSaveNote(newNote);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
    setChiefComplaint('');
    setClinicalFindings('');
    setDiagnosis('');
    setTreatmentPlan('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Consultation Form */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-8 rounded-2xl bg-white p-6 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Pulmonology Consultation Form
            </h2>
            <p className="text-xs text-slate-500">
              Record respiratory assessment, clinical findings &amp; treatment plan
            </p>
          </div>

          <select
            value={patientId}
            onChange={(e) => {
              setPatientId(e.target.value);
              const p = patients.find((x) => x.id === e.target.value);
              if (p) setMedicalHistory(p.respiratoryMedicalHistory.join('; '));
            }}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-none"
          >
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.id})
              </option>
            ))}
          </select>
        </div>

        {savedBanner && (
          <div className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs font-semibold text-emerald-800">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span>Consultation note saved to {patient.name}&apos;s record.</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Chief Complaint
            </label>
            <input
              type="text"
              required
              value={chiefComplaint}
              onChange={(e) => setChiefComplaint(e.target.value)}
              placeholder="e.g. Progressive dyspnea & nocturnal wheezing"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Symptom Duration
            </label>
            <input
              type="text"
              value={symptomDuration}
              onChange={(e) => setSymptomDuration(e.target.value)}
              placeholder="e.g. 5 days / 3 weeks"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Cough Type
            </label>
            <select
              value={coughType}
              onChange={(e) => setCoughType(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none"
            >
              <option>Dry</option>
              <option>Productive (Mucoid)</option>
              <option>Productive (Purulent)</option>
              <option>Hemoptysis</option>
              <option>None</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Breathing Difficulty (Dyspnea)
            </label>
            <select
              value={breathingDifficulty}
              onChange={(e) => setBreathingDifficulty(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none"
            >
              <option>None (mMRC 0)</option>
              <option>Mild (mMRC 1)</option>
              <option>Moderate (mMRC 2)</option>
              <option>Severe (mMRC 3)</option>
              <option>At Rest (mMRC 4)</option>
            </select>
          </div>
        </div>

        {/* Symptom Checkboxes */}
        <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold text-slate-700">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={wheezing}
              onChange={(e) => setWheezing(e.target.checked)}
              className="rounded text-teal-600 focus:ring-teal-500"
            />
            <span>Wheezing</span>
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={chestPain}
              onChange={(e) => setChestPain(e.target.checked)}
              className="rounded text-teal-600 focus:ring-teal-500"
            />
            <span>Chest Pain</span>
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={fever}
              onChange={(e) => setFever(e.target.checked)}
              className="rounded text-teal-600 focus:ring-teal-500"
            />
            <span>Fever</span>
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Medical History
            </label>
            <textarea
              rows={2}
              value={medicalHistory}
              onChange={(e) => setMedicalHistory(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Physical Examination
            </label>
            <textarea
              rows={2}
              value={physicalExamination}
              onChange={(e) => setPhysicalExamination(e.target.value)}
              placeholder="General appearance, cyanosis, clubbing, JVP..."
              className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Respiratory Examination
            </label>
            <textarea
              rows={2}
              value={respiratoryExamination}
              onChange={(e) => setRespiratoryExamination(e.target.value)}
              placeholder="Auscultation, air entry, rhonchi, crepitations..."
              className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Clinical Findings (Spirometry / Imaging)
            </label>
            <textarea
              rows={2}
              value={clinicalFindings}
              onChange={(e) => setClinicalFindings(e.target.value)}
              placeholder="FEV1/FVC, SpO2, Chest X-ray / HRCT notes..."
              className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Diagnosis
            </label>
            <input
              type="text"
              required
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
              placeholder="e.g. Acute Exacerbation of COPD"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Follow-up Date
            </label>
            <input
              type="date"
              value={followUpDate}
              onChange={(e) => setFollowUpDate(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="text-xs">
          <label className="block font-semibold text-slate-700 mb-1">
            Treatment Plan &amp; Inhaler Regimen
          </label>
          <textarea
            rows={2}
            required
            value={treatmentPlan}
            onChange={(e) => setTreatmentPlan(e.target.value)}
            placeholder="Medications, nebulization, oxygen therapy, pulmonary rehab..."
            className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:border-teal-500 focus:outline-none"
          />
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-teal-700 transition-colors shadow-sm cursor-pointer"
          >
            <Save className="h-4 w-4" />
            <span>Save Consultation Note</span>
          </button>
        </div>
      </form>

      {/* Saved Consultation Notes Review */}
      <div className="lg:col-span-4 rounded-2xl bg-white p-5 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100">
        <div className="flex items-center gap-2 mb-3">
          <FileText className="h-4.5 w-4.5 text-sky-600" />
          <h3 className="text-base font-bold text-slate-800">
            Recent Consultation Notes
          </h3>
        </div>
        <div className="space-y-3 max-h-[600px] overflow-y-auto">
          {notes.map((n) => (
            <div
              key={n.id}
              className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 text-xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-800">{n.patientName}</span>
                <span className="text-[11px] font-medium text-slate-400">
                  {n.date}
                </span>
              </div>
              <div className="mt-1 font-semibold text-teal-700">
                {n.diagnosis}
              </div>
              <p className="mt-1 text-slate-600">{n.chiefComplaint}</p>
              <div className="mt-2 pt-2 border-t border-slate-200/60 text-[11px] text-slate-500">
                <span className="font-semibold text-slate-700">Plan:</span>{' '}
                {n.treatmentPlan}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
