import React from 'react';
import type { PatientRecord } from '../../data/pulmonologyRecordsData';

interface SymptomsProps {
  symptoms: PatientRecord['symptoms'];
}

export const Symptoms: React.FC<SymptomsProps> = ({ symptoms }) => {
  const items = [
    { label: 'Persistent Cough', value: symptoms.persistentCough ? 'Yes' : 'No' },
    { label: 'Breathlessness', value: symptoms.breathlessness },
    { label: 'Wheezing', value: symptoms.wheezing ? 'Present' : 'Absent' },
    { label: 'Chest Pain', value: symptoms.chestPain ? 'Present' : 'Absent' },
    { label: 'Fever', value: symptoms.fever ? 'Present' : 'Absent' },
    { label: 'Sputum Production', value: symptoms.sputumProduction },
    { label: 'Symptom Duration', value: symptoms.duration },
  ];

  return (
    <div className="rounded-2xl bg-white p-5 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100">
      <h3 className="text-sm font-bold text-slate-800 mb-4">
        Respiratory Symptoms Assessment
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
        {items.map((it) => (
          <div
            key={it.label}
            className="rounded-xl bg-slate-50 p-3 border border-slate-100"
          >
            <div className="text-[11px] font-semibold text-slate-500">
              {it.label}
            </div>
            <div className="mt-1 font-bold text-slate-800">{it.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
