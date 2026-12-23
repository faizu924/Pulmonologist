import React from 'react';
import type { PatientRecord } from '../../data/pulmonologyRecordsData';

interface RespiratoryTimelineProps {
  timeline: PatientRecord['timeline'];
  onViewAll: () => void;
}

export const RespiratoryTimeline: React.FC<RespiratoryTimelineProps> = ({
  timeline,
  onViewAll,
}) => {
  const dotColor = (c: PatientRecord['timeline'][number]['color']) => {
    switch (c) {
      case 'cyan':
        return 'bg-cyan-500';
      case 'teal':
        return 'bg-teal-500';
      case 'amber':
        return 'bg-amber-500';
      case 'indigo':
        return 'bg-indigo-500';
    }
  };

  return (
    <div className="rounded-2xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100">
      <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
        <h3 className="text-sm font-bold text-slate-800">
          Respiratory Timeline
        </h3>
        <button
          onClick={onViewAll}
          className="text-[11px] font-semibold text-cyan-600 hover:underline cursor-pointer"
        >
          View All
        </button>
      </div>

      <div className="mt-3 relative pl-4 space-y-3 before:absolute before:left-[5px] before:top-1.5 before:bottom-1.5 before:w-0.5 before:bg-slate-200">
        {timeline.map((item) => (
          <div key={item.id} className="relative">
            <span
              className={`absolute -left-4 top-1 h-2.5 w-2.5 rounded-full ring-2 ring-white ${dotColor(
                item.color
              )}`}
            />
            <div className="text-[10px] font-bold text-slate-400">
              {item.date}
            </div>
            <div className="text-xs font-bold text-slate-800">{item.title}</div>
            <p className="text-[11px] text-slate-500 leading-snug">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
