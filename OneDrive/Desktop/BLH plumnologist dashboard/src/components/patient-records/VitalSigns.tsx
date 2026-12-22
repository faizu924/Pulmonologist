import React from 'react';
import { Activity, Wind, HeartPulse, Thermometer } from 'lucide-react';
import type { PatientRecord } from '../../data/pulmonologyRecordsData';

interface VitalSignsProps {
  vitals: PatientRecord['vitals'];
  onViewTrends: () => void;
}

export const VitalSigns: React.FC<VitalSignsProps> = ({
  vitals,
  onViewTrends,
}) => {
  const miniCards = [
    {
      label: 'SpO2',
      value: vitals.spo2,
      icon: <Activity className="h-4 w-4 text-teal-600" />,
      bg: 'bg-teal-50/70 border-teal-100',
    },
    {
      label: 'Respiratory Rate',
      value: vitals.respiratoryRate,
      icon: <Wind className="h-4 w-4 text-sky-600" />,
      bg: 'bg-sky-50/70 border-sky-100',
    },
    {
      label: 'Heart Rate',
      value: vitals.heartRate,
      icon: <HeartPulse className="h-4 w-4 text-rose-500" />,
      bg: 'bg-rose-50/70 border-rose-100',
    },
    {
      label: 'Temperature',
      value: vitals.temperature,
      icon: <Thermometer className="h-4 w-4 text-amber-500" />,
      bg: 'bg-amber-50/70 border-amber-100',
    },
  ];

  return (
    <div className="rounded-2xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 flex flex-col justify-between">
      <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
        <h3 className="text-sm font-bold text-slate-800">
          Vital Signs <span className="text-slate-400 font-medium">(Latest)</span>
        </h3>
        <button
          onClick={onViewTrends}
          className="text-[11px] font-semibold text-cyan-600 hover:underline cursor-pointer"
        >
          View Trends
        </button>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5">
        {miniCards.map((m) => (
          <div
            key={m.label}
            className={`rounded-xl border p-2.5 flex items-center justify-between ${m.bg}`}
          >
            <div>
              <div className="text-[10px] font-semibold text-slate-500">
                {m.label}
              </div>
              <div className="mt-0.5 text-sm font-extrabold text-slate-800">
                {m.value}
              </div>
            </div>
            {m.icon}
          </div>
        ))}
      </div>
    </div>
  );
};
