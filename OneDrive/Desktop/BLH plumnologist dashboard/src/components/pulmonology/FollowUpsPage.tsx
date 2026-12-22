import React, { useState } from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  AlertCircle,
  Eye,
  Lightbulb,
  Edit3,
  Wind,
  Thermometer,
  Activity,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import { SharedPatientShell } from './SharedPatientShell';

interface FollowUpItem {
  id: string;
  date: string;
  time: string;
  doctor: string;
  type: string;
  status: 'Upcoming' | 'Completed' | 'Overdue';
}

const SAMPLE_FOLLOWUPS: FollowUpItem[] = [
  {
    id: 'FU-1',
    date: '20 Dec 2026',
    time: '10:00 AM',
    doctor: 'Dr. Aravind Kumar',
    type: 'Routine Checkup',
    status: 'Upcoming',
  },
  {
    id: 'FU-2',
    date: '15 Nov 2026',
    time: '11:00 AM',
    doctor: 'Dr. Priya Menon',
    type: 'Symptom Review',
    status: 'Completed',
  },
  {
    id: 'FU-3',
    date: '18 Sep 2026',
    time: '09:30 AM',
    doctor: 'Dr. Aravind Kumar',
    type: 'Medication Review',
    status: 'Completed',
  },
  {
    id: 'FU-4',
    date: '10 Aug 2026',
    time: '10:00 AM',
    doctor: 'Dr. Sneha Reddy',
    type: 'Lung Function Review',
    status: 'Completed',
  },
  {
    id: 'FU-5',
    date: '05 Jul 2026',
    time: '11:00 AM',
    doctor: 'Dr. Priya Menon',
    type: 'Follow Check',
    status: 'Completed',
  },
];

const SPO2_TREND = [
  { day: 'Mon', spo2: 95 },
  { day: 'Tue', spo2: 96 },
  { day: 'Wed', spo2: 97 },
  { day: 'Thu', spo2: 96 },
  { day: 'Fri', spo2: 95 },
  { day: 'Sat', spo2: 97 },
  { day: 'Sun', spo2: 96 },
];

interface FollowUpsPageProps {
  selectedPatientId: string;
  onSelectPatient: (id: string) => void;
  onStartConsultation: () => void;
}

