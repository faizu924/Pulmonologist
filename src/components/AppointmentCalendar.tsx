import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Appointment } from '../types/pulmonology';

interface AppointmentCalendarProps {
  appointments: Appointment[];
  selectedDate: string;
  onSelectDate: (date: string) => void;
}

export const AppointmentCalendar: React.FC<AppointmentCalendarProps> = ({
  appointments,
  selectedDate,
  onSelectDate,
}) => {
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 11, 1)); // Dec 2026
  const [showDateCard, setShowDateCard] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay();

  const monthLabel = currentMonth.toLocaleDateString('en-US', {
    month: 'long',
  });

  const prevMonth = () => setCurrentMonth(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentMonth(new Date(year, month + 1, 1));

  const formatDateStr = (day: number) => {
    const m = String(month + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    return `${year}-${m}-${d}`;
  };

  const getRingStyle = (dateStr: string, isSelected: boolean) => {
    if (isSelected) {
      return 'bg-teal-600 text-white border-2 border-teal-600 shadow-sm';
    }
    const dayApts = appointments.filter((a) => a.date === dateStr);
    if (dayApts.length === 0) {
      return 'border border-slate-200 text-slate-700 hover:bg-slate-50';
    }
    const hasEmergency = dayApts.some((a) => a.category === 'Emergency review');
    const hasConsultation = dayApts.some((a) => a.category === 'Consultation');
    const hasFollowUp = dayApts.some((a) => a.category === 'Follow-up');

    if (hasEmergency && hasConsultation) {
      return 'border-2 border-t-rose-500 border-r-cyan-400 border-b-cyan-400 border-l-rose-500 text-slate-800 font-bold';
    }
    if (hasEmergency) {
      return 'border-2 border-rose-500 text-slate-800 font-bold';
    }
    if (hasConsultation) {
      return 'border-2 border-cyan-400 text-slate-800 font-bold';
    }
    if (hasFollowUp) {
      return 'border-2 border-emerald-500 text-slate-800 font-bold';
    }
    return 'border-2 border-amber-400 text-slate-800 font-bold';
  };

  const selectedDayApts = appointments.filter((a) => a.date === selectedDate);
  const consultCount = selectedDayApts.filter(
    (a) => a.category === 'Consultation'
  ).length;
  const emergencyCount = selectedDayApts.filter(
    (a) => a.category === 'Emergency review'
  ).length;
  const followUpCount = selectedDayApts.filter(
    (a) => a.category === 'Follow-up'
  ).length;
  const completedCount = selectedDayApts.filter(
    (a) => a.status === 'Completed'
  ).length;
  const pendingCount = selectedDayApts.length - completedCount;

  const formattedSelected = new Date(selectedDate + 'T00:00:00').toLocaleDateString(
    'en-GB',
    { day: 'numeric', month: 'long', year: 'numeric' }
  );

  return (
    <div className="relative rounded-3xl bg-white p-5 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100">
      {/* Header */}
      <div className="flex items-center justify-between px-1">
        <button
          onClick={prevMonth}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer"
          aria-label="Previous month"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <h2 className="text-sm font-bold text-slate-800">{monthLabel}</h2>
        <button
          onClick={nextMonth}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer"
          aria-label="Next month"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Weekday headers */}
      <div className="mt-4 grid grid-cols-7 text-center text-xs font-bold text-slate-700">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
          <div key={`${d}-${i}`} className="py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Calendar Grid OR Date Summary Overlay Card */}
      {!showDateCard ? (
        <div className="mt-2 grid grid-cols-7 gap-y-2.5 place-items-center">
          {Array.from({ length: firstDayOfWeek }).map((_, idx) => (
            <div key={`empty-${idx}`} className="h-9 w-9" />
          ))}

          {Array.from({ length: daysInMonth }).map((_, idx) => {
            const day = idx + 1;
            const dateStr = formatDateStr(day);
            const isSelected = dateStr === selectedDate;

            return (
              <button
                key={dateStr}
                onClick={() => {
                  onSelectDate(dateStr);
                  setShowDateCard(true);
                  setActiveCategory(null);
                }}
                className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold transition-all cursor-pointer ${getRingStyle(
                  dateStr,
                  isSelected
                )}`}
              >
                {day}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="mt-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 relative">
          <div className="flex items-center justify-between pb-2.5 border-b border-slate-200/80">
            <span className="text-sm font-bold text-slate-800">
              {formattedSelected}
            </span>
            <button
              onClick={() => {
                setShowDateCard(false);
                setActiveCategory(null);
              }}
              className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-white hover:bg-slate-700 cursor-pointer"
              aria-label="Close date summary"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
            <div className="space-y-2 border-r border-slate-200/80 pr-2">
              {[
                { label: 'Consultation', count: consultCount, dot: 'bg-cyan-400' },
                { label: 'Emergency', count: emergencyCount, dot: 'bg-rose-500' },
                { label: 'PFT / Admin', count: 0, dot: 'bg-amber-400' },
                { label: 'Follow-up', count: followUpCount, dot: 'bg-emerald-500' },
              ].map((row) => (
                <button
                  key={row.label}
                  onMouseEnter={() => setActiveCategory(row.label)}
                  onClick={() =>
                    setActiveCategory((prev) =>
                      prev === row.label ? null : row.label
                    )
                  }
                  className={`w-full flex items-center gap-2 rounded-lg px-2 py-1.5 text-left transition-colors cursor-pointer ${
                    activeCategory === row.label
                      ? 'bg-white shadow-2xs ring-1 ring-slate-200 font-bold'
                      : 'hover:bg-white/70'
                  }`}
                >
                  <span className={`h-2.5 w-2.5 rounded-full ${row.dot}`} />
                  <span className="text-slate-700">
                    {row.label} : {String(row.count).padStart(2, '0')}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex flex-col justify-between pl-1">
              <div className="space-y-1.5 text-slate-700 font-medium">
                <div>Completed Patients : {String(completedCount).padStart(2, '0')}</div>
                <div>Pending Patients : {String(pendingCount).padStart(2, '0')}</div>
              </div>
              <div className="pt-2 text-sm font-bold text-slate-900">
                Total Patients : {selectedDayApts.length}
              </div>
            </div>
          </div>

          {/* Floating Left Speech-Bubble Popover on hover/click */}
          {activeCategory && (
            <div className="hidden lg:block absolute right-full top-6 mr-3 w-72 rounded-2xl bg-[#d9d9d9]/95 backdrop-blur-md p-4 shadow-xl ring-1 ring-slate-300 z-30">
              {/* Right-pointing speech bubble arrow */}
              <div className="absolute -right-2 top-1/2 -translate-y-1/2 h-4 w-4 rotate-45 bg-[#d9d9d9]/95 border-t border-r border-slate-300" />
              <div className="flex items-center justify-between pb-2 border-b border-slate-300/80">
                <span className="text-xs font-bold text-slate-800">
                  {formattedSelected}
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
                  <span className="text-xs font-semibold text-slate-700">
                    {activeCategory} Details
                  </span>
                  <button
                    onClick={() => setActiveCategory(null)}
                    className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-white cursor-pointer"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              </div>
              <div className="mt-2.5 space-y-1.5 text-xs text-slate-700">
                <div className="font-bold text-slate-900">
                  • {selectedDayApts.length} {activeCategory}
                </div>
                <div>• Completed Patients : {completedCount}</div>
                <div>• Pending Patients : {pendingCount}</div>
                <div>• Total Patients : {selectedDayApts.length}</div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Category Legend */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100 text-[11px] font-medium text-slate-600">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
          <span>Consultation</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
          <span>Emergency</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span>PFT / Admin</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
          <span>Follow-up</span>
        </div>
      </div>
    </div>
  );
};
