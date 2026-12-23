import React from 'react';
import { Pill } from 'lucide-react';
import type { PatientRecord } from '../../data/pulmonologyRecordsData';

interface TreatmentPlanProps {
  plan: PatientRecord['treatmentPlan'];
}

export const TreatmentPlan: React.FC<TreatmentPlanProps> = ({ plan }) => {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 space-y-4">
      <div className="flex items-center gap-2">
        <Pill className="h-4.5 w-4.5 text-teal-600" />
        <h3 className="text-sm font-bold text-slate-800">
          Current Medications &amp; Treatment Plan
        </h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 text-slate-400">
              <th className="py-2 font-semibold">Medication</th>
              <th className="py-2 font-semibold">Dosage</th>
              <th className="py-2 font-semibold">Frequency</th>
              <th className="py-2 font-semibold">Duration</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {plan.medications.map((m) => (
              <tr key={m.name} className="text-slate-700">
                <td className="py-2 font-bold text-slate-800">{m.name}</td>
                <td className="py-2">{m.dosage}</td>
                <td className="py-2">{m.frequency}</td>
                <td className="py-2">{m.duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-2">
        <div className="rounded-xl bg-teal-50/60 p-3 border border-teal-100">
          <div className="font-bold text-teal-800">Treatment Notes</div>
          <p className="mt-1 text-teal-900">{plan.treatmentNotes}</p>
        </div>
        <div className="rounded-xl bg-sky-50/60 p-3 border border-sky-100">
          <div className="font-bold text-sky-800">Follow-up Instructions</div>
          <p className="mt-1 text-sky-900">{plan.followUpInstructions}</p>
        </div>
      </div>
    </div>
  );
};
