import React from 'react';
import { X, FileText } from 'lucide-react';
import type { PatientRecord } from '../../data/pulmonologyRecordsData';

interface ReportPreviewModalProps {
  report: PatientRecord['reports'][number] | null;
  patientName: string;
  onClose: () => void;
}

export const ReportPreviewModal: React.FC<ReportPreviewModalProps> = ({
  report,
  patientName,
  onClose,
}) => {
  if (!report) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px] p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-slate-200 relative"
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer"
          aria-label="Close report preview"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800">
              {report.title}
            </h3>
            <p className="text-xs text-slate-500">
              {patientName} • {report.type} • {report.date}
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-3 text-xs">
          <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
            <div className="font-bold text-slate-700">Clinical Summary</div>
            <p className="mt-1 text-slate-600">{report.summary}</p>
          </div>
          <div className="rounded-xl bg-teal-50/60 p-3 border border-teal-100">
            <div className="font-bold text-teal-800">
              Investigation Findings (Fictional Demo Data)
            </div>
            <p className="mt-1 text-teal-900 font-medium">{report.findings}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
