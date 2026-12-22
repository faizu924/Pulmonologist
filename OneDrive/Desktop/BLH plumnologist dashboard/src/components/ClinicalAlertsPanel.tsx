import React, { useState } from 'react';
import { AlertTriangle, Check, SlidersHorizontal, BellRing } from 'lucide-react';
import type { ClinicalAlert } from '../types/pulmonology';

interface ClinicalAlertsPanelProps {
  alerts: ClinicalAlert[];
  onAcknowledge: (id: string) => void;
  onSelectPatient: (patientId: string) => void;
}

export const ClinicalAlertsPanel: React.FC<ClinicalAlertsPanelProps> = ({
  alerts,
  onAcknowledge,
  onSelectPatient,
}) => {
  const [spo2Threshold, setSpo2Threshold] = useState(90);
  const [rrThreshold, setRrThreshold] = useState(24);
  const [showConfig, setShowConfig] = useState(false);

  return (
    <div className="rounded-2xl bg-white p-5 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <BellRing className="h-4.5 w-4.5 text-rose-500" />
          <div>
            <h2 className="text-base font-bold text-slate-800">
              Respiratory Clinical Alerts
            </h2>
            <p className="text-xs text-slate-500">
              SpO2 &lt; {spo2Threshold}% • RR &gt; {rrThreshold}/min escalation
              active
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowConfig((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-200 cursor-pointer"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span>Thresholds</span>
        </button>
      </div>

      {showConfig && (
        <div className="mt-3 rounded-xl bg-slate-50 p-3.5 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Critical SpO2 Threshold ({spo2Threshold}%)
            </label>
            <input
              type="range"
              min={85}
              max={95}
              value={spo2Threshold}
              onChange={(e) => setSpo2Threshold(Number(e.target.value))}
              className="w-full accent-teal-600"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Tachypnea RR Threshold (&gt; {rrThreshold}/min)
            </label>
            <input
              type="range"
              min={20}
              max={30}
              value={rrThreshold}
              onChange={(e) => setRrThreshold(Number(e.target.value))}
              className="w-full accent-teal-600"
            />
          </div>
        </div>
      )}

      <div className="mt-4 space-y-2.5">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border p-3 text-xs transition-all ${
              alert.acknowledged
                ? 'bg-slate-50/70 border-slate-100 text-slate-500'
                : alert.severity === 'Critical'
                ? 'bg-rose-50/70 border-rose-200 text-rose-900'
                : alert.severity === 'Warning'
                ? 'bg-amber-50/70 border-amber-200 text-amber-900'
                : 'bg-sky-50/70 border-sky-200 text-sky-900'
            }`}
          >
            <div className="flex items-start gap-2.5">
              <AlertTriangle
                className={`h-4 w-4 mt-0.5 shrink-0 ${
                  alert.acknowledged
                    ? 'text-slate-400'
                    : alert.severity === 'Critical'
                    ? 'text-rose-600'
                    : alert.severity === 'Warning'
                    ? 'text-amber-600'
                    : 'text-sky-600'
                }`}
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => onSelectPatient(alert.patientId)}
                    className="font-bold hover:underline cursor-pointer"
                  >
                    {alert.patientName}
                  </button>
                  <span className="rounded-md bg-white/80 px-1.5 py-0.5 text-[10px] font-bold ring-1 ring-black/5">
                    {alert.type}
                  </span>
                  <span className="text-[10px] opacity-75">
                    {alert.timestamp}
                  </span>
                </div>
                <p className="mt-0.5 leading-snug">{alert.message}</p>
              </div>
            </div>

            {!alert.acknowledged ? (
              <button
                onClick={() => onAcknowledge(alert.id)}
                className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-bold text-teal-700 ring-1 ring-teal-200 hover:bg-teal-50 shrink-0 cursor-pointer"
              >
                <Check className="h-3.5 w-3.5" />
                <span>Acknowledge</span>
              </button>
            ) : (
              <span className="text-[11px] font-semibold text-slate-400 shrink-0">
                Acknowledged
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
