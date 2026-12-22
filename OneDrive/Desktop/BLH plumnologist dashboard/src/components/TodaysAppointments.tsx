import React, { useState } from 'react';
import type { Appointment } from '../types/pulmonology';

interface TodaysAppointmentsProps {
  appointments: Appointment[];
  selectedDate: string;
  selectedAppointmentId?: string;
  onSelectAppointment: (apt: Appointment) => void;
}

export const TodaysAppointments: React.FC<TodaysAppointmentsProps> = ({
  appointments,
  selectedDate,
  selectedAppointmentId,
  onSelectAppointment,
}) => {
  const [filterType, setFilterType] = useState<string>('All');
  const [showAll, setShowAll] = useState(false);

  const dateAppointments = appointments.filter((a) => a.date === selectedDate);

  const counters = [
    {
      label: 'New Patients',
      count: String(
        dateAppointments.filter((a) => a.visitType === 'New Patient').length
      ).padStart(2, '0'),
      barColor: 'bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.7)]',
      glowHover: 'hover:shadow-[0_0_18px_rgba(99,102,241,0.18)]',
      barWidth: 'w-1/2',
    },
    {
      label: 'Follow ups',
      count: String(
        dateAppointments.filter((a) => a.visitType === 'Follow-up').length
      ).padStart(2, '0'),
      barColor: 'bg-teal-400 shadow-[0_0_10px_rgba(45,212,191,0.75)]',
      glowHover: 'hover:shadow-[0_0_18px_rgba(45,212,191,0.2)]',
      barWidth: 'w-3/5',
    },
    {
      label: 'Referred',
      count: String(
        dateAppointments.filter((a) => a.visitType === 'Referred').length
      ).padStart(2, '0'),
      barColor: 'bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.75)]',
      glowHover: 'hover:shadow-[0_0_18px_rgba(251,191,36,0.2)]',
      barWidth: 'w-2/5',
    },
    {
      label: 'Online / Onsite',
      count: `${String(
        dateAppointments.filter((a) => a.mode === 'Online').length
      ).padStart(2, '0')}/${String(
        dateAppointments.filter((a) => a.mode === 'Onsite').length
      ).padStart(2, '0')}`,
      barColor: 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.75)]',
      glowHover: 'hover:shadow-[0_0_18px_rgba(16,185,129,0.2)]',
      barWidth: 'w-3/4',
    },
    {
      label: 'IP Patients',
      count: String(
        dateAppointments.filter((a) => a.mode === 'IP').length
      ).padStart(2, '0'),
      barColor: 'bg-pink-500 shadow-[0_0_10px_rgba(236,72,153,0.75)]',
      glowHover: 'hover:shadow-[0_0_18px_rgba(236,72,153,0.2)]',
      barWidth: 'w-2/3',
    },
  ];

  const filtered = dateAppointments.filter((apt) => {
    if (filterType === 'All') return true;
    if (filterType === 'Online / Onsite')
      return apt.mode === 'Online' || apt.mode === 'Onsite';
    if (filterType === 'IP Patients') return apt.mode === 'IP';
    if (filterType === 'New Patients') return apt.visitType === 'New Patient';
    if (filterType === 'Follow ups') return apt.visitType === 'Follow-up';
    if (filterType === 'Referred') return apt.visitType === 'Referred';
    return true;
  });

  const priorityPill = (priority: Appointment['priority']) => {
    switch (priority) {
      case 'High':
        return 'bg-rose-100 text-rose-700 border border-rose-200';
      case 'Medium':
        return 'bg-amber-100 text-amber-700 border border-amber-200';
      case 'Low':
        return 'bg-emerald-100 text-emerald-700 border border-emerald-200';
    }
  };

  return (
    <div className="rounded-3xl bg-white p-5 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-slate-800">
          Today&apos;s Appointments
        </h2>
        <button
          onClick={() => {
            setFilterType('All');
            setShowAll((prev) => !prev);
          }}
          className="text-xs font-semibold text-slate-500 hover:text-teal-600 cursor-pointer"
        >
          {showAll ? 'Show 5' : 'View all >'}
        </button>
      </div>

      {/* 5 Counter Cards with Bottom Progress Bars */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-3">
        {counters.map((c) => {
          const active = filterType === c.label;
          return (
            <button
              key={c.label}
              onClick={() =>
                setFilterType((prev) => (prev === c.label ? 'All' : c.label))
              }
              className={`rounded-2xl border bg-white p-3 text-left transition-all cursor-pointer ${
                c.glowHover
              } ${
                active
                  ? 'border-teal-400 ring-2 ring-teal-100 shadow-sm'
                  : 'border-slate-100 hover:border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-600">
                  {c.label}
                </span>
                <span className="text-xs font-bold text-slate-800">
                  {c.count}
                </span>
              </div>
              <div className="mt-2.5 h-1 w-full rounded-full bg-slate-100 overflow-hidden">
                <div className={`h-full rounded-full ${c.barColor} ${c.barWidth}`} />
              </div>
            </button>
          );
        })}
      </div>

      {/* Horizontal Row of Vertical Patient Cards */}
      <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
        {filtered.length === 0 ? (
          <div className="col-span-full rounded-2xl border border-dashed border-slate-200 py-10 text-center text-xs text-slate-400">
            No appointments scheduled for {selectedDate}
            {filterType !== 'All' ? ` in "${filterType}"` : ''}.
          </div>
        ) : (
          (showAll ? filtered : filtered.slice(0, 5)).map((apt) => {
            const isSelected = apt.id === selectedAppointmentId;
            return (
              <div
                key={apt.id}
                onClick={() => onSelectAppointment(apt)}
                className="flex flex-col items-center cursor-pointer group"
              >
                {/* Priority Pill ABOVE the card */}
                <div className="h-6 flex items-center justify-center mb-1.5">
                  <span
                    className={`rounded-full px-3.5 py-0.5 text-[10px] font-bold shadow-xs ${priorityPill(
                      apt.priority
                    )}`}
                  >
                    {apt.priority}
                  </span>
                </div>

                <div
                  className={`w-full rounded-2xl border px-3 py-4 text-center transition-all ${
                    isSelected
                      ? 'bg-sky-100/80 border-sky-300 shadow-sm'
                      : 'bg-white border-slate-100 shadow-[0_2px_10px_rgba(15,23,42,0.03)] group-hover:border-teal-200 group-hover:shadow-md'
                  }`}
                >
                  <img
                    src={apt.patientPhoto}
                    alt={apt.patientName}
                    className="mx-auto h-14 w-14 rounded-full object-cover ring-2 ring-white shadow-2xs"
                  />

                  <h3 className="mt-3 text-xs font-bold text-slate-800 truncate group-hover:text-teal-700">
                    {apt.patientName}
                  </h3>
                  <p
                    className={`mt-0.5 text-[11px] font-medium truncate ${
                      isSelected ? 'text-sky-600' : 'text-slate-500'
                    }`}
                  >
                    {apt.respiratoryComplaint}
                  </p>
                  <p className="mt-1 text-[10px] text-slate-400">
                    Age : {apt.age}/ {apt.gender}
                  </p>
                  <p className="text-[10px] text-slate-400 truncate">
                    {apt.patientId}
                  </p>
                </div>

                {/* Time below card */}
                <span className="mt-2 text-[11px] font-semibold text-slate-600">
                  {apt.status === 'In Consultation' ? 'Ongoing' : apt.time}
                </span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
