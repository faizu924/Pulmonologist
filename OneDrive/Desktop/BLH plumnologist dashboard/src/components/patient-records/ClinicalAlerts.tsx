import React from 'react';
import { AlertTriangle } from 'lucide-react';
import type { PatientRecord } from '../../data/pulmonologyRecordsData';

interface ClinicalAlertsProps {
  alerts: PatientRecord['alerts'];
}

export const ClinicalAlerts: React.FC<ClinicalAlertsProps> = ({ alerts }) => {
  const priorityStyle = (p: 'High' | 'Medium' | 'Low') => {
    switch (p) {
      case 'High':
        return 'bg-rose-50 border-rose-200 text-rose-900';
      case 'Medium':
        return 'bg-amber-50 border-amber-200 text-amber-900';
      case 'Low':
        return 'bg-sky-50 border-sky-200 text-sky-900';
    }
  };

  return (
    <div className="rounded-2xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100">
      <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
        <h3 className="text-sm font-bold text-slate-800">Clinical Alerts</h3>
      </div>

      <div className="mt-3 space-y-2.5">
        {alerts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 py-6 text-center text-xs text-slate-400">
            No active clinical alerts
          </div>
        ) : (
          alerts.map((al) => (
            <div
              key={al.id}
              className={`rounded-xl border p-2.5 text-xs ${priorityStyle(
                al.priority
              )}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 font-bold">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                  {al.title}
                </span>
                <span className="rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-bold">
                  {al.priority}
                </span>
              </div>
              <div className="mt-1 text-[10px] opacity-80">{al.recordedAt}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