export const FollowUpsPage: React.FC<FollowUpsPageProps> = ({
  selectedPatientId,
  onSelectPatient,
  onStartConsultation,
}) => {
  const [filter, setFilter] = useState('All Follow-ups');
  const [carePlan] = useState([
    'Continue prescribed inhalers',
    'Avoid smoking and pollutants',
    'Monitor SpO2 regularly',
    'Maintain good hydration',
    'Follow up as scheduled',
  ]);

  const statCards = [
    {
      label: 'Total Follow-ups',
      value: 6,
      icon: <CalendarCheck className="h-5 w-5 text-blue-600" />,
      bg: 'bg-blue-50/80 border-blue-100',
      iconBg: 'bg-blue-100',
    },
    {
      label: 'Completed',
      value: 5,
      icon: <CheckCircle2 className="h-5 w-5 text-emerald-600" />,
      bg: 'bg-emerald-50/80 border-emerald-100',
      iconBg: 'bg-emerald-100',
    },
    {
      label: 'Upcoming',
      value: 1,
      icon: <Clock className="h-5 w-5 text-purple-600" />,
      bg: 'bg-purple-50/80 border-purple-100',
      iconBg: 'bg-purple-100',
    },
    {
      label: 'Overdue',
      value: 0,
      icon: <AlertCircle className="h-5 w-5 text-rose-600" />,
      bg: 'bg-rose-50/80 border-rose-100',
      iconBg: 'bg-rose-100',
    },
  ];

  const visible = SAMPLE_FOLLOWUPS.filter(
    (f) => filter === 'All Follow-ups' || f.status === filter
  );

  return (
    <SharedPatientShell
      title="Pulmonology Follow-ups"
      subtitle="Respiratory follow-up schedule, SpO2 symptom tracking, care plan & timeline"
      selectedPatientId={selectedPatientId}
      onSelectPatient={onSelectPatient}
      onStartConsultation={onStartConsultation}
      statCards={statCards}
    >
      {() => (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          {/* Left 8 cols */}
          <div className="xl:col-span-8 space-y-4">
            {/* Upcoming Follow-up Appointment */}
            <div className="rounded-2xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100">
              <div className="text-xs font-bold text-slate-800 mb-3">
                Upcoming Follow-up Appointment
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-sky-50/70 border border-sky-100 p-4">
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-white px-3.5 py-2 text-center shadow-2xs border border-sky-100">
                    <div className="text-lg font-extrabold text-slate-900 leading-none">
                      20
                    </div>
                    <div className="text-[11px] font-bold text-slate-600">
                      Dec
                    </div>
                    <div className="text-[10px] font-semibold text-sky-600">
                      2026
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      Pulmonology Review
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5">
                      10:00 AM • Dr. Aravind Kumar
                    </div>
                  </div>
                </div>

                <div className="text-xs text-slate-600 border-l border-sky-200 pl-4">
                  <div>
                    <span className="font-semibold">Reason:</span> Routine
                    Checkup
                  </div>
                  <div>
                    <span className="font-semibold">Notes:</span> Review
                    symptoms and medication.
                  </div>
                </div>

                <button
                  onClick={onStartConsultation}
                  className="rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
                >
                  View Details &gt;
                </button>
              </div>
            </div>

            {/* Follow-up Schedule Table */}
            <div className="rounded-2xl bg-white p-5 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-800">
                  Follow-up Schedule
                </h3>
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700"
                >
                  <option>All Follow-ups</option>
                  <option>Upcoming</option>
                  <option>Completed</option>
                </select>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-100 text-slate-400">
                      <th className="py-2 font-semibold">#</th>
                      <th className="py-2 font-semibold">Date</th>
                      <th className="py-2 font-semibold">Time</th>
                      <th className="py-2 font-semibold">Doctor</th>
                      <th className="py-2 font-semibold">Follow-up Type</th>
                      <th className="py-2 font-semibold">Status</th>
                      <th className="py-2 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {visible.map((f, idx) => (
                      <tr key={f.id} className="hover:bg-slate-50/70">
                        <td className="py-2.5 text-slate-400 font-semibold">
                          {idx + 1}
                        </td>
                        <td className="py-2.5 font-semibold text-slate-800">
                          {f.date}
                        </td>
                        <td className="py-2.5 text-slate-600">{f.time}</td>
                        <td className="py-2.5 text-slate-700">{f.doctor}</td>
                        <td className="py-2.5 text-slate-700">{f.type}</td>
                        <td className="py-2.5">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                              f.status === 'Completed'
                                ? 'bg-emerald-100 text-emerald-700'
                                : 'bg-sky-100 text-sky-700'
                            }`}
                          >
                            {f.status}
                          </span>
                        </td>
                        <td className="py-2.5 text-right">
                          <button
                            onClick={onStartConsultation}
                            className="rounded-lg bg-sky-50 p-1.5 text-sky-600 hover:bg-sky-100 cursor-pointer"
                          >
                            <Eye className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Bottom Tip Banner */}
            <div className="flex items-center gap-2 rounded-2xl bg-sky-50/80 border border-sky-100 px-4 py-3 text-xs font-medium text-sky-900">
              <Lightbulb className="h-4 w-4 text-sky-600 shrink-0" />
              <span>
                Tip: Keep track of your respiratory symptoms and attend
                follow-ups regularly for better lung health.
              </span>
            </div>
          </div>

          {/* Right 4 cols */}
          <div className="xl:col-span-4 space-y-4">
            {/* Symptom Tracking */}
            <div className="rounded-2xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800">
                  Symptom Tracking
                </span>
                <span className="text-[11px] font-semibold text-slate-500">
                  Last 7 Days
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2 text-center">
                {[
                  {
                    label: 'SpO2',
                    val: '96%',
                    bg: 'bg-sky-50 text-sky-700',
                    icon: <Activity className="h-3.5 w-3.5 mx-auto" />,
                  },
                  {
                    label: 'Cough',
                    val: 'Mild',
                    bg: 'bg-emerald-50 text-emerald-700',
                    icon: <Wind className="h-3.5 w-3.5 mx-auto" />,
                  },
                  {
                    label: 'Breathing',
                    val: 'Stable',
                    bg: 'bg-sky-50 text-sky-700',
                    icon: <Wind className="h-3.5 w-3.5 mx-auto" />,
                  },
                  {
                    label: 'Temp',
                    val: '36.8°C',
                    bg: 'bg-rose-50 text-rose-700',
                    icon: <Thermometer className="h-3.5 w-3.5 mx-auto" />,
                  },
                ].map((m) => (
                  <div key={m.label} className={`rounded-xl p-2 ${m.bg}`}>
                    {m.icon}
                    <div className="mt-1 text-[10px] font-semibold">
                      {m.label}
                    </div>
                    <div className="text-[11px] font-bold">{m.val}</div>
                  </div>
                ))}
              </div>

              <div>
                <div className="text-[11px] font-bold text-slate-700 mb-1">
                  SpO2 Trend
                </div>
                <div className="h-24 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={SPO2_TREND}>
                      <XAxis dataKey="day" tick={{ fontSize: 10 }} />
                      <YAxis domain={[80, 100]} tick={{ fontSize: 10 }} width={24} />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="spo2"
                        stroke="#0284c7"
                        strokeWidth={2}
                        dot={{ r: 2.5 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Respiratory Care Plan */}
            <div className="rounded-2xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800">
                  Respiratory Care Plan
                </span>
                <button className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-600 cursor-pointer">
                  <Edit3 className="h-3 w-3" />
                  <span>Edit Plan</span>
                </button>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {carePlan.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Follow-up Timeline */}
            <div className="rounded-2xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 space-y-2.5">
              <div className="text-xs font-bold text-slate-800">
                Follow-up Timeline
              </div>
              <div className="space-y-2 text-[11px]">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 mt-0.5 shrink-0" />
                  <div>
                    <span className="font-bold">15 Nov 2026</span> – Follow-up
                    Completed (Symptom Review)
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 mt-0.5 shrink-0" />
                  <div>
                    <span className="font-bold">18 Sep 2026</span> – Follow-up
                    Completed (Medication Review)
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="h-3.5 w-3.5 text-sky-500 mt-0.5 shrink-0" />
                  <div>
                    <span className="font-bold">20 Dec 2026</span> – Upcoming
                    (Routine Checkup)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </SharedPatientShell>
  );
};
