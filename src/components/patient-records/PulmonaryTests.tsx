import React from 'react';
import { Wind } from 'lucide-react';
import type { PatientRecord } from '../../data/pulmonologyRecordsData';

interface PulmonaryTestsProps {
  tests: PatientRecord['pulmonaryTests'];
}

export const PulmonaryTests: React.FC<PulmonaryTestsProps> = ({ tests }) => {
  const rows = [
    { label: 'Pulmonary Function Test', value: tests.pftSummary },
    { label: 'Spirometry', value: tests.spirometry },
    { label: 'FEV1', value: tests.fev1 },
    { label: 'FVC', value: tests.fvc },
    { label: 'FEV1 / FVC Ratio', value: tests.fev1FvcRatio },
    { label: 'Peak Expiratory Flow (PEF)', value: tests.pef },
    { label: 'Six-Minute Walk Test', value: tests.sixMinWalkTest },
  ];

  return (
    <div className="rounded-2xl bg-white p-5 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100">
      <div className="flex items-center gap-2 mb-4">
        <Wind className="h-4.5 w-4.5 text-teal-600" />
        <h3 className="text-sm font-bold text-slate-800">
          Pulmonary Function &amp; Respiratory Tests (Demo Data)
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        {rows.map((r) => (
          <div
            key={r.label}
            className="rounded-xl bg-slate-50 p-3 border border-slate-100"
          >
            <div className="text-[11px] font-semibold text-slate-500">
              {r.label}
            </div>
            <div className="mt-1 font-bold text-slate-800">{r.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
