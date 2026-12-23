import React, { useState } from 'react';
import { Search, Stethoscope, FilePlus2, X } from 'lucide-react';
import {
  DEMO_PATIENT_RECORDS,
  type PatientRecord,
} from '../../data/pulmonologyRecordsData';

export interface StatCardItem {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  bg: string;
  iconBg: string;
}

interface SharedPatientShellProps {
  title: string;
  subtitle: string;
  selectedPatientId: string;
  onSelectPatient: (id: string) => void;
  onStartConsultation: () => void;
  statCards: StatCardItem[];
  children: (patient: PatientRecord) => React.ReactNode;
}

export const SharedPatientShell: React.FC<SharedPatientShellProps> = ({
  title,
  subtitle,
  selectedPatientId,
  onSelectPatient,
  onStartConsultation,
  statCards,
  children,
}) => {
  const [search, setSearch] = useState('');
  const [showAddNote, setShowAddNote] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [savedNoteMsg, setSavedNoteMsg] = useState<string | null>(null);

  const filteredPatients = DEMO_PATIENT_RECORDS.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.id.toLowerCase().includes(search.toLowerCase()) ||
      p.condition.toLowerCase().includes(search.toLowerCase())
  );

  const patient =
    DEMO_PATIENT_RECORDS.find((p) => p.id === selectedPatientId) ||
    DEMO_PATIENT_RECORDS[0];

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    setSavedNoteMsg(`Clinical note added for ${patient.name}`);
    setNoteText('');
    setShowAddNote(false);
    setTimeout(() => setSavedNoteMsg(null), 3000);
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-slate-900">{title}</h1>
        <p className="text-xs text-slate-500">{subtitle}</p>
      </div>

      {savedNoteMsg && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2 text-xs font-semibold text-emerald-800">
          {savedNoteMsg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left Sidebar: Patient Search & List */}
        <div className="lg:col-span-3 rounded-2xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100">
          <h2 className="text-sm font-bold text-slate-800 mb-3">
            Patients ({filteredPatients.length})
          </h2>
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search patient or UHID..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-8 pr-3 py-2 text-xs text-slate-700 focus:border-cyan-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="space-y-2 max-h-[600px] overflow-y-auto">
            {filteredPatients.map((p) => {
              const active = p.id === patient.id;
              return (
                <div
                  key={p.id}
                  onClick={() => onSelectPatient(p.id)}
                  className={`flex items-center gap-2.5 rounded-xl p-2.5 cursor-pointer transition-all border-l-4 ${
                    active
                      ? 'bg-sky-50 border-l-sky-500 border border-sky-200'
                      : 'bg-slate-50/60 border-l-transparent border border-slate-100 hover:bg-slate-100/70'
                  }`}
                >
                  <img
                    src={p.photo}
                    alt={p.name}
                    className="h-9 w-9 rounded-full object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-800 truncate">
                      {p.name}
                    </div>
                    <div className="text-[10px] text-slate-500">
                      {p.id} • {p.condition}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Main Content */}
        <div className="lg:col-span-9 space-y-4">
          {/* Selected Patient Profile Banner */}
          <div className="rounded-2xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <img
                src={patient.photo}
                alt={patient.name}
                className="h-14 w-14 rounded-2xl object-cover ring-4 ring-sky-50"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-bold text-slate-900">
                    {patient.name}
                  </h2>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                    UHID: {patient.id}
                  </span>
                  <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-bold text-teal-700 ring-1 ring-teal-200">
                    {patient.condition}
                  </span>
                </div>
                <div className="mt-0.5 text-xs text-slate-500">
                  {patient.age} Years • {patient.gender} • {patient.phone}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={onStartConsultation}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-700 cursor-pointer"
              >
                <Stethoscope className="h-3.5 w-3.5" />
                <span>Start Consultation</span>
              </button>
              <button
                onClick={() => setShowAddNote(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-sky-50 px-3.5 py-2 text-xs font-semibold text-sky-700 ring-1 ring-sky-200 hover:bg-sky-100 cursor-pointer"
              >
                <FilePlus2 className="h-3.5 w-3.5" />
                <span>Add Note</span>
              </button>
            </div>
          </div>

          {/* 4 Colorful Statistics Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
            {statCards.map((c) => (
              <div
                key={c.label}
                className={`rounded-2xl border p-4 shadow-[0_2px_12px_rgba(15,23,42,0.03)] flex items-center justify-between ${c.bg}`}
              >
                <div>
                  <div className="text-[11px] font-semibold text-slate-600">
                    {c.label}
                  </div>
                  <div className="mt-1 text-xl font-extrabold text-slate-900">
                    {c.value}
                  </div>
                </div>
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${c.iconBg}`}
                >
                  {c.icon}
                </div>
              </div>
            ))}
          </div>

          {/* Page-specific body */}
          {children(patient)}
        </div>
      </div>

      {/* Add Note Modal */}
      {showAddNote && (
        <div
          onClick={() => setShowAddNote(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px] p-4"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSaveNote}
            className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl ring-1 ring-slate-200 space-y-3 relative"
          >
            <button
              type="button"
              onClick={() => setShowAddNote(false)}
              className="absolute right-4 top-4 rounded-full bg-slate-100 p-1.5 text-slate-500 hover:bg-slate-200 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <h3 className="text-sm font-bold text-slate-800">
              Add Clinical Note — {patient.name}
            </h3>
            <textarea
              rows={4}
              required
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Enter respiratory clinical note..."
              className="w-full rounded-xl border border-slate-200 p-3 text-xs focus:border-cyan-500 focus:outline-none"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddNote(false)}
                className="rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-700 cursor-pointer"
              >
                Save Note
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
