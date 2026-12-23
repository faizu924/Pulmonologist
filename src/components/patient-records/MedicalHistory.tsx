import React from 'react';
import { Cigarette, ShieldAlert, History, Users } from 'lucide-react';
import type { PatientRecord } from '../../data/pulmonologyRecordsData';

interface MedicalHistoryProps {
  history: PatientRecord['medicalHistory'];
}

export const MedicalHistory: React.FC<MedicalHistoryProps> = ({ history }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="rounded-2xl bg-white p-5 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-800 mb-3">
          <History className="h-4 w-4 text-cyan-600" />
          <span>Previous Respiratory Diseases</span>
        </div>
        <ul className="space-y-1.5 text-xs text-slate-700 list-disc list-inside">
          {history.previousDiseases.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl bg-white p-5 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
          <Cigarette className="h-4 w-4 text-amber-600" />
          <span>Smoking History</span>
        </div>
        <p className="text-xs text-slate-700">{history.smokingHistory}</p>

        <div className="pt-2 border-t border-slate-100">
          <div className="flex items-center gap-2 text-xs font-bold text-rose-700 mb-1.5">
            <ShieldAlert className="h-4 w-4" />
            <span>Allergies</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {history.allergies.map((a) => (
              <span
                key={a}
                className="rounded-lg bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-700 ring-1 ring-rose-200"
              >
                {a}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-5 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-800 mb-2">
          <Users className="h-4 w-4 text-teal-600" />
          <span>Family Medical History</span>
        </div>
        <p className="text-xs text-slate-700">{history.familyHistory}</p>
      </div>

      <div className="rounded-2xl bg-white p-5 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100">
        <div className="text-sm font-bold text-slate-800 mb-2">
          Previous Hospital Admissions
        </div>
        <p className="text-xs text-slate-700">{history.previousAdmissions}</p>
      </div>
    </div>
  );
};
