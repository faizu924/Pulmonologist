import React, { useState } from 'react';
import {
  ArrowLeft,
  Send,
  Plus,
  AlertTriangle,
  FlaskConical,
  Pill,
  Stethoscope,
  Calendar,
  X,
  User,
  Heart,
  ClipboardList,
  Camera,
  HeartPulse,
  Activity,
} from 'lucide-react';
import type { Appointment } from '../types/pulmonology';
import { DOCTOR_PROFILE } from '../data/mockPulmonologyData';
import { LaboratoryTestModal } from './LaboratoryTestModal';
import { PrescriptionModal } from './PrescriptionModal';
import { HigherAlertModal, type HigherAlertItem } from './HigherAlertModal';
import { VisitSummaryModal } from './VisitSummaryModal';

interface PatientConsultationViewProps {
  appointment: Appointment;
  onBack: () => void;
  onOpenFullForm: () => void;
  onOpenLabTests: () => void;
}

export const PatientConsultationView: React.FC<PatientConsultationViewProps> = ({
  appointment,
  onBack,
  onOpenLabTests,
}) => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<string[]>([]);
  const [showTodayForm, setShowTodayForm] = useState(false);
  const [showVitalDetails, setShowVitalDetails] = useState(false);
  const [showPrescriptionModal, setShowPrescriptionModal] = useState(false);
  const [showVisitSummaryModal, setShowVisitSummaryModal] = useState(false);
  const [selectedHigherAlert, setSelectedHigherAlert] =
    useState<HigherAlertItem | null>(null);
  const [selectedLabTest, setSelectedLabTest] = useState<'ABG' | 'SPUTUM_CRP' | null>(null);
  const [vitalMode, setVitalMode] = useState<'Previous' | 'Present' | 'Compare'>('Present');
  const [meds, setMeds] = useState([
    { drug: 'Budesonide / Formoterol', dose: '200/6 mcg', freq: 'BD', duration: 'Continue' },
    { drug: 'Montelukast', dose: '10 mg', freq: 'HS', duration: '30 days' },
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setMessages((prev) => [...prev, message.trim()]);
    setMessage('');
  };

  return (
    <div className="space-y-4">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Appointments</span>
      </button>

      {/* Patient Banner */}
      <div className="rounded-2xl bg-white p-5 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-base font-bold text-slate-700 shrink-0">
          {appointment.patientName.charAt(0)}
        </div>
        <div>
          <h1 className="text-lg font-bold text-slate-900">
            {appointment.patientName}
          </h1>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
            <span>{appointment.age} yrs • {appointment.gender}</span>
            <span>MRN {appointment.patientId}</span>
            <span>Blood group O positive</span>
          </div>
        </div>
      </div>

      {/* 3-Column Clinical Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left Column */}
        <div className="lg:col-span-3 space-y-4">
          <div
            onClick={() => setShowVitalDetails(true)}
            className="rounded-2xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 hover:border-sky-300 cursor-pointer transition-all"
            title="Click to view Vital Details & Trends"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Vitals - Today
              </span>
              <span className="text-[10px] text-slate-400">{appointment.date}</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-xl bg-slate-50 p-2.5">
                <div className="text-[10px] text-slate-400">Blood pressure</div>
                <div className="font-bold text-slate-800">124/80</div>
                <div className="text-[10px] text-slate-400">mmHg</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-2.5">
                <div className="text-[10px] text-slate-400">Pulse</div>
                <div className="font-bold text-slate-800">78 bpm</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-2.5">
                <div className="text-[10px] text-slate-400">Weight</div>
                <div className="font-bold text-slate-800">68 kg</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-2.5">
                <div className="text-[10px] text-slate-400">Temperature</div>
                <div className="font-bold text-slate-800">98.6 °F</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-2.5">
                <div className="text-[10px] text-slate-400">BMI</div>
                <div className="font-bold text-slate-800">24.8</div>
              </div>
              <div className="rounded-xl bg-teal-50 p-2.5">
                <div className="text-[10px] text-teal-600">SpO2</div>
                <div className="font-bold text-teal-800">96 %</div>
              </div>
            </div>
          </div>

          <div
            onClick={() => setShowPrescriptionModal(true)}
            className="rounded-2xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 hover:border-teal-300 cursor-pointer transition-all space-y-3"
            title="Click to view Prescription"
          >
            <button
              type="button"
              onClick={onOpenLabTests}
              className="text-[11px] font-bold uppercase tracking-wider text-slate-500 hover:text-sky-600 transition-colors cursor-pointer block text-left"
              title="Open Laboratory Tests page"
            >
              Laboratory
            </button>
            <div
              onClick={() => setSelectedLabTest('ABG')}
              className="flex items-start gap-2.5 text-xs rounded-xl p-1.5 -mx-1.5 hover:bg-sky-50/70 cursor-pointer transition-colors"
            >
              <FlaskConical className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
              <div>
                <div className="font-bold text-slate-800">Arterial Blood Gas (ABG)</div>
                <div className="text-[11px] text-slate-500">pH 7.42 • PaO2 92 mmHg</div>
              </div>
            </div>
            <div
              onClick={() => setSelectedLabTest('SPUTUM_CRP')}
              className="flex items-start gap-2.5 text-xs rounded-xl p-1.5 -mx-1.5 hover:bg-sky-50/70 cursor-pointer transition-colors"
            >
              <FlaskConical className="h-4 w-4 text-rose-500 mt-0.5 shrink-0" />
              <div>
                <div className="font-bold text-slate-800">Sputum Culture &amp; CRP</div>
                <div className="text-[11px] text-slate-500">CRP 18.4 mg/L • Culture pending</div>
              </div>
            </div>
          </div>

          <div
            onClick={() => setShowPrescriptionModal(true)}
            className="rounded-2xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 hover:border-teal-300 cursor-pointer transition-all space-y-3"
            title="Click to view Prescription"
          >
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Prescription
            </div>
            {[
              { name: 'Budesonide / Formoterol', desc: '200/6 mcg MDI • 2 puffs BD' },
              { name: 'Montelukast', desc: '10 mg once daily at night' },
              { name: 'Salbutamol', desc: '100 mcg PRN for wheezing' },
            ].map((rx) => (
              <div key={rx.name} className="flex items-start gap-2 text-xs">
                <Pill className="h-3.5 w-3.5 text-amber-500 mt-0.5 shrink-0" />
                <div>
                  <div className="font-bold text-slate-800">{rx.name}</div>
                  <div className="text-[11px] text-slate-500">{rx.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Middle Column */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Today Consultation Form
              </span>
              <button
                onClick={() => setShowTodayForm(true)}
                className="rounded-full bg-sky-500 px-3.5 py-1 text-[11px] font-semibold text-white hover:bg-sky-600 cursor-pointer"
              >
                Today Consultation
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <div className="text-[10px] text-slate-400">Patient</div>
                <div className="font-bold text-slate-800">{appointment.patientName}</div>
                <div className="text-[10px] text-slate-400">UHID: {appointment.patientId}</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">Doctor</div>
                <div className="font-bold text-slate-800">{DOCTOR_PROFILE.name}</div>
                <div className="text-[10px] text-slate-400">Pulmonologist</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">Appointments</div>
                <div className="font-bold text-slate-800">{appointment.time}</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">Consultation Type</div>
                <div className="font-bold text-slate-800 truncate">{appointment.respiratoryComplaint}</div>
              </div>
            </div>
          </div>

          <div
            onClick={() => setShowPrescriptionModal(true)}
            className="rounded-2xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 hover:border-teal-300 cursor-pointer transition-all space-y-3"
            title="Click to view Prescription"
          >
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Consultation Timeline
              </div>
              <div className="text-[11px] text-slate-400">
                Your respiratory consultation visiting history
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 text-center text-[10px]">
              {[
                {
                  date: '21 Jul 2026',
                  title: 'Initial Consultation',
                  sub: 'Routine checkup',
                  status: 'Completed',
                  color: 'border-teal-300 bg-teal-50/30',
                  badge: 'bg-teal-100 text-teal-700',
                },
                {
                  date: '05 Aug 2026',
                  title: 'Follow-up',
                  sub: 'Progress reviewed',
                  status: 'Completed',
                  color: 'border-rose-300 bg-rose-50/30',
                  badge: 'bg-rose-100 text-rose-700',
                },
                {
                  date: '18 Aug 2026',
                  title: 'Lab Test',
                  sub: 'PFT & ABG tests',
                  status: 'Completed',
                  color: 'border-purple-300 bg-purple-50/30',
                  badge: 'bg-purple-100 text-purple-700',
                },
                {
                  date: '25 Aug 2026',
                  title: 'Report Review',
                  sub: 'Reports discussed',
                  status: 'Reviewed',
                  color: 'border-amber-300 bg-amber-50/30',
                  badge: 'bg-amber-100 text-amber-700',
                },
                {
                  date: '30 Aug 2026',
                  title: 'Treatment Plan',
                  sub: 'Medication advised',
                  status: 'Active',
                  color: 'border-sky-300 bg-sky-50/30',
                  badge: 'bg-sky-100 text-sky-700',
                },
                {
                  date: '22 Dec 2026',
                  title: 'Next Appointment',
                  sub: 'Review visit',
                  status: 'Upcoming',
                  color: 'border-emerald-300 bg-emerald-50/30',
                  badge: 'bg-emerald-100 text-emerald-700',
                },
              ].map((step) => (
                <div key={step.title} className={`rounded-xl border p-2 ${step.color}`}>
                  <div className="text-[9px] text-slate-400">{step.date}</div>
                  <div className="mt-1 font-bold text-slate-800 leading-tight">{step.title}</div>
                  <div className="mt-0.5 text-[9px] text-slate-500">{step.sub}</div>
                  <span className={`mt-1.5 inline-block rounded-full px-2 py-0.5 text-[9px] font-semibold ${step.badge}`}>
                    {step.status}
                  </span>
                </div>
              ))}
            </div>

            {/* Connected Circular Icons Row */}
            <div className="hidden md:flex items-center justify-between px-6 pt-1">
              {[
                { icon: <User className="h-3.5 w-3.5" />, bg: 'bg-teal-500' },
                { icon: <Heart className="h-3.5 w-3.5" />, bg: 'bg-rose-500' },
                { icon: <FlaskConical className="h-3.5 w-3.5" />, bg: 'bg-purple-500' },
                { icon: <ClipboardList className="h-3.5 w-3.5" />, bg: 'bg-amber-500' },
                { icon: <Pill className="h-3.5 w-3.5" />, bg: 'bg-sky-500' },
                { icon: <Camera className="h-3.5 w-3.5" />, bg: 'bg-emerald-500' },
              ].map((node, i, arr) => (
                <React.Fragment key={i}>
                  <div className={`flex h-7 w-7 items-center justify-center rounded-full text-white shadow-xs ${node.bg}`}>
                    {node.icon}
                  </div>
                  {i < arr.length - 1 && (
                    <div className="flex-1 flex items-center justify-center px-1">
                      <div className="h-px w-full bg-slate-200 relative flex items-center justify-center">
                        <span className={`h-1.5 w-1.5 rounded-full ${node.bg}`} />
                      </div>
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Bottom Summary Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1 text-[10px]">
              <div className="flex items-center gap-2 rounded-xl bg-slate-50 p-2 border border-slate-100">
                <Calendar className="h-4 w-4 text-teal-600 shrink-0" />
                <div>
                  <div className="font-bold text-slate-800">06</div>
                  <div className="text-slate-500">Total Visit</div>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-slate-50 p-2 border border-slate-100">
                <Stethoscope className="h-4 w-4 text-rose-500 shrink-0" />
                <div>
                  <div className="font-bold text-slate-800">04</div>
                  <div className="text-slate-500">Doctor Consultation</div>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-slate-50 p-2 border border-slate-100">
                <FlaskConical className="h-4 w-4 text-purple-600 shrink-0" />
                <div>
                  <div className="font-bold text-slate-800">01</div>
                  <div className="text-slate-500">Lab Tests</div>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-slate-50 p-2 border border-slate-100">
                <ClipboardList className="h-4 w-4 text-amber-500 shrink-0" />
                <div>
                  <div className="font-bold text-slate-800">01</div>
                  <div className="text-slate-500">Report Reviewed</div>
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1 flex items-center gap-1.5 rounded-xl bg-emerald-50/80 p-2 border border-emerald-100 text-emerald-800 font-medium leading-tight">
                <Heart className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                <span>We are with you at every step of health journey</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 flex flex-col justify-between">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Next Appointment
              </div>
              <div className="my-4 rounded-xl bg-slate-50 p-4 text-center">
                <Calendar className="mx-auto h-5 w-5 text-teal-600 mb-1" />
                <div className="text-base font-bold text-slate-800">Tue, 22 Dec</div>
                <div className="text-xs text-slate-500">Follow-up - 10:00 AM • Suite 304</div>
                <span className="mt-2 inline-block rounded-full bg-emerald-50 px-3 py-0.5 text-[11px] font-semibold text-emerald-700">
                  Spirometry recheck
                </span>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 flex flex-col justify-between">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                Messenger
              </div>
              <div className="flex-1 min-h-[100px] rounded-xl bg-slate-50 p-2.5 text-xs space-y-1.5 overflow-y-auto">
                {messages.length === 0 ? (
                  <div className="text-[11px] text-slate-400">No messages yet</div>
                ) : (
                  messages.map((m, i) => (
                    <div key={i} className="rounded-lg bg-sky-100 px-2.5 py-1 text-sky-900 w-fit ml-auto">
                      {m}
                    </div>
                  ))
                )}
              </div>
              <form onSubmit={handleSend} className="mt-2 flex items-center gap-1.5">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type a note..."
                  className="flex-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-sky-500 p-2 text-white hover:bg-sky-600 cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-3 space-y-4">
          <div className="rounded-2xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Higher Alerts
              </span>
              <button className="inline-flex items-center gap-1 rounded-full bg-sky-500 px-2.5 py-1 text-[10px] font-semibold text-white cursor-pointer">
                <Plus className="h-3 w-3" />
                <span>Add Alert</span>
              </button>
            </div>
            <div
              onClick={() =>
                setSelectedHigherAlert({
                  id: 'HA-1',
                  title: 'Bronchial Hyperreactivity',
                  severity: 'Warning',
                  description:
                    'Monitor nocturnal wheezing and SpO2 levels closely.',
                  detectedAt: `${appointment.date} • ${appointment.time}`,
                  clinicalSignificance:
                    'Airway hyperresponsiveness increases risk of acute bronchospasm and nocturnal desaturation, especially in patients with asthma or COPD.',
                  recommendedActions: [
                    'Assess inhaler & spacer technique at every visit.',
                    'Monitor SpO2 and peak expiratory flow rate (PEFR) twice daily.',
                    'Ensure rescue bronchodilator (Salbutamol) is readily accessible.',
                  ],
                })
              }
              className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900 hover:border-amber-400 cursor-pointer transition-all"
            >
              <div className="flex items-center gap-1.5 font-bold">
                <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
                <span>Bronchial Hyperreactivity</span>
              </div>
              <p className="mt-1 text-[11px]">
                Monitor nocturnal wheezing and SpO2 levels closely.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Visit Summary
              </span>
              <button
                onClick={() => setShowVisitSummaryModal(true)}
                className="text-[11px] font-semibold text-sky-600 hover:underline cursor-pointer"
              >
                View Details
              </button>
            </div>
            <div className="text-xs text-slate-400 text-center py-4">
              No visit summary recorded yet
            </div>
          </div>

          <div className="rounded-2xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 space-y-2 text-xs">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Radiology
            </div>
            <div>
              <div className="font-bold text-slate-800 flex items-center gap-1.5">
                <Stethoscope className="h-3.5 w-3.5 text-teal-600" />
                <span>Chest X-Ray Impression</span>
              </div>
              <p className="mt-1 text-[11px] text-slate-600">
                Clear lung fields; no focal consolidation or pleural effusion.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Individual Lab Test Report Modal */}
      <LaboratoryTestModal
        testType={selectedLabTest}
        appointment={appointment}
        onClose={() => setSelectedLabTest(null)}
      />

      {/* Prescription Modal */}
      <PrescriptionModal
        isOpen={showPrescriptionModal}
        appointment={appointment}
        onClose={() => setShowPrescriptionModal(false)}
      />

      {/* Higher Alert Modal */}
      <HigherAlertModal
        alert={selectedHigherAlert}
        appointment={appointment}
        onClose={() => setSelectedHigherAlert(null)}
      />

      {/* Visit Summary Modal */}
      <VisitSummaryModal
        isOpen={showVisitSummaryModal}
        appointment={appointment}
        onClose={() => setShowVisitSummaryModal(false)}
      />

      {/* Vital Details Modal */}
      {showVitalDetails && (
        <div
          onClick={() => setShowVitalDetails(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 backdrop-blur-[2px] p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-3xl bg-[#eef2f6] p-5 shadow-2xl ring-1 ring-slate-200 space-y-4 max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                  <HeartPulse className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Vital Details
                  </h2>
                  <p className="text-xs text-slate-500">
                    Track and monitor all vital signs for this patient.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <button
                  onClick={() => setVitalMode('Previous')}
                  className={`rounded-xl px-3 py-1.5 font-semibold cursor-pointer ${
                    vitalMode === 'Previous'
                      ? 'bg-sky-100 text-sky-700'
                      : 'text-slate-600 hover:bg-white/70'
                  }`}
                >
                  ← Previous
                </button>
                <button
                  onClick={() => setVitalMode('Present')}
                  className={`rounded-xl px-3 py-1.5 font-semibold cursor-pointer ${
                    vitalMode === 'Present'
                      ? 'bg-sky-100 text-sky-700 ring-1 ring-sky-200'
                      : 'bg-white/60 text-slate-600'
                  }`}
                >
                  Present
                </button>
                <button
                  onClick={() => setVitalMode('Compare')}
                  className={`rounded-xl px-3 py-1.5 font-semibold cursor-pointer ${
                    vitalMode === 'Compare'
                      ? 'bg-purple-100 text-purple-700 ring-1 ring-purple-200'
                      : 'bg-white/60 text-slate-600'
                  }`}
                >
                  Compare
                </button>
                <button
                  onClick={() => setShowVitalDetails(false)}
                  className="ml-1 rounded-full p-1.5 text-slate-500 hover:bg-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Patient Strip */}
            <div className="rounded-2xl bg-white/80 p-3 border border-slate-200/70 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-100 font-bold text-sky-700">
                  {appointment.patientName.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-slate-900">
                    {appointment.patientName}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    UHID: {appointment.patientId} | Age: {appointment.age} Y | Gender: {appointment.gender}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-xl bg-slate-100 px-3 py-1 text-[11px] font-medium text-slate-600">
                  Latest: {appointment.date}
                </span>
                <span className="rounded-xl bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-700">
                  6 readings
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-sky-100/70 px-3.5 py-2 text-xs font-semibold text-sky-900">
              {vitalMode} visit - Current vital readings and latest trend.
            </div>

            {/* Scrollable Vital Cards */}
            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
              {[
                {
                  title: 'Blood Pressure (BP)',
                  sub: 'Recorded blood pressure measurement.',
                  reading: vitalMode === 'Previous' ? '120/78 mmHg' : '124/80 mmHg',
                  status: 'Normal',
                  icon: <Heart className="h-4 w-4 text-rose-500" />,
                  iconBg: 'bg-rose-100',
                },
                {
                  title: 'Heart Rate (Pulse)',
                  sub: 'Recorded heart rate measurement.',
                  reading: vitalMode === 'Previous' ? '74 bpm' : '78 bpm',
                  status: 'Normal',
                  icon: <Activity className="h-4 w-4 text-sky-600" />,
                  iconBg: 'bg-sky-100',
                },
                {
                  title: 'SpO2 (Oxygen Saturation)',
                  sub: 'Recorded pulse oximetry measurement.',
                  reading: vitalMode === 'Previous' ? '94 %' : '96 %',
                  status: 'Normal',
                  icon: <HeartPulse className="h-4 w-4 text-teal-600" />,
                  iconBg: 'bg-teal-100',
                },
                {
                  title: 'Temperature',
                  sub: 'Recorded body temperature measurement.',
                  reading: '98.6 °F',
                  status: 'Normal',
                  icon: <Activity className="h-4 w-4 text-amber-600" />,
                  iconBg: 'bg-amber-100',
                },
              ].map((v) => (
                <div
                  key={v.title}
                  className="rounded-2xl bg-white/85 p-4 border border-slate-200/70 space-y-3"
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`flex h-8 w-8 items-center justify-center rounded-full ${v.iconBg}`}>
                      {v.icon}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-800">{v.title}</div>
                      <div className="text-[11px] text-slate-500">{v.sub}</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-center">
                    <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
                      <div className="text-[10px] text-slate-400">Latest reading</div>
                      <div className="mt-0.5 text-lg font-extrabold text-rose-700">
                        {v.reading}
                      </div>
                      <div className="text-[10px] text-slate-400">{appointment.date}</div>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-3 border border-slate-100 flex flex-col items-center justify-center">
                      <div className="text-[10px] text-slate-400">Clinical status</div>
                      <span className="mt-1 rounded-full bg-sky-100 px-3 py-0.5 text-[11px] font-bold text-sky-700">
                        {v.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-200/80 text-xs">
              <span className="text-slate-500">
                {vitalMode} visit | Normal / Critical status
              </span>
              <button
                onClick={() => setShowVitalDetails(false)}
                className="rounded-xl bg-indigo-600 px-5 py-2 font-bold text-white hover:bg-indigo-700 cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Today's Consultation Form Modal */}
      {showTodayForm && (
        <div
          onClick={() => setShowTodayForm(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 backdrop-blur-[2px] p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-3xl bg-white p-6 shadow-2xl ring-1 ring-slate-200 space-y-5 my-8"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-900">
                Today&apos;s consultation form
              </h2>
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <span>
                  {appointment.date} • {appointment.patientId}
                </span>
                <button
                  onClick={() => setShowTodayForm(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Left 8 cols */}
              <div className="lg:col-span-8 space-y-4 text-xs">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    Vitals Recorded Today
                  </div>
                  <div className="grid grid-cols-4 gap-2.5">
                    <input defaultValue="124/80" className="rounded-xl border border-slate-200 px-3 py-2 font-semibold" />
                    <input defaultValue="96% SpO2" className="rounded-xl border border-slate-200 px-3 py-2 font-semibold" />
                    <input defaultValue="18 /min" className="rounded-xl border border-slate-200 px-3 py-2 font-semibold" />
                    <input defaultValue="78 bpm" className="rounded-xl border border-slate-200 px-3 py-2 font-semibold" />
                  </div>
                </div>

                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    Assessment / Diagnosis
                  </div>
                  <textarea
                    rows={2}
                    placeholder="e.g. Bronchial Asthma – Mild Persistent, SpO2 96% on room air..."
                    className="w-full rounded-xl border border-slate-200 p-3 focus:border-teal-500 focus:outline-none"
                  />
                </div>

                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    Medications Prescribed Today
                  </div>
                  <div className="space-y-2">
                    {meds.map((m, idx) => (
                      <div key={idx} className="grid grid-cols-4 gap-2">
                        <input defaultValue={m.drug} className="rounded-xl border border-slate-200 px-2.5 py-1.5" />
                        <input defaultValue={m.dose} className="rounded-xl border border-slate-200 px-2.5 py-1.5" />
                        <input defaultValue={m.freq} className="rounded-xl border border-slate-200 px-2.5 py-1.5" />
                        <input defaultValue={m.duration} className="rounded-xl border border-slate-200 px-2.5 py-1.5" />
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        setMeds((prev) => [
                          ...prev,
                          { drug: 'Salbutamol', dose: '100 mcg', freq: 'PRN', duration: '30 days' },
                        ])
                      }
                      className="rounded-lg bg-teal-50 px-3 py-1.5 font-bold text-teal-700 hover:bg-teal-100 cursor-pointer"
                    >
                      + Add medication
                    </button>
                    <label className="inline-flex items-center gap-1.5 text-slate-600 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span>Move to Referral</span>
                    </label>
                  </div>
                </div>

                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    Advice / Notes
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Inhaler spacer technique, trigger avoidance, hydration..."
                    className="w-full rounded-xl border border-slate-200 p-3 focus:border-teal-500 focus:outline-none"
                  />
                </div>

                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    Next Visit
                  </div>
                  <input
                    defaultValue="22 Dec 2026 • Pulmonology Follow-up"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
              </div>

              {/* Right 4 cols */}
              <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
                <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-4 text-xs">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Laboratory
                    </div>
                    <div className="space-y-1.5">
                      <label className="flex items-center gap-2"><input type="checkbox" defaultChecked className="accent-teal-700" /> ABG</label>
                      <label className="flex items-center gap-2"><input type="checkbox" defaultChecked className="accent-teal-700" /> Sputum Culture</label>
                      <label className="flex items-center gap-2"><input type="checkbox" className="accent-teal-700" /> CBC &amp; Eosinophils</label>
                    </div>
                  </div>

                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Radiology
                    </div>
                    <div className="space-y-1.5">
                      <label className="flex items-center gap-2"><input type="checkbox" defaultChecked className="accent-teal-700" /> Chest X-Ray</label>
                      <label className="flex items-center gap-2"><input type="checkbox" className="accent-teal-700" /> HRCT Chest</label>
                      <label className="flex items-center gap-2"><input type="checkbox" className="accent-teal-700" /> CT Chest</label>
                    </div>
                  </div>

                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Vaccine
                    </div>
                    <div className="space-y-1.5">
                      <label className="flex items-center gap-2"><input type="checkbox" defaultChecked className="accent-teal-700" /> Influenza</label>
                      <label className="flex items-center gap-2"><input type="checkbox" defaultChecked className="accent-teal-700" /> Pneumococcal (PCV13)</label>
                      <label className="flex items-center gap-2"><input type="checkbox" className="accent-teal-700" /> COVID-19 Booster</label>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowTodayForm(false)}
                    className="flex-1 rounded-xl bg-teal-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-teal-800 cursor-pointer"
                  >
                    Save to record
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="rounded-xl bg-slate-100 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-200 cursor-pointer"
                  >
                    Print Rx
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
