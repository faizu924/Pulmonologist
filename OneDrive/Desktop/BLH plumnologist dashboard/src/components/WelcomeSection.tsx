import React, { useEffect, useState } from 'react';
import type { Appointment } from '../types/pulmonology';
import { DOCTOR_PROFILE } from '../data/mockPulmonologyData';

interface WelcomeSectionProps {
  appointments: Appointment[];
  onSelectAppointment: (apt: Appointment) => void;
}

export const WelcomeSection: React.FC<WelcomeSectionProps> = ({
  appointments,
  onSelectAppointment,
}) => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = now.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const formattedTime = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const currentPatient =
    appointments.find((a) => a.status === 'In Consultation') ||
    appointments.find((a) => a.status === 'Checked In');
  const nextPatient = appointments.find(
    (a) => a.status === 'Scheduled' && a.id !== currentPatient?.id
  );
  const waitingCount = appointments.filter(
    (a) => a.status === 'Checked In' || a.status === 'Scheduled'
  ).length;

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 items-center gap-4 py-1">
      {/* Left: Date/Time + Good Morning */}
      <div className="lg:col-span-3">
        <div className="flex items-center gap-2 text-sm font-bold text-rose-900/60">
          <span>{formattedDate}</span>
          <span className="text-xs font-semibold text-slate-400">
            {formattedTime}
          </span>
        </div>
        <h1 className="mt-0.5 text-lg font-bold text-slate-700">
          Good Morning, {DOCTOR_PROFILE.name}
        </h1>
      </div>

      {/* Center: Clean White Pill Card with Current Patient, Next Patient, Waiting Patients on one line */}
      <div className="lg:col-span-7 flex justify-center">
        <div className="flex flex-nowrap items-center justify-center gap-5 rounded-full bg-white px-6 py-2.5 shadow-[0_2px_16px_rgba(15,23,42,0.05)] border border-slate-100 whitespace-nowrap">
        {/* Current Patient */}
        <div
          onClick={() => currentPatient && onSelectAppointment(currentPatient)}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <span className="text-xs font-semibold text-sky-500">
            Current patient :
          </span>
          {currentPatient ? (
            <div className="leading-tight">
              <div className="text-xs font-bold text-slate-800 group-hover:text-teal-600">
                {currentPatient.patientName}
              </div>
              <div className="text-[11px] text-slate-400 truncate max-w-[140px]">
                {currentPatient.respiratoryComplaint}
              </div>
            </div>
          ) : (
            <span className="text-xs text-slate-400">None</span>
          )}
        </div>

        <div className="hidden sm:block h-6 w-px bg-slate-100" />

        {/* Next Patient */}
        <div
          onClick={() => nextPatient && onSelectAppointment(nextPatient)}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <span className="text-xs font-semibold text-pink-500">
            Next patient :
          </span>
          {nextPatient ? (
            <div className="leading-tight">
              <div className="text-xs font-bold text-slate-800 group-hover:text-teal-600">
                {nextPatient.patientName}
              </div>
              <div className="text-[11px] text-slate-400 truncate max-w-[140px]">
                {nextPatient.respiratoryComplaint}
              </div>
            </div>
          ) : (
            <span className="text-xs text-slate-400">Queue clear</span>
          )}
        </div>

        <div className="hidden sm:block h-6 w-px bg-slate-100" />

        {/* Waiting Patients */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-700">
            Waiting Patients :
          </span>
          <span className="text-sm font-bold text-rose-500">
            {waitingCount}+
          </span>
        </div>
        </div>
      </div>

      {/* Right: Doctor Mini Badge (always right-aligned) */}
      <div className="flex lg:col-span-2 justify-end">
        <div className="flex items-center gap-2.5 rounded-2xl bg-white px-4 py-2 shadow-[0_2px_12px_rgba(15,23,42,0.04)] border border-slate-100">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-50 text-sky-600 text-xs font-bold">
            🫁
          </span>
          <div className="leading-tight">
            <div className="text-xs font-bold text-slate-800">
              {DOCTOR_PROFILE.name}
            </div>
            <div className="text-[10px] font-medium text-slate-500">
              Pulmonologist
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
