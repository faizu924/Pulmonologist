import React, { useState } from 'react';
import { Search, SlidersHorizontal, ChevronLeft, ChevronRight } from 'lucide-react';
import type { PatientRecord } from '../../data/pulmonologyRecordsData';

interface PatientListProps {
  patients: PatientRecord[];
  selectedPatientId: string;
  onSelectPatient: (id: string) => void;
}

export const PatientList: React.FC<PatientListProps> = ({
  patients,
  selectedPatientId,
  onSelectPatient,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [showFilter, setShowFilter] = useState(false);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(5);

  const filtered = patients.filter((p) => {
    const q = search.toLowerCase();
    const matchesSearch =
      p.name.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q) ||
      p.phone.toLowerCase().includes(q);
    if (!matchesSearch) return false;
    if (statusFilter !== 'All' && p.status !== statusFilter) return false;
    return true;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * perPage,
    safePage * perPage
  );

  const statusBadge = (status: PatientRecord['status']) => {
    switch (status) {
      case 'Active':
        return 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200';
      case 'Under Review':
        return 'bg-amber-50 text-amber-700 ring-1 ring-amber-200';
      case 'Follow-up':
        return 'bg-sky-50 text-sky-700 ring-1 ring-sky-200';
    }
  };

  return (
    <div className="rounded-2xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-bold text-slate-800">
          Patient List <span className="text-slate-400 font-semibold">(1,248)</span>
        </h2>
        <button
          onClick={() => setShowFilter((prev) => !prev)}
          className={`flex h-8 w-8 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
            showFilter
              ? 'bg-sky-50 border-sky-200 text-sky-600'
              : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
          }`}
          title="Filter patients"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-2.5">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Search name, ID or phone..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-8 pr-3 py-2 text-xs text-slate-700 focus:border-cyan-500 focus:bg-white focus:outline-none"
        />
      </div>

      {showFilter && (
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          {['All', 'Active', 'Under Review', 'Follow-up'].map((st) => (
            <button
              key={st}
              onClick={() => {
                setStatusFilter(st);
                setPage(1);
              }}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                statusFilter === st
                  ? 'bg-cyan-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      )}

      {/* List */}
      <div className="space-y-2 flex-1">
        {paginated.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 py-8 text-center text-xs text-slate-400">
            No matching patients
          </div>
        ) : (
          paginated.map((p) => {
            const isSelected = p.id === selectedPatientId;
            return (
              <div
                key={p.id}
                onClick={() => onSelectPatient(p.id)}
                className={`rounded-xl p-2.5 transition-all cursor-pointer border-l-4 ${
                  isSelected
                    ? 'bg-sky-50/90 border-l-sky-500 border border-sky-200 shadow-2xs'
                    : 'bg-slate-50/50 border-l-transparent border border-slate-100 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <img
                    src={p.photo}
                    alt={p.name}
                    className="h-10 w-10 rounded-full object-cover ring-2 ring-white shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-slate-800 truncate">
                        {p.name}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[9px] font-bold shrink-0 ${statusBadge(
                          p.status
                        )}`}
                      >
                        {p.status}
                      </span>
                    </div>
                    <div className="text-[10px] font-semibold text-slate-400">
                      {p.id} • {p.age} yrs / {p.gender}
                    </div>
                    <div className="mt-1 inline-block rounded-md bg-teal-50 px-1.5 py-0.5 text-[10px] font-semibold text-teal-700">
                      {p.condition}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Pagination & Items per page */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
        <div className="flex items-center gap-1.5">
          <span>Show</span>
          <select
            value={perPage}
            onChange={(e) => {
              setPerPage(Number(e.target.value));
              setPage(1);
            }}
            className="rounded-lg border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[11px] font-semibold text-slate-700"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
          </select>
        </div>

        <div className="flex items-center gap-1">
          <button
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="rounded-lg p-1 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <span className="font-semibold text-slate-700">
            {safePage} / {totalPages}
          </span>
          <button
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="rounded-lg p-1 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
