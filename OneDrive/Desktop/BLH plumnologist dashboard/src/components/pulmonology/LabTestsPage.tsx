import React, { useState } from 'react';
import {
  FlaskConical,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Search,
  Eye,
  Printer,
  Download,
  X,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { SharedPatientShell } from './SharedPatientShell';

interface LabTestItem {
  id: string;
  name: string;
  category: string;
  testDate: string;
  sampleDate: string;
  status: 'Normal' | 'Abnormal' | 'Pending';
  result: string;
  referenceRange: string;
}

const SAMPLE_LAB_TESTS: LabTestItem[] = [
  {
    id: 'LAB-1',
    name: 'Arterial Blood Gas (ABG)',
    category: 'Arterial Blood Gas (ABG)',
    testDate: '16 Dec 2026',
    sampleDate: '16 Dec 2026',
    status: 'Abnormal',
    result: 'pH 7.34 | PaO2 68 mmHg',
    referenceRange: 'pH 7.35–7.45 | PaO2 75–100',
  },
  {
    id: 'LAB-2',
    name: 'Complete Blood Count (CBC)',
    category: 'Complete Blood Count (CBC)',
    testDate: '15 Dec 2026',
    sampleDate: '15 Dec 2026',
    status: 'Normal',
    result: 'WBC 7.8 ×10⁹/L | Hb 13.8 g/dL',
    referenceRange: 'WBC 4.0–11.0 | Hb 12.0–16.0',
  },
  {
    id: 'LAB-3',
    name: 'Eosinophil Count',
    category: 'Eosinophil Count',
    testDate: '14 Dec 2026',
    sampleDate: '14 Dec 2026',
    status: 'Abnormal',
    result: '620 cells/µL',
    referenceRange: '30–350 cells/µL',
  },
  {
    id: 'LAB-4',
    name: 'Sputum Culture & Sensitivity',
    category: 'Sputum Culture',
    testDate: '17 Dec 2026',
    sampleDate: '16 Dec 2026',
    status: 'Pending',
    result: 'Incubating (48h)',
    referenceRange: 'No pathogenic growth',
  },
  {
    id: 'LAB-5',
    name: 'D-Dimer',
    category: 'D-Dimer',
    testDate: '12 Dec 2026',
    sampleDate: '12 Dec 2026',
    status: 'Normal',
    result: '0.32 mg/L FEU',
    referenceRange: '< 0.50 mg/L FEU',
  },
  {
    id: 'LAB-6',
    name: 'C-Reactive Protein (CRP)',
    category: 'CRP',
    testDate: '12 Dec 2026',
    sampleDate: '12 Dec 2026',
    status: 'Abnormal',
    result: '18.4 mg/L',
    referenceRange: '< 5.0 mg/L',
  },
  {
    id: 'LAB-7',
    name: 'Respiratory Pathogen Panel',
    category: 'Respiratory Pathogen Panel',
    testDate: '10 Dec 2026',
    sampleDate: '10 Dec 2026',
    status: 'Normal',
    result: 'Negative',
    referenceRange: 'Not Detected',
  },
];

const LAB_TRENDS = [
  { month: 'Oct', crp: 8, eosinophils: 710 },
  { month: 'Nov', crp: 12, eosinophils: 650 },
  { month: 'Dec', crp: 28, eosinophils: 620 },
];

const RESULT_OVERVIEW_BARS = [
  { month: 'Oct', normal: 9, abnormal: 2 },
  { month: 'Nov', normal: 10, abnormal: 2 },
  { month: 'Dec', normal: 15, abnormal: 3 },
];

interface LabTestsPageProps {
  selectedPatientId: string;
  onSelectPatient: (id: string) => void;
  onStartConsultation: () => void;
}

export const LabTestsPage: React.FC<LabTestsPageProps> = ({
  selectedPatientId,
  onSelectPatient,
  onStartConsultation,
}) => {
  const [activeTab, setActiveTab] = useState<
    'Lab Orders' | 'Results & Reports' | 'Lab History' | 'Trends'
  >('Lab Orders');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [previewTest, setPreviewTest] = useState<LabTestItem | null>(null);

  const filtered = SAMPLE_LAB_TESTS.filter((t) => {
    const matchesSearch =
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.category.toLowerCase().includes(search.toLowerCase());
    if (!matchesSearch) return false;
    if (statusFilter !== 'All' && t.status !== statusFilter) return false;
    return true;
  });

  const statCards = [
    {
      label: 'Total Lab Tests',
      value: 24,
      icon: <FlaskConical className="h-5 w-5 text-blue-600" />,
      bg: 'bg-blue-50/80 border-blue-100',
      iconBg: 'bg-blue-100',
    },
    {
      label: 'Completed Tests',
      value: 19,
      icon: <CheckCircle2 className="h-5 w-5 text-emerald-600" />,
      bg: 'bg-emerald-50/80 border-emerald-100',
      iconBg: 'bg-emerald-100',
    },
    {
      label: 'Pending Tests',
      value: 2,
      icon: <Clock className="h-5 w-5 text-purple-600" />,
      bg: 'bg-purple-50/80 border-purple-100',
      iconBg: 'bg-purple-100',
    },
    {
      label: 'Abnormal Results',
      value: 3,
      icon: <AlertTriangle className="h-5 w-5 text-rose-600" />,
      bg: 'bg-rose-50/80 border-rose-100',
      iconBg: 'bg-rose-100',
    },
  ];

  return (
    <SharedPatientShell
      title="Pulmonology Lab Tests"
      subtitle="Respiratory laboratory orders, ABG, sputum cultures, allergy panels & biomarker trends"
      selectedPatientId={selectedPatientId}
      onSelectPatient={onSelectPatient}
      onStartConsultation={onStartConsultation}
      statCards={statCards}
    >
      {() => (
        <div className="rounded-2xl bg-white p-5 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 space-y-4">
          {/* Tabs & Filters */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto">
              {(
                [
                  'Lab Orders',
                  'Results & Reports',
                  'Lab History',
                  'Trends',
                ] as const
              ).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                    activeTab === tab
                      ? 'bg-cyan-50 text-cyan-700 ring-1 ring-cyan-200'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search lab tests..."
                  className="rounded-xl border border-slate-200 bg-slate-50 pl-8 pr-3 py-1.5 text-xs focus:border-cyan-500 focus:bg-white focus:outline-none"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700"
              >
                <option value="All">All Results</option>
                <option value="Normal">Normal</option>
                <option value="Abnormal">Abnormal</option>
                <option value="Pending">Pending</option>
              </select>
            </div>
          </div>

          {/* Main 2-Column Lab Layout: Left (Table + Lab Trends + Download Reports) & Right (Test Result Overview + Key Investigations) */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
            <div className="xl:col-span-8 space-y-4">
              {activeTab === 'Trends' ? (
                <div className="h-64 w-full pt-2">
                  <div className="text-xs font-bold text-slate-700 mb-2">
                    Inflammatory &amp; Allergic Biomarker Trends (CRP &amp; Eosinophils)
                  </div>
                  <ResponsiveContainer width="100%" height="90%">
                    <LineChart data={LAB_TRENDS}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                      <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="crp"
                        name="CRP (mg/L)"
                        stroke="#0284c7"
                        strokeWidth={2.5}
                      />
                      <Line
                        type="monotone"
                        dataKey="eosinophils"
                        name="Eosinophils (/µL)"
                        stroke="#0d9488"
                        strokeWidth={2.5}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 text-slate-400">
                        <th className="py-2.5 font-semibold">#</th>
                        <th className="py-2.5 font-semibold">Test Name</th>
                        <th className="py-2.5 font-semibold">Test Date</th>
                        <th className="py-2.5 font-semibold">Sample Date</th>
                        <th className="py-2.5 font-semibold">Status</th>
                        <th className="py-2.5 font-semibold">Result</th>
                        <th className="py-2.5 font-semibold">Reference Range</th>
                        <th className="py-2.5 font-semibold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {filtered.map((t, idx) => (
                        <tr
                          key={t.id}
                          className={
                            t.status === 'Abnormal'
                              ? 'bg-rose-50/40'
                              : 'hover:bg-slate-50/70'
                          }
                        >
                          <td className="py-2.5 text-slate-400 font-semibold">
                            {idx + 1}
                          </td>
                          <td className="py-2.5 font-bold text-slate-800">
                            {t.name}
                          </td>
                          <td className="py-2.5 text-slate-600">{t.testDate}</td>
                          <td className="py-2.5 text-slate-600">{t.sampleDate}</td>
                          <td className="py-2.5">
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                                t.status === 'Abnormal'
                                  ? 'bg-rose-100 text-rose-700'
                                  : t.status === 'Pending'
                                  ? 'bg-amber-100 text-amber-700'
                                  : 'bg-emerald-100 text-emerald-700'
                              }`}
                            >
                              {t.status}
                            </span>
                          </td>
                          <td
                            className={`py-2.5 font-semibold ${
                              t.status === 'Abnormal'
                                ? 'text-rose-700'
                                : 'text-slate-700'
                            }`}
                          >
                            {t.result}
                          </td>
                          <td className="py-2.5 text-slate-500">
                            {t.referenceRange}
                          </td>
                          <td className="py-2.5 text-right space-x-1.5">
                            <button
                              onClick={() => setPreviewTest(t)}
                              className="inline-flex items-center gap-1 rounded-lg bg-sky-50 px-2 py-1 text-[11px] font-semibold text-sky-700 hover:bg-sky-100 cursor-pointer"
                            >
                              <Eye className="h-3 w-3" />
                              <span>View</span>
                            </button>
                            <button
                              onClick={() => setPreviewTest(t)}
                              className="inline-flex items-center rounded-lg bg-slate-100 p-1.5 text-slate-600 hover:bg-slate-200 cursor-pointer"
                              title="Download Report"
                            >
                              <Download className="h-3 w-3" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Bottom Row: Lab Trends – CRP + Download Reports */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-2">
                <div className="md:col-span-7 rounded-2xl border border-slate-100 bg-slate-50/50 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-800">
                      Lab Trends – CRP
                    </span>
                    <span className="rounded-lg bg-sky-100 px-2 py-0.5 text-[11px] font-bold text-sky-700">
                      28 mg/L
                    </span>
                  </div>
                  <div className="h-28 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={LAB_TRENDS}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                        <YAxis tick={{ fontSize: 10 }} />
                        <Tooltip />
                        <Line
                          type="monotone"
                          dataKey="crp"
                          stroke="#0284c7"
                          strokeWidth={2.5}
                          dot={{ r: 3.5, fill: '#0284c7' }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="md:col-span-5 rounded-2xl border border-slate-100 bg-slate-50/50 p-4 flex flex-col justify-between">
                  <div className="text-xs font-bold text-slate-800">
                    Download Reports
                  </div>
                  <div className="space-y-2 mt-2">
                    <button
                      onClick={() => window.print()}
                      className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-700 ring-1 ring-sky-200 hover:bg-sky-100 cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download All Lab Reports</span>
                    </button>
                    <button
                      onClick={() => window.print()}
                      className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50 cursor-pointer"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      <span>Print Report</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Test Result Overview + Key Investigations */}
            <div className="xl:col-span-4 space-y-4">
              <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-4">
                <div className="text-xs font-bold text-slate-800 mb-2">
                  Test Result Overview
                </div>
                <div className="h-36 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={RESULT_OVERVIEW_BARS}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                      <YAxis tick={{ fontSize: 10 }} />
                      <Tooltip />
                      <Bar dataKey="normal" name="Normal" fill="#10b981" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="abnormal" name="Abnormal" fill="#ef4444" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-4 space-y-2.5 text-xs">
                <div className="font-bold text-slate-800">
                  Key Investigations
                </div>
                <div className="space-y-1.5 text-[11px]">
                  <div>• CBC – <span className="font-semibold text-emerald-700">Normal</span></div>
                  <div>• ABG – <span className="font-semibold text-emerald-700">Normal</span></div>
                  <div>• Sputum Culture – <span className="font-semibold text-amber-600">Pending</span></div>
                  <div>• D-Dimer – <span className="font-semibold text-emerald-700">Normal</span></div>
                  <div>• CRP – <span className="font-semibold text-rose-600">High</span></div>
                </div>
                <div className="rounded-xl bg-sky-50 border border-sky-200 p-2.5 text-[11px] font-medium text-sky-900">
                  Review abnormal results with Pulmonologist.
                </div>
              </div>
            </div>
          </div>

          {previewTest && (
            <div
              onClick={() => setPreviewTest(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl relative space-y-3 text-xs"
              >
                <button
                  onClick={() => setPreviewTest(null)}
                  className="absolute right-4 top-4 rounded-full bg-slate-100 p-1.5 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
                <h3 className="text-base font-bold text-slate-800">
                  {previewTest.name}
                </h3>
                <div className="rounded-xl bg-slate-50 p-3 space-y-1">
                  <div>
                    <span className="font-semibold">Result:</span>{' '}
                    {previewTest.result}
                  </div>
                  <div>
                    <span className="font-semibold">Reference:</span>{' '}
                    {previewTest.referenceRange}
                  </div>
                  <div>
                    <span className="font-semibold">Status:</span>{' '}
                    {previewTest.status}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </SharedPatientShell>
  );
};
