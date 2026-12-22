import React from 'react';
import {
  X,
  CheckCircle2,
  Play,
  UserX,
  FileText,
  Calendar,
  Clock,
  AlertCircle,
} from 'lucide-react';
import type { Appointment, AppointmentStatus } from '../types/pulmonology';

interface PatientPopupModalProps {
  appointment: Appointment | null;
  onClose: () => void;
  onUpdateStatus: (appointmentId: string, status: AppointmentStatus) => void;
  onStartConsultation: (appointment: Appointment) => void;
  onViewFullProfile: (patientId: string) => void;
}

export const PatientPopupModal: React.FC<PatientPopupModalProps> = ({
  appointment,
  onClose,
  onUpdateStatus,
  onStartConsultation,
  onViewFullProfile,
}) => {
  if (!appointment) return null;

  const statusColor = (status: AppointmentStatus) => {
    switch (status) {
      case 'In Consultation':
        return 'bg-sky-100 text-sky-800 ring-1 ring-sky-200';
      case 'Checked In':
        return 'bg-teal-100 text-teal-800 ring-1 ring-teal-200';
      case 'Completed':
        return 'bg-emerald-100 text-emerald-800 ring-1 ring-emerald-200';
      case 'Not Arrived':
        return 'bg-rose-100 text-rose-800 ring-1 ring-rose-200';
      default:
        return 'bg-slate-100 text-slate-700 ring-1 ring-slate-200';
    }
  };

  const priorityColor = (priority: Appointment['priority']) => {
    switch (priority) {
      case 'High':
        return 'bg-rose-50 text-rose-700 ring-1 ring-rose-200';
      case 'Medium':
        return 'bg-amber-50 text-amber-700 ring-1 ring-amber-200';
      case 'Low':
        return 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200';
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/35 backdrop-blur-[2px] p-4 animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-slate-200/80"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close popup"
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-800 transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* LEFT PANEL */}
          <div className="md:col-span-4 bg-gradient-to-b from-teal-50/90 to-sky-50/60 p-6 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-slate-100">
            <img
              src={appointment.patientPhoto}
              alt={appointment.patientName}
              className="h-28 w-28 rounded-2xl object-cover shadow-md ring-4 ring-white"
            />
            <h3 className="mt-4 text-lg font-bold text-slate-800">
              {appointment.patientName}
            </h3>
            <span className="mt-1 rounded-lg bg-white/80 px-2.5 py-0.5 text-xs font-semibold text-slate-600 shadow-2xs">
              {appointment.patientId}
            </span>

            <div className="mt-4">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                Appointment Status
              </div>
              <span
                className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${statusColor(
                  appointment.status
                )}`}
              >
                {appointment.status}
              </span>
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className="md:col-span-8 p-6">
            <div className="flex items-center justify-between pr-8">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-teal-600">
                  Pulmonology Appointment Details
                </span>
                <h4 className="text-lg font-bold text-slate-800">
                  {appointment.patientName}
                </h4>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${priorityColor(
                  appointment.priority
                )}`}
              >
                {appointment.priority} Priority
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-slate-50 p-2.5">
                <div className="text-[10px] font-semibold text-slate-400">
                  Appointment Date &amp; Time
                </div>
                <div className="mt-0.5 flex items-center gap-1.5 font-semibold text-slate-700">
                  <Calendar className="h-3.5 w-3.5 text-teal-600" />
                  <span>{appointment.date}</span>
                  <span>•</span>
                  <Clock className="h-3.5 w-3.5 text-sky-600" />
                  <span>{appointment.time}</span>
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 p-2.5">
                <div className="text-[10px] font-semibold text-slate-400">
                  Patient Age &amp; ID
                </div>
                <div className="mt-0.5 font-semibold text-slate-700">
                  {appointment.age} yrs ({appointment.gender}) •{' '}
                  {appointment.patientId}
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 p-2.5">
                <div className="text-[10px] font-semibold text-slate-400">
                  Visit Type
                </div>
                <div className="mt-0.5 font-semibold text-slate-700">
                  {appointment.visitType} ({appointment.mode})
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 p-2.5">
                <div className="text-[10px] font-semibold text-slate-400">
                  Status
                </div>
                <div className="mt-0.5 font-semibold text-slate-700">
                  {appointment.status}
                </div>
              </div>
            </div>

            <div className="mt-3 rounded-xl bg-teal-50/50 border border-teal-100 p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-teal-800">
                <AlertCircle className="h-3.5 w-3.5" />
                <span>Main Respiratory Complaint</span>
              </div>
              <p className="mt-1 text-xs font-medium text-slate-700">
                {appointment.respiratoryComplaint}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {appointment.symptoms.map((sym) => (
                  <span
                    key={sym}
                    className="rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600 ring-1 ring-slate-200"
                  >
                    {sym}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <button
                onClick={() => onUpdateStatus(appointment.id, 'Checked In')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-700 transition-colors shadow-xs cursor-pointer"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Check In</span>
              </button>

              <button
                onClick={() => onStartConsultation(appointment)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-700 transition-colors shadow-xs cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" />
                <span>Start Consultation</span>
              </button>

              <button
                onClick={() => onUpdateStatus(appointment.id, 'Not Arrived')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 ring-1 ring-rose-200 transition-colors cursor-pointer"
              >
                <UserX className="h-3.5 w-3.5" />
                <span>Not Arrived</span>
              </button>

              <button
                onClick={() => onViewFullProfile(appointment.patientId)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer ml-auto"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>View Full Profile</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
