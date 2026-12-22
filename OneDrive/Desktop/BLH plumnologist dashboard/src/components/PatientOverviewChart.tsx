import React, { useState } from 'react';
import { BarChart3 } from 'lucide-react';
import {
  CONDITION_DISTRIBUTION,
  MONTHLY_CONSULTATION_TRENDS,
} from '../data/mockPulmonologyData';

type ChartMetric = 'consultations' | 'newPatients' | 'followUps';

export const PatientOverviewChart: React.FC = () => {
  const [metric, setMetric] = useState<ChartMetric>('consultations');

  const maxVal = Math.max(
    ...MONTHLY_CONSULTATION_TRENDS.map((m) => m[metric])
  );

  const totalConsults = MONTHLY_CONSULTATION_TRENDS.reduce(
    (acc, m) => acc + m.consultations,
    0
  );
  const totalNew = MONTHLY_CONSULTATION_TRENDS.reduce(
    (acc, m) => acc + m.newPatients,
    0
  );
  const totalFollowUps = MONTHLY_CONSULTATION_TRENDS.reduce(
    (acc, m) => acc + m.followUps,
    0
  );

  const totalConditions = CONDITION_DISTRIBUTION.reduce(
    (acc, c) => acc + c.count,
    0
  );

  return (
    <div className="rounded-2xl bg-white p-5 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-4.5 w-4.5 text-teal-600" />
          <div>
            <h2 className="text-base font-bold text-slate-800">
              Patient Overview &amp; Respiratory Trends
            </h2>
            <p className="text-xs text-slate-500">
              6-month consultation volume &amp; condition distribution
            </p>
          </div>
        </div>

        <div className="inline-flex rounded-xl bg-slate-100 p-1">
          {[
            { key: 'consultations', label: 'Total' },
            { key: 'newPatients', label: 'New' },
            { key: 'followUps', label: 'Follow-ups' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setMetric(tab.key as ChartMetric)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
                metric === tab.key
                  ? 'bg-white text-sky-700 shadow-2xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="mt-4 grid grid-cols-3 gap-2.5">
        <div className="rounded-xl bg-sky-50/70 p-3 border border-sky-100">
          <div className="text-[11px] font-medium text-sky-700">
            Total Consultations
          </div>
          <div className="mt-0.5 text-xl font-bold text-slate-800">
            {totalConsults}
          </div>
        </div>
        <div className="rounded-xl bg-teal-50/70 p-3 border border-teal-100">
          <div className="text-[11px] font-medium text-teal-700">
            New Patients
          </div>
          <div className="mt-0.5 text-xl font-bold text-slate-800">
            {totalNew}
          </div>
        </div>
        <div className="rounded-xl bg-emerald-50/70 p-3 border border-emerald-100">
          <div className="text-[11px] font-medium text-emerald-700">
            Follow-up Patients
          </div>
          <div className="mt-0.5 text-xl font-bold text-slate-800">
            {totalFollowUps}
          </div>
        </div>
      </div>

      {/* Interactive Bar Chart */}
      <div className="mt-5">
        <div className="flex items-end justify-between gap-2 h-40 pt-4 px-2 border-b border-slate-100">
          {MONTHLY_CONSULTATION_TRENDS.map((item) => {
            const val = item[metric];
            const heightPct = Math.round((val / maxVal) * 100);
            return (
              <div
                key={item.month}
                className="group flex flex-1 flex-col items-center gap-1.5 h-full justify-end"
              >
                <span className="text-[10px] font-bold text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">
                  {val}
                </span>
                <div
                  style={{ height: `${heightPct}%` }}
                  className="w-full max-w-[36px] rounded-t-lg bg-gradient-to-t from-teal-500 to-sky-400 group-hover:from-teal-600 group-hover:to-sky-500 transition-all duration-300"
                  title={`${item.month}: ${val}`}
                />
              </div>
            );
          })}
        </div>
        <div className="mt-1.5 flex justify-between px-2 text-[11px] font-semibold text-slate-500">
          {MONTHLY_CONSULTATION_TRENDS.map((item) => (
            <span key={item.month} className="flex-1 text-center">
              {item.month}
            </span>
          ))}
        </div>
      </div>

      {/* Respiratory Condition Distribution */}
      <div className="mt-5 pt-4 border-t border-slate-100">
        <div className="text-xs font-bold text-slate-700 mb-2.5">
          Respiratory Condition Distribution
        </div>
        <div className="space-y-2">
          {CONDITION_DISTRIBUTION.map((c) => {
            const pct = Math.round((c.count / totalConditions) * 100);
            return (
              <div key={c.condition} className="text-xs">
                <div className="flex justify-between mb-1">
                  <span className="font-medium text-slate-600">
                    {c.condition}
                  </span>
                  <span className="font-bold text-slate-700">
                    {c.count} ({pct}%)
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${pct}%`, backgroundColor: c.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
