import React from 'react';
import { X, AlertTriangle, Info, ShieldAlert } from 'lucide-react';
import type { Appointment } from '../types/pulmonology';

export interface HigherAlertItem {
  id: string;
  title: string;
  severity: 'High' | 'Warning' | 'Info';
  description: string;
  detectedAt: string;
  clinicalSignificance: string;
  recommendedActions: string[];
}

interface HigherAlertModalProps {
  alert: HigherAlertItem | null;
  appointment: Appointment;
  onClose: () => void;
}

export const HigherAlertModal: React.FC<HigherAlertModalProps> = ({
  alert,
  appointment,
  onClose,
}) => {
  if (!alert) return null;

  const severityStyles = {
    High: {
      badge: 'bg-rose-100 text-rose-700 ring-1 ring-rose-200',
      iconBg: 'bg-rose-100 text-rose-600',
      icon: <ShieldAlert className="h-5 w-5" />,
    },
    Warning: {
      badge: 'bg-amber-100 text-amber-800 ring-1 ring-amber-200',
      iconBg: 'bg-amber-100 text-amber-600',
      icon: <AlertTriangle className="h-5 w-5" />,
    },
    Info: {
      badge: 'bg-sky-100 text-sky-700 ring-1 ring-sky-200',
      iconBg: 'bg-sky-100 text-sky-600',
      icon: <Info className="h-5 w-5" />,
    },
  }[alert.severity];

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 backdrop-blur-xs p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-3xl bg-white shadow-2xl ring-1 ring-slate-200 flex flex-col max-h-[90vh] overflow-hidden"
      >
        {/* Fixed Header */}
        <div className="p-5 border-b border-slate-100 flex items-start justify-between gap-3 shrink-0">
          <div className="flex items-start gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl shrink-0 ${severityStyles.iconBg}`}
            >
              {severityStyles.icon}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-bold text-slate-900">
                  {alert.title}
                </h2>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${severityStyles.badge}`}
                >
                  {alert.severity} Priority
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-600">{alert.description}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-full bg-slate-100 p-1.5 text-slate-500 hover:bg-slate-200 cursor-pointer shrink-0"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
          {/* Patient Info Card */}
          <div className="rounded-2xl bg-slate-50 p-3.5 border border-slate-200/70 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <span className="text-[10px] text-slate-400 block">
                Patient Name
              </span>
              <span className="font-bold text-slate-800">
                {appointment.patientName}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">
                UHID / MRN
              </span>
              <span className="font-bold text-slate-800">
                {appointment.patientId}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">Age</span>
              <span className="font-bold text-slate-800">
                {appointment.age} Years
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">
                Detected Date &amp; Time
              </span>
              <span className="font-bold text-slate-800">
                {alert.detectedAt}
              </span>
            </div>
          </div>

          {/* Clinical Significance (Light Blue) */}
          <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4 space-y-1.5">
            <div className="font-bold text-sky-900">Clinical Significance</div>
            <p className="text-sky-800 leading-relaxed">
              {alert.clinicalSignificance}
            </p>
          </div>

          {/* Recommended Actions (Light Green) */}
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 space-y-1.5">
            <div className="font-bold text-emerald-900">
              Recommended Actions
            </div>
            <ul className="space-y-1 text-emerald-800 list-disc list-inside">
              {alert.recommendedActions.map((act) => (
                <li key={act}>{act}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Fixed Footer */}
        <div className="px-5 py-3.5 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between text-[11px] shrink-0">
          <span className="text-slate-500">
            BloomLife Hospital • Confidential Clinical Record
          </span>
          <button
            onClick={onClose}
            className="rounded-xl bg-slate-200 px-4 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-300 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
