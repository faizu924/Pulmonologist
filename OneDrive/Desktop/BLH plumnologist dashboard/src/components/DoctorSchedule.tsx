import React, { useState } from 'react';
import { Clock, Coffee, Stethoscope, CalendarCheck2 } from 'lucide-react';
import type { ScheduleEvent } from '../types/pulmonology';

interface DoctorScheduleProps {
  events: ScheduleEvent[];
}

type ScheduleView = 'Daily' | 'Weekly' | 'Monthly' | 'Yearly';

export const DoctorSchedule: React.FC<DoctorScheduleProps> = ({ events }) => {
  const [view, setView] = useState<ScheduleView>('Daily');

  const typeStyle = (type: ScheduleEvent['type']) => {
    switch (type) {
      case 'Consultation':
        return 'border-l-4 border-l-sky-500 bg-sky-50/50';
      case 'Follow-up':
        return 'border-l-4 border-l-emerald-500 bg-emerald-50/50';
      case 'Break':
        return 'border-l-4 border-l-amber-400 bg-amber-50/50';
      case 'Ward Round':
        return 'border-l-4 border-l-indigo-500 bg-indigo-50/50';
      case 'PFT Review':
        return 'border-l-4 border-l-teal-500 bg-teal-50/50';
    }
  };

  return (
    <div className="rounded-2xl bg-white p-5 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-800">
            Doctor Schedule &amp; Availability
          </h2>
          <p className="text-xs text-slate-500">
            Consultation timings, follow-up sessions, and clinical breaks
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-slate-100 p-1">
          {(['Daily', 'Weekly', 'Monthly', 'Yearly'] as ScheduleView[]).map(
            (v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`rounded-lg px-3 py-1 text-xs font-semibold transition-all cursor-pointer ${
                  view === v
                    ? 'bg-white text-teal-700 shadow-2xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {v}
              </button>
            )
          )}
        </div>
      </div>

      {view === 'Daily' && (
        <div className="mt-4 space-y-2.5">
          {events.map((ev) => (
            <div
              key={ev.id}
              className={`flex flex-wrap items-center justify-between gap-3 rounded-xl p-3 ${typeStyle(
                ev.type
              )}`}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-slate-600 shadow-2xs">
                  {ev.type === 'Break' ? (
                    <Coffee className="h-4 w-4 text-amber-500" />
                  ) : ev.type === 'Follow-up' ? (
                    <CalendarCheck2 className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Stethoscope className="h-4 w-4 text-sky-600" />
                  )}
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-800">
                    {ev.title}
                    {ev.patientName && (
                      <span className="font-medium text-slate-500">
                        {' '}
                        — {ev.patientName}
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 flex items-center gap-2 text-[11px] text-slate-500">
                    <Clock className="h-3 w-3" />
                    <span>
                      {ev.startTime} – {ev.endTime}
                    </span>
                    <span>•</span>
                    <span>{ev.duration}</span>
                  </div>
                </div>
              </div>

              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                  ev.status === 'Completed'
                    ? 'bg-emerald-100 text-emerald-700'
                    : ev.status === 'Break'
                    ? 'bg-amber-100 text-amber-700'
                    : ev.status === 'Available'
                    ? 'bg-teal-100 text-teal-700'
                    : 'bg-sky-100 text-sky-700'
                }`}
              >
                {ev.status}
              </span>
            </div>
          ))}
        </div>
      )}

      {view === 'Weekly' && (
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {[
            { day: 'Mon', slots: 7, hours: '09:00 AM - 04:00 PM', status: 'Active' },
            { day: 'Tue', slots: 6, hours: '09:30 AM - 03:30 PM', status: 'Available' },
            { day: 'Wed', slots: 8, hours: '09:00 AM - 05:00 PM', status: 'Bronchoscopy AM' },
            { day: 'Thu', slots: 5, hours: '10:00 AM - 03:00 PM', status: 'Available' },
            { day: 'Fri', slots: 6, hours: '09:00 AM - 02:00 PM', status: 'PFT Clinic' },
          ].map((d) => (
            <div
              key={d.day}
              className="rounded-xl border border-slate-100 bg-slate-50/70 p-3"
            >
              <div className="text-xs font-bold text-slate-800">{d.day}</div>
              <div className="mt-1 text-lg font-bold text-teal-600">
                {d.slots} <span className="text-[11px] font-medium text-slate-500">slots</span>
              </div>
              <div className="mt-1 text-[10px] text-slate-500">{d.hours}</div>
              <span className="mt-2 inline-block rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-600 ring-1 ring-slate-200">
                {d.status}
              </span>
            </div>
          ))}
        </div>
      )}

      {view === 'Monthly' && (
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { week: 'Week 1 (Dec 1–7)', consults: 42, followUps: 18, utilization: '88%' },
            { week: 'Week 2 (Dec 8–14)', consults: 46, followUps: 21, utilization: '92%' },
            { week: 'Week 3 (Dec 15–21)', consults: 39, followUps: 16, utilization: '85%' },
            { week: 'Week 4 (Dec 22–31)', consults: 31, followUps: 14, utilization: '74%' },
          ].map((w) => (
            <div
              key={w.week}
              className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5"
            >
              <div className="text-xs font-bold text-slate-700">{w.week}</div>
              <div className="mt-2 text-xl font-bold text-sky-600">
                {w.consults + w.followUps}
              </div>
              <div className="text-[11px] text-slate-500">
                {w.consults} Consults • {w.followUps} Follow-ups
              </div>
              <div className="mt-2 text-[10px] font-semibold text-teal-700">
                Availability Used: {w.utilization}
              </div>
            </div>
          ))}
        </div>
      )}

      {view === 'Yearly' && (
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { quarter: 'Q1 2026', total: 512, highlight: 'Winter Asthma Peak' },
            { quarter: 'Q2 2026', total: 448, highlight: 'Allergic Rhinitis' },
            { quarter: 'Q3 2026', total: 476, highlight: 'Monsoon Infections' },
            { quarter: 'Q4 2026', total: 599, highlight: 'COPD & AQI Surge' },
          ].map((q) => (
            <div
              key={q.quarter}
              className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5"
            >
              <div className="text-xs font-bold text-slate-700">{q.quarter}</div>
              <div className="mt-1.5 text-2xl font-bold text-teal-600">
                {q.total}
              </div>
              <div className="mt-1 text-[11px] text-slate-500">{q.highlight}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
