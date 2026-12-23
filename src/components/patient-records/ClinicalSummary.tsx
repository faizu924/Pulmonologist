import React from 'react';
import { ClipboardList } from 'lucide-react';
import type { PatientRecord } from '../../data/pulmonologyRecordsData';

interface ClinicalSummaryProps {
  summary: PatientRecord['clinicalSummary'];
}

export const ClinicalSummary: React.FC<ClinicalSummaryProps> = ({ summary }) => {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 flex flex-col justify-between">
      <div className="flex items-center gap-2 pb-2.5 border-b border-slate-100">
        <ClipboardList className="h-4 w-4 text-cyan-600" />
        <h3 className="text-sm font-bold text-slate-800">Clinical Summary</h3>
      </div>

      <div className="mt-3 space-y-2.5 text-xs">
        <div className="flex justify-between">
          <span className="text-slate-500">Primary Diagnosis</span>
          <span className="font-bold text-slate-800">
            {summary.primaryDiagnosis}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">Main Complaint</span>
          <span className="font-semibold text-slate-700">
            {summary.mainComplaint}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">Last Visit</span>
          <span className="font-semibold text-slate-700">
            {summary.lastVisit}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">Next Follow-up</span>
          <span className="font-semibold text-cyan-700">
            {summary.nextFollowUp}
          </span>
        </div>
        <div className="flex justify-between items-center pt-1">
          <span className="text-slate-500">Status</span>
          <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200">
            {summary.status}
          </span>
        </div>
      </div>
    </div>
  );
};
