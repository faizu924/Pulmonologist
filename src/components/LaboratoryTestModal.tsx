import React, { useState } from 'react';
import {
  X,
  FlaskConical,
  Calendar,
  Search,
  FileText,
  Printer,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Clock,
} from 'lucide-react';
import type { Appointment } from '../types/pulmonology';
import { DOCTOR_PROFILE } from '../data/mockPulmonologyData';

interface LabParam {
  name: string;
  value: string;
  prevValue: string;
  unit: string;
  ref: string;
  status: 'Normal' | 'Abnormal' | 'Pending';
  interpretation: string;
}

const ABG_PARAMS: LabParam[] = [
  {
    name: 'pH',
    value: '7.42',
    prevValue: '7.39',
    unit: '-',
    ref: '7.35 – 7.45',
    status: 'Normal',
    interpretation: 'Acid-base balance is within normal physiological limits.',
  },
  {
    name: 'PaO2',
    value: '92',
    prevValue: '84',
    unit: 'mmHg',
    ref: '75 – 100',
    status: 'Normal',
    interpretation: 'Adequate arterial oxygenation on room air.',
  },
  {
    name: 'PaCO2',
    value: '38',
    prevValue: '41',
    unit: 'mmHg',
    ref: '35 – 45',
    status: 'Normal',
    interpretation: 'Normal alveolar ventilation without CO2 retention.',
  },
  {
    name: 'HCO3-',
    value: '24.2',
    prevValue: '23.8',
    unit: 'mEq/L',
    ref: '22 – 26',
    status: 'Normal',
    interpretation: 'Normal metabolic bicarbonate buffer.',
  },
  {
    name: 'SaO2',
    value: '97',
    prevValue: '95',
    unit: '%',
    ref: '95 – 100',
    status: 'Normal',
    interpretation: 'Normal arterial oxygen saturation.',
  },
];

const SPUTUM_CRP_PARAMS: LabParam[] = [
  {
    name: 'C-Reactive Protein (CRP)',
    value: '18.4',
    prevValue: '12.0',
    unit: 'mg/L',
    ref: '< 5.0',
    status: 'Abnormal',
    interpretation:
      'Elevated CRP indicates active systemic or airway inflammation. Correlate with clinical symptoms.',
  },
  {
    name: 'Sputum Culture',
    value: 'Pending',
    prevValue: 'No growth',
    unit: '48h',
    ref: 'No pathogenic growth',
    status: 'Pending',
    interpretation:
      'Sample is currently incubating for bacterial and fungal respiratory pathogens.',
  },
  {
    name: 'Gram Stain',
    value: 'Few PMNs',
    prevValue: 'Normal',
    unit: '-',
    ref: 'No organisms',
    status: 'Normal',
    interpretation: 'Mild neutrophilic response; no predominant bacteria seen.',
  },
];

interface LaboratoryTestModalProps {
  testType: 'ABG' | 'SPUTUM_CRP' | null;
  appointment: Appointment;
  onClose: () => void;
}

