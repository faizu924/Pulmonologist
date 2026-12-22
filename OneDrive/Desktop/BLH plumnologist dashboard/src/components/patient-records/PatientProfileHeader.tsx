import React, { useState } from 'react';
import {
  Phone,
  MapPin,
  Stethoscope,
  FileText,
  MoreVertical,
  Edit3,
  Printer,
} from 'lucide-react';
import type { PatientRecord } from '../../data/pulmonologyRecordsData';

interface PatientProfileHeaderProps {
  patient: PatientRecord;
  onStartConsultation: () => void;
  onViewReports: () => void;
  onEditPatient: () => void;
}

export const PatientProfileHeader: React.FC<PatientProfileHeaderProps> = ({
  patient,
  onStartConsultation,
  onViewReports,
  onEditPatient,
}) => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="rounded-2xl bg-white p-5 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <img
          src={patient.photo}
          alt={patient.name}
          className="h-16 w-16 rounded-2xl object-cover ring-4 ring-sky-50 shrink-0"
        />
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-bold text-slate-900">{patient.name}</h2>
            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-600">
              {patient.id}
            </span>
            <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-bold text-teal-700 ring-1 ring-teal-200">
              {patient.condition} Patient
            </span>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
            <span>
              {patient.age} Years • {patient.gender}
            </span>
            <span className="inline-flex items-center gap-1">
              <Phone className="h-3.5 w-3.5 text-slate-400" />
              {patient.phone}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-slate-400" />
              {patient.location}
            </span>
          </div>
        </div>
      </div>

      {/* Right-Side Action Buttons */}
      <div className="flex flex-wrap items-center gap-2 relative">
        <button
          onClick={onStartConsultation}
          className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-700 transition-colors shadow-xs cursor-pointer"
        >
          <Stethoscope className="h-3.5 w-3.5" />
          <span>Start Consultation</span>
        </button>

        <button
          onClick={onViewReports}
          className="inline-flex items-center gap-1.5 rounded-xl bg-sky-50 px-3.5 py-2 text-xs font-semibold text-sky-700 hover:bg-sky-100 ring-1 ring-sky-200 transition-colors cursor-pointer"
        >
          <FileText className="h-3.5 w-3.5" />
          <span>View Reports</span>
        </button>

        <div className="relative">
          <button
            onClick={() => setShowMenu((prev) => !prev)}
            className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            <span>More Actions</span>
            <MoreVertical className="h-3.5 w-3.5" />
          </button>

          {showMenu && (
            <div className="absolute right-0 mt-2 w-44 rounded-xl bg-white p-1.5 shadow-xl ring-1 ring-slate-200 z-30 text-xs">
              <button
                onClick={() => {
                  setShowMenu(false);
                  onEditPatient();
                }}
                className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-left text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <Edit3 className="h-3.5 w-3.5 text-teal-600" />
                <span>Edit Patient Info</span>
              </button>
              <button
                onClick={() => {
                  setShowMenu(false);
                  window.print();
                }}
                className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-left text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5 text-sky-600" />
                <span>Print Summary</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
