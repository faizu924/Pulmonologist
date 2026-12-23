import React, { useState } from 'react';
import { X, Pill, Printer } from 'lucide-react';
import type { Appointment } from '../types/pulmonology';
import { DOCTOR_PROFILE } from '../data/mockPulmonologyData';

interface PrescriptionItem {
  sno: number;
  name: string;
  description: string;
  dosage: string;
  pattern: string;
  timing: string;
  duration: string;
  instructions: string;
}

const PRESENT_RX: PrescriptionItem[] = [
  {
    sno: 1,
    name: 'Budesonide / Formoterol MDI',
    description: 'Inhaled corticosteroid + long-acting beta-agonist',
    dosage: '200/6 mcg',
    pattern: '1 - 0 - 1',
    timing: 'Morning & Night',
    duration: '30 Days',
    instructions: '2 puffs via spacer; rinse mouth after use',
  },
  {
    sno: 2,
    name: 'Montelukast',
    description: 'Leukotriene receptor antagonist for airway inflammation',
    dosage: '10 mg',
    pattern: '0 - 0 - 1',
    timing: 'Night only',
    duration: '30 Days',
    instructions: 'Take after dinner',
  },
  {
    sno: 3,
    name: 'Salbutamol Inhaler',
    description: 'Short-acting bronchodilator (reliever)',
    dosage: '100 mcg',
    pattern: 'PRN',
    timing: 'As needed',
    duration: '30 Days',
    instructions: '2 puffs during acute wheezing or breathlessness',
  },
];

const PREVIOUS_RX: PrescriptionItem[] = [
  {
    sno: 1,
    name: 'Budesonide Nebulizer',
    description: 'Inhaled corticosteroid suspension',
    dosage: '0.5 mg',
    pattern: '1 - 0 - 1',
    timing: 'Morning & Night',
    duration: '14 Days',
    instructions: 'Nebulize over 10 mins',
  },
  {
    sno: 2,
    name: 'Levocetirizine',
    description: 'Antihistamine for allergic rhinitis',
    dosage: '5 mg',
    pattern: '0 - 0 - 1',
    timing: 'Night only',
    duration: '14 Days',
    instructions: 'Take before sleep',
  },
];

interface PrescriptionModalProps {
  isOpen: boolean;
  appointment: Appointment;
  onClose: () => void;
}

export const PrescriptionModal: React.FC<PrescriptionModalProps> = ({
  isOpen,
  appointment,
  onClose,
}) => {
  const [mode, setMode] = useState<'Previous' | 'Present'>('Present');

  if (!isOpen) return null;

  const items = mode === 'Present' ? PRESENT_RX : PREVIOUS_RX;
  const rxDate = mode === 'Present' ? appointment.date : '15 Nov 2026';
  const rxId = mode === 'Present' ? 'BL-RX-2026-041' : 'BL-RX-2026-019';

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 backdrop-blur-xs p-4 print:bg-white print:p-0"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl rounded-3xl bg-white shadow-2xl ring-1 ring-slate-200 flex flex-col max-h-[90vh] overflow-hidden print:max-h-none print:shadow-none print:ring-0 print:rounded-none"
      >
        {/* Fixed Header */}
        <div className="p-5 border-b border-slate-100 bg-slate-50/70 space-y-3 shrink-0 print:bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                <Pill className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-extrabold">
                  <span className="text-[#008c8c]">Bloom</span>
                  <span className="text-[#d9468f]">Life</span>{' '}
                  <span className="text-slate-600 font-bold text-xs">
                    HOSPITAL • PULMONOLOGY
                  </span>
                </div>
                <h2 className="text-base font-bold text-slate-900">
                  Pulmonology Prescription
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs print:hidden">
              <button
                onClick={() => setMode('Previous')}
                className={`rounded-xl px-3 py-1.5 font-semibold cursor-pointer ${
                  mode === 'Previous'
                    ? 'bg-sky-100 text-sky-700 ring-1 ring-sky-200'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                ← Previous
              </button>
              <button
                onClick={() => setMode('Present')}
                className={`rounded-xl px-3 py-1.5 font-semibold cursor-pointer ${
                  mode === 'Present'
                    ? 'bg-sky-100 text-sky-700 ring-1 ring-sky-200'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                Present
              </button>
              <button
                onClick={onClose}
                className="rounded-full bg-white p-1.5 text-slate-500 border border-slate-200 hover:bg-slate-100 cursor-pointer"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 rounded-2xl bg-white p-3 border border-slate-200/70 text-[11px]">
            <div>
              <span className="text-slate-400 block">Patient</span>
              <span className="font-bold text-slate-800">
                {appointment.patientName} ({appointment.age}Y/{appointment.gender})
              </span>
            </div>
            <div>
              <span className="text-slate-400 block">UHID / Rx ID</span>
              <span className="font-bold text-slate-800">
                {appointment.patientId} • {rxId}
              </span>
            </div>
            <div>
              <span className="text-slate-400 block">Prescribed Doctor</span>
              <span className="font-bold text-slate-800">
                {DOCTOR_PROFILE.name}
              </span>
            </div>
            <div>
              <span className="text-slate-400 block">Prescription Date</span>
              <span className="font-bold text-slate-800">{rxDate}</span>
            </div>
          </div>
        </div>

        {/* Internal Scrolling Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs print:overflow-visible">
          <div className="overflow-x-auto rounded-2xl border border-slate-200/80">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-200/80">
                <tr>
                  <th className="py-2.5 px-3 font-semibold">S.No</th>
                  <th className="py-2.5 px-3 font-semibold">Medicine Name</th>
                  <th className="py-2.5 px-3 font-semibold">Dosage</th>
                  <th className="py-2.5 px-3 font-semibold">Frequency</th>
                  <th className="py-2.5 px-3 font-semibold">Duration</th>
                  <th className="py-2.5 px-3 font-semibold">Instructions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((m) => (
                  <tr key={m.sno} className="hover:bg-slate-50/50">
                    <td className="py-2.5 px-3 font-semibold text-slate-500">
                      {m.sno}
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-slate-800">{m.name}</div>
                      <div className="text-[11px] text-slate-500">
                        {m.description}
                      </div>
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-slate-700">
                      {m.dosage}
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-teal-700">{m.pattern}</div>
                      <div className="text-[10px] text-slate-500">
                        {m.timing}
                      </div>
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-slate-700">
                      {m.duration}
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">
                      {m.instructions}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-2xl bg-teal-50/60 p-4 border border-teal-100">
            <div className="font-bold text-teal-800 mb-1">Advice / Notes</div>
            <p className="text-teal-900 leading-relaxed">
              Use spacer with MDI, rinse mouth after inhaled corticosteroid,
              avoid dust and smoke exposure, and monitor SpO2 daily.
            </p>
          </div>
        </div>

        {/* Fixed Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between text-xs shrink-0 print:hidden">
          <span className="text-slate-500">
            {mode} Prescription • A4 Portrait Print / Save as PDF
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 font-semibold text-white hover:bg-teal-700 cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print Prescription</span>
            </button>
            <button
              onClick={onClose}
              className="rounded-xl bg-slate-200 px-4 py-2 font-semibold text-slate-700 hover:bg-slate-300 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
