import React from 'react';
import { FileText, Eye } from 'lucide-react';
import type { PatientRecord } from '../../data/pulmonologyRecordsData';

interface RecentReportsProps {
  reports: PatientRecord['reports'];
  onPreviewReport: (report: PatientRecord['reports'][number]) => void;
}

export const RecentReports: React.FC<RecentReportsProps> = ({
  reports,
  onPreviewReport,
}) => {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100">
      <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
        <h3 className="text-sm font-bold text-slate-800">Recent Reports</h3>
      </div>

      <div className="mt-3 space-y-2.5">
        {reports.map((rep) => (
          <div
            key={rep.id}
            className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/70 p-2.5"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-sky-600 shrink-0">
                <FileText className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-slate-800 truncate">
                  {rep.title}
                </div>
                <div className="text-[11px] text-slate-500">{rep.date}</div>
              </div>
            </div>

            <button
              onClick={() => onPreviewReport(rep)}
              className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-cyan-700 ring-1 ring-slate-200 hover:bg-cyan-50 cursor-pointer shrink-0"
            >
              <Eye className="h-3 w-3" />
              <span>View</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
