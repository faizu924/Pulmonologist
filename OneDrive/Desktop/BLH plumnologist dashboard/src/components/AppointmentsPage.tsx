import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import type { Appointment, AppointmentStatus } from '../types/pulmonology';

interface AppointmentsPageProps {
  appointments: Appointment[];
  onUpdateStatus: (appointmentId: string, status: AppointmentStatus) => void;
  onStartConsultation: (appointment: Appointment) => void;
  onOpenEmr: (appointment: Appointment) => void;
}

export const AppointmentsPage: React.FC<AppointmentsPageProps> = ({
  appointments,
  onUpdateStatus,
  onStartConsultation,
  onOpenEmr,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All Status');
  const [selectedId, setSelectedId] = useState<string | null>(
    appointments[0]?.id ?? null
  );

  const filtered = appointments.filter((apt) => {
    const matchesSearch =
      apt.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.patientId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.respiratoryComplaint.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;
    if (statusFilter === 'All Status') return true;
    return apt.status === statusFilter;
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
    <div className="space-y-4">
      <h1 className="text-xl font-bold text-slate-800">Appointments List</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Sidebar: Numbered Patient List */}
        <div className="lg:col-span-3 rounded-3xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100">
          <h2 className="text-sm font-bold text-slate-800 mb-3">
            Patient List
          </h2>
          <div className="space-y-2 max-h-[640px] overflow-y-auto pr-1">
            {filtered.map((apt, idx) => {
              const isSelected = apt.id === selectedId;
              return (
                <button
                  key={apt.id}
                  onClick={() => setSelectedId(apt.id)}
                  className={`w-full flex items-center gap-3 rounded-2xl p-2.5 text-left transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-emerald-50 border-emerald-300 shadow-2xs'
                      : 'bg-slate-50/60 border-slate-100 hover:bg-slate-100/70'
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold shrink-0 ${
                      isSelected
                        ? 'bg-emerald-500 text-white'
                        : 'bg-white text-slate-600 ring-1 ring-slate-200'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-800 truncate">
                      {apt.patientName}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">
                      {apt.respiratoryComplaint}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Main Area: Search + Status Filter + Cards Grid */}
        <div className="lg:col-span-9 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search patient..."
                className="w-full rounded-2xl border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-xs text-slate-700 focus:border-teal-500 focus:outline-none shadow-2xs"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-none shadow-2xs cursor-pointer"
            >
              <option>All Status</option>
              <option>Scheduled</option>
              <option>Checked In</option>
              <option>In Consultation</option>
              <option>Completed</option>
              <option>Not Arrived</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((apt) => {
              const isExpanded = apt.id === selectedId;
              if (isExpanded) {
                return (
                  <div
                    key={apt.id}
                    onClick={() => onOpenEmr(apt)}
                    className="sm:col-span-2 rounded-3xl bg-white p-5 shadow-lg border border-slate-200 flex flex-col sm:flex-row gap-5 relative cursor-pointer hover:shadow-xl hover:border-teal-200 transition-all"
                  >
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedId(null);
                      }}
                      className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-white hover:bg-slate-700 cursor-pointer"
                      aria-label="Close detail"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>

                    <div className="flex flex-col items-center text-center shrink-0">
                      <img
                        src={apt.patientPhoto}
                        alt={apt.patientName}
                        className="h-32 w-28 rounded-2xl object-cover shadow-xs"
                      />
                      <div className="mt-2 text-xs font-bold text-slate-800">
                        {apt.patientName}
                      </div>
                      <div className="text-[11px] font-semibold text-amber-500">
                        {apt.status}
                      </div>
                    </div>

                    <div className="flex-1 text-xs space-y-1.5 pr-6">
                      <div className="flex items-center gap-2 pb-1.5 border-b border-slate-100">
                        <span className="text-sm font-bold text-slate-800">
                          {apt.patientName}
                        </span>
                        <span className="text-[11px] font-semibold text-amber-500">
                          {apt.status}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-y-1 text-[11px]">
                        <span className="text-slate-500">1. Name</span>
                        <span className="font-semibold text-slate-800">
                          : {apt.patientName}
                        </span>
                        <span className="text-slate-500">
                          2. Appointment date
                        </span>
                        <span className="font-semibold text-slate-800">
                          : {apt.date}
                        </span>
                        <span className="text-slate-500">3. Age</span>
                        <span className="font-semibold text-slate-800">
                          : {apt.age}
                        </span>
                        <span className="text-slate-500">4. Patient visit</span>
                        <span className="font-semibold text-slate-800 truncate">
                          : {apt.respiratoryComplaint}
                        </span>
                        <span className="text-slate-500">5. Status</span>
                        <span className="font-semibold text-slate-800">
                          : {apt.status}
                        </span>
                      </div>

                      <div className="pt-3 flex flex-wrap gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onUpdateStatus(apt.id, 'Completed');
                          }}
                          className="rounded-full bg-emerald-500 px-4 py-1.5 text-[11px] font-bold text-white hover:bg-emerald-600 cursor-pointer"
                        >
                          Complete
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onUpdateStatus(apt.id, 'Not Arrived');
                          }}
                          className="rounded-full bg-rose-100 px-4 py-1.5 text-[11px] font-bold text-rose-600 hover:bg-rose-200 cursor-pointer"
                        >
                          Not Came
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onStartConsultation(apt);
                          }}
                          className="rounded-full bg-sky-500 px-4 py-1.5 text-[11px] font-bold text-white hover:bg-sky-600 cursor-pointer"
                        >
                          Consult
                        </button>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={apt.id}
                  onClick={() => onOpenEmr(apt)}
                  className="flex flex-col items-center cursor-pointer group"
                >
                  <div className="relative w-full rounded-2xl border border-slate-100 bg-white px-3 pt-6 pb-4 text-center shadow-[0_2px_10px_rgba(15,23,42,0.03)] group-hover:border-teal-200 group-hover:shadow-md transition-all">
                    <span
                      className={`absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full px-3.5 py-0.5 text-[10px] font-bold shadow-xs ${priorityPill(
                        apt.priority
                      )}`}
                    >
                      {apt.priority}
                    </span>
                    <img
                      src={apt.patientPhoto}
                      alt={apt.patientName}
                      className="mx-auto h-14 w-14 rounded-full object-cover ring-2 ring-slate-100"
                    />
                    <h3 className="mt-3 text-xs font-bold text-slate-800 truncate">
                      {apt.patientName}
                    </h3>
                    <p className="mt-0.5 text-[11px] font-medium text-slate-500 truncate">
                      {apt.respiratoryComplaint}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      Age : {apt.age}/ {apt.gender}
                    </p>
                    <p className="text-[10px] text-slate-400 truncate">
                      {apt.patientId}
                    </p>
                  </div>
                  <span className="mt-2 text-[11px] font-semibold text-slate-600">
                    {apt.status === 'In Consultation' ? 'Ongoing' : apt.time}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
