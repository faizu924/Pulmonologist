import React from 'react';
import {
  X,
  Stethoscope,
  Printer,
  Download,
  Calendar,
  FileText,
} from 'lucide-react';
import type { Appointment } from '../types/pulmonology';
import { DOCTOR_PROFILE } from '../data/mockPulmonologyData';

interface VisitSummaryModalProps {
  isOpen: boolean;
  appointment: Appointment;
  onClose: () => void;
}

const PULMONOLOGY_HISTORY = [
  {
    title: 'Respiratory Follow-up',
    desc: 'Reviewed nocturnal wheezing, inhaler spacer technique, and SpO2 stability.',
    date: '12 Dec 2026',
  },
  {
    title: 'Pulmonary Function Assessment',
    desc: 'Spirometry showed FEV1 78% predicted with positive bronchodilator response.',
    date: '02 Dec 2026',
  },
  {
    title: 'Asthma Treatment Review',
    desc: 'Stepped up Budesonide/Formoterol SMART regimen; symptoms improving.',
    date: '18 Nov 2026',
  },
  {
    title: 'Respiratory Health Assessment',
    desc: 'Evaluated exertional dyspnea (mMRC Grade 1) and trigger exposure.',
    date: '05 Nov 2026',
  },
  {
    title: 'Initial Pulmonology Consultation',
    desc: 'Baseline respiratory workup, Chest X-ray, and allergy screening ordered.',
    date: '21 Oct 2026',
  },
];

export const VisitSummaryModal: React.FC<VisitSummaryModalProps> = ({
  isOpen,
  appointment,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 backdrop-blur-xs p-4 print:bg-white print:p-0"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl rounded-3xl bg-white shadow-2xl ring-1 ring-slate-200 flex flex-col max-h-[90vh] overflow-hidden print:max-h-none print:shadow-none print:ring-0"
      >
        {/* Fixed Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Visit Summary
              </h2>
              <p className="text-xs text-slate-500">
                Patient consultation overview
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-full bg-slate-100 p-1.5 text-slate-500 hover:bg-slate-200 cursor-pointer print:hidden"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs print:overflow-visible">
          {/* 1. Visit Information (Light Blue) */}
          <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <span className="text-[10px] font-semibold text-sky-700 block">
                Visit Date
              </span>
              <span className="font-bold text-slate-900">
                {appointment.date}
              </span>
            </div>
            <div>
              <span className="text-[10px] font-semibold text-sky-700 block">
                Visit Type
              </span>
              <span className="font-bold text-slate-900">
                {appointment.visitType} ({appointment.mode})
              </span>
            </div>
            <div>
              <span className="text-[10px] font-semibold text-sky-700 block">
                Attending Doctor
              </span>
              <span className="font-bold text-slate-900">
                {DOCTOR_PROFILE.name}
              </span>
            </div>
            <div>
              <span className="text-[10px] font-semibold text-sky-700 block">
                Department
              </span>
              <span className="font-bold text-slate-900">Pulmonology</span>
            </div>
          </div>

          {/* 2. Visit Summary History */}
          <div className="rounded-2xl border border-slate-200/80 p-4 space-y-2.5">
            <div className="font-bold text-slate-800">
              Visit Summary History
            </div>
            <div className="space-y-2">
              {PULMONOLOGY_HISTORY.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start justify-between gap-3 rounded-xl bg-slate-50/70 p-3 border border-slate-100"
                >
                  <div className="flex items-start gap-2.5">
                    <Stethoscope className="h-4 w-4 text-teal-600 mt-0.5 shrink-0" />
                    <div>
                      <div className="font-bold text-slate-800">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {item.desc}
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-slate-400 shrink-0">
                    {item.date}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Clinical Context (Light Blue) */}
          <div className="rounded-2xl bg-sky-50/80 border border-sky-200 p-4 space-y-1.5">
            <div className="font-bold text-sky-900">Clinical Context</div>
            <p className="text-sky-900 leading-relaxed">
              <span className="font-semibold">Complaint:</span>{' '}
              {appointment.respiratoryComplaint}.{' '}
              <span className="font-semibold">Symptoms:</span>{' '}
              {appointment.symptoms.join(', ')}. SpO2 96% on room air; mild
              expiratory wheeze on auscultation.
            </p>
          </div>

          {/* 4. Assessment (Light Green) & 5. Plan & Next Steps (Light Purple) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 space-y-1.5">
              <div className="font-bold text-emerald-900">Assessment</div>
              <p className="text-emerald-900 leading-relaxed">
                Patient shows steady respiratory improvement with controller
                inhaler therapy. Airway inflammation is controlled with no
                signs of acute respiratory distress.
              </p>
            </div>

            <div className="rounded-2xl bg-purple-50 border border-purple-200 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-purple-900">
                  Plan &amp; Next Steps
                </span>
                <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-[10px] font-bold text-purple-700">
                  Follow-up Scheduled
                </span>
              </div>
              <div className="space-y-1 text-purple-900">
                <div className="flex items-center gap-1.5 font-semibold">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Next Consultation: 22 Dec 2026 • 10:00 AM</span>
                </div>
                <p>
                  Continue Budesonide/Formoterol MDI, repeat Spirometry &amp;
                  CRP review, and maintain daily peak flow log.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Fixed Footer */}
        <div className="px-5 py-3.5 border-t border-slate-100 bg-slate-50/70 flex flex-wrap items-center justify-between gap-2 text-xs shrink-0 print:hidden">
          <span className="font-bold text-slate-700">
            {appointment.patientName} ({appointment.patientId})
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-50 px-3.5 py-2 font-semibold text-sky-700 hover:bg-sky-100 cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print Summary</span>
            </button>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 font-semibold text-white hover:bg-teal-700 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PDF</span>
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