export const LaboratoryTestModal: React.FC<LaboratoryTestModalProps> = ({
  testType,
  appointment,
  onClose,
}) => {
  const [mode, setMode] = useState<'Previous' | 'Present' | 'Compare'>('Present');
  const [view, setView] = useState<'parameters' | 'report'>('parameters');
  const [filter, setFilter] = useState<'All' | 'Abnormal' | 'Normal'>('All');
  const [search, setSearch] = useState('');
  const [activeParam, setActiveParam] = useState<LabParam | null>(null);

  if (!testType) return null;

  const params = testType === 'ABG' ? ABG_PARAMS : SPUTUM_CRP_PARAMS;
  const testTitle =
    testType === 'ABG'
      ? 'Arterial Blood Gas (ABG)'
      : 'Sputum Culture & CRP';
  const reportId = testType === 'ABG' ? 'BL-ABG-204' : 'BL-CRP-209';

  const abnormalCount = params.filter((p) => p.status !== 'Normal').length;
  const normalCount = params.filter((p) => p.status === 'Normal').length;

  const filtered = params.filter((p) => {
    if (!p.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (filter === 'Abnormal') return p.status !== 'Normal';
    if (filter === 'Normal') return p.status === 'Normal';
    return true;
  });

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 backdrop-blur-xs p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl rounded-3xl bg-[#eef2f6] shadow-2xl ring-1 ring-slate-200 flex flex-col max-h-[90vh] overflow-hidden"
      >
        {/* Fixed Header */}
        <div className="px-5 py-3.5 bg-white/80 border-b border-slate-200/80 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-sky-500" />
            <span className="text-sm font-bold text-slate-800">
              {view === 'report' ? 'Laboratory Test Report' : 'Laboratory Test'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {view === 'report' && (
              <>
                <button
                  onClick={() => setView('parameters')}
                  className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200 cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back</span>
                </button>
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1 rounded-xl bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / Save PDF</span>
                </button>
              </>
            )}
            <button
              onClick={onClose}
              className="rounded-full bg-slate-100 p-1.5 text-slate-500 hover:bg-slate-200 cursor-pointer"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {view === 'parameters' ? (
            <>
              {/* Patient & Report Strip */}
              <div className="rounded-2xl bg-white/90 p-3.5 border border-slate-200/70 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-100 font-bold text-teal-700">
                    {appointment.patientName.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">
                      {appointment.patientName}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      UHID: {appointment.patientId} | {appointment.gender} |{' '}
                      {appointment.age} Years
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <FlaskConical className="h-4 w-4 text-rose-500" />
                  <div>
                    <div className="font-bold text-slate-800">{testTitle}</div>
                    <div className="text-[10px] text-slate-400">
                      Pulmonology Lab
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-teal-600" />
                  <div>
                    <div className="font-bold text-slate-800">Report Date</div>
                    <div className="text-[10px] text-slate-500">
                      {mode === 'Previous' ? '12 Nov 2026' : appointment.date}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  {(['Previous', 'Present', 'Compare'] as const).map((m) => (
                    <button
                      key={m}
                      onClick={() => setMode(m)}
                      className={`rounded-xl px-3 py-1.5 font-semibold cursor-pointer ${
                        mode === m
                          ? 'bg-sky-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              {/* Toolbar */}
              <div className="rounded-2xl bg-white/90 p-4 border border-slate-200/70 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <FlaskConical className="h-4 w-4 text-teal-600" />
                    <span className="text-sm font-bold text-slate-800">
                      Test Parameters
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <button
                      onClick={() => setView('report')}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-3.5 py-2 font-semibold text-white hover:bg-sky-700 cursor-pointer"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>Present Report</span>
                    </button>

                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                      <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search parameters..."
                        className="rounded-xl border border-slate-200 bg-slate-50 pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:border-sky-500"
                      />
                    </div>

                    <button
                      onClick={() => setFilter('All')}
                      className={`rounded-xl px-3 py-1.5 font-semibold cursor-pointer ${
                        filter === 'All'
                          ? 'bg-sky-600 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      All ({params.length})
                    </button>
                    <button
                      onClick={() => setFilter('Abnormal')}
                      className={`rounded-xl px-3 py-1.5 font-semibold cursor-pointer ${
                        filter === 'Abnormal'
                          ? 'bg-rose-600 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      Abnormal ({abnormalCount})
                    </button>
                    <button
                      onClick={() => setFilter('Normal')}
                      className={`rounded-xl px-3 py-1.5 font-semibold cursor-pointer ${
                        filter === 'Normal'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      Normal ({normalCount})
                    </button>
                  </div>
                </div>

                {/* Parameter Cards Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {filtered.map((p) => {
                    const displayVal = mode === 'Previous' ? p.prevValue : p.value;
                    return (
                      <div
                        key={p.name}
                        onClick={() => setActiveParam(p)}
                        className={`rounded-2xl border p-3.5 cursor-pointer transition-all hover:shadow-md ${
                          p.status === 'Abnormal'
                            ? 'bg-rose-50/70 border-rose-200'
                            : p.status === 'Pending'
                            ? 'bg-amber-50/70 border-amber-200'
                            : 'bg-slate-50/70 border-slate-200/80'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1 text-[11px]">
                          <span className="font-bold text-slate-700 truncate">
                            {p.name}
                          </span>
                          <span
                            className={`inline-flex items-center gap-0.5 font-bold shrink-0 ${
                              p.status === 'Abnormal'
                                ? 'text-rose-600'
                                : p.status === 'Pending'
                                ? 'text-amber-600'
                                : 'text-emerald-600'
                            }`}
                          >
                            {p.status === 'Normal' ? (
                              <CheckCircle2 className="h-3 w-3" />
                            ) : p.status === 'Pending' ? (
                              <Clock className="h-3 w-3" />
                            ) : (
                              <AlertTriangle className="h-3 w-3" />
                            )}
                            {p.status}
                          </span>
                        </div>
                        <div
                          className={`mt-2 text-xl font-extrabold ${
                            p.status === 'Abnormal'
                              ? 'text-rose-700'
                              : p.status === 'Pending'
                              ? 'text-amber-700'
                              : 'text-slate-900'
                          }`}
                        >
                          {displayVal}
                        </div>
                        <div className="text-[10px] text-slate-500">{p.unit}</div>
                        <div className="mt-1 text-[10px] text-slate-400">
                          Ref: {p.ref}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            /* Report Preview */
            <div className="rounded-2xl bg-white p-6 border border-slate-200 space-y-4 text-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <div className="text-lg font-extrabold">
                    <span className="text-[#008c8c]">Bloom</span>
                    <span className="text-[#d9468f]">Life</span>{' '}
                    <span className="text-slate-600 font-bold text-sm">
                      HOSPITAL
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-400">
                    Pulmonology Laboratory Services
                  </div>
                </div>
                <div className="text-right text-[11px] text-slate-500">
                  <div className="font-bold text-slate-800">
                    BloomLife Hospital
                  </div>
                  <div>Laboratory Test Report</div>
                </div>
              </div>

              <div className="rounded-xl bg-sky-600 text-white px-4 py-2 flex items-center justify-between font-bold">
                <span>LABORATORY REPORT</span>
                <span>{reportId}</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[11px]">
                <div>
                  <span className="text-slate-400 block">NAME</span>
                  <span className="font-bold text-slate-800">
                    {appointment.patientName}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">GENDER / AGE</span>
                  <span className="font-bold text-slate-800">
                    {appointment.gender} • {appointment.age} Years
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">UHID</span>
                  <span className="font-bold text-slate-800">
                    {appointment.patientId}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">DOCTOR</span>
                  <span className="font-bold text-slate-800">
                    {DOCTOR_PROFILE.name}
                  </span>
                </div>
              </div>

              <div className="rounded-xl bg-slate-100 py-2 text-center font-bold text-slate-800">
                {testTitle}
              </div>

              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-sky-600 text-white">
                    <th className="py-2 px-3">Parameter</th>
                    <th className="py-2 px-3">Result</th>
                    <th className="py-2 px-3">Units</th>
                    <th className="py-2 px-3">Reference Range</th>
                    <th className="py-2 px-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {params.map((p) => (
                    <tr key={p.name}>
                      <td className="py-2 px-3 font-bold text-slate-800">
                        {p.name}
                      </td>
                      <td className="py-2 px-3 font-bold">
                        {mode === 'Previous' ? p.prevValue : p.value}
                      </td>
                      <td className="py-2 px-3 text-slate-500">{p.unit}</td>
                      <td className="py-2 px-3 text-slate-600">{p.ref}</td>
                      <td className="py-2 px-3 font-semibold">{p.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Fixed Footer */}
        <div className="px-5 py-3 bg-white/80 border-t border-slate-200/80 flex items-center justify-between text-xs shrink-0">
          <span className="text-slate-500">
            {view === 'report'
              ? 'Laboratory report preview'
              : 'Laboratory test parameters'}
          </span>
          <button
            onClick={onClose}
            className="rounded-xl bg-sky-600 px-5 py-2 font-bold text-white hover:bg-sky-700 cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>

      {/* Parameter Detail Sub-Modal */}
      {activeParam && (
        <div
          onClick={() => setActiveParam(null)}
          className="fixed inset-0 z-60 flex items-center justify-center bg-slate-900/40 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl space-y-3 relative text-xs"
          >
            <button
              onClick={() => setActiveParam(null)}
              className="absolute right-4 top-4 rounded-full bg-slate-100 p-1.5 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="text-base font-bold text-slate-900">
              {activeParam.name}
            </div>
            <div className="text-lg font-extrabold text-sky-700">
              {activeParam.value} {activeParam.unit}{' '}
              <span className="text-xs font-semibold text-slate-500">
                (Ref: {activeParam.ref})
              </span>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
              <div className="font-bold text-slate-700 mb-1">
                Clinical Interpretation
              </div>
              <p className="text-slate-600">{activeParam.interpretation}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
