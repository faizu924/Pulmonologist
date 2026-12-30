import React from 'react';
import { Users, Wind, BedDouble, CalendarClock, AlertTriangle, TrendingUp, } from 'lucide-react';
export const PatientSummaryCards = () => {
    const cards = [
        {
            title: 'Total Patients',
            value: '1,248',
            growth: '+12.4%',
            icon: <Users className="h-5 w-5 text-blue-600"/>,
            bg: 'bg-blue-50/80 border-blue-100',
            iconBg: 'bg-blue-100',
        },
        {
            title: 'Active Respiratory Cases',
            value: '986',
            growth: '+8.2%',
            icon: <Wind className="h-5 w-5 text-teal-600"/>,
            bg: 'bg-teal-50/80 border-teal-100',
            iconBg: 'bg-teal-100',
        },
        {
            title: 'IP Patients',
            value: '76',
            icon: <BedDouble className="h-5 w-5 text-sky-600"/>,
            bg: 'bg-sky-50/80 border-sky-100',
            iconBg: 'bg-sky-100',
        },
        {
            title: 'Follow-up Due',
            value: '142',
            icon: <CalendarClock className="h-5 w-5 text-purple-600"/>,
            bg: 'bg-purple-50/80 border-purple-100',
            iconBg: 'bg-purple-100',
        },
        {
            title: 'Clinical Alerts',
            value: '186',
            icon: <AlertTriangle className="h-5 w-5 text-rose-600"/>,
            bg: 'bg-rose-50/80 border-rose-100',
            iconBg: 'bg-rose-100',
        },
    ];
    return (<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
      {cards.map((c) => (<div key={c.title} className={`rounded-2xl border p-4 shadow-[0_2px_12px_rgba(15,23,42,0.03)] flex items-center justify-between ${c.bg}`}>
          <div>
            <div className="text-[11px] font-semibold text-slate-600">
              {c.title}
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-xl font-extrabold text-slate-900">
                {c.value}
              </span>
              {c.growth && (<span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-600">
                  <TrendingUp className="h-3 w-3"/>
                  {c.growth}
                </span>)}
            </div>
          </div>
          <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${c.iconBg}`}>
            {c.icon}
          </div>
        </div>))}
    </div>);
};
