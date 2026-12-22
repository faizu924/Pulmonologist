import React from 'react';

export type ProfileTab =
  | 'Overview'
  | 'Medical History'
  | 'Symptoms'
  | 'Vital Signs'
  | 'Pulmonary Tests'
  | 'Reports'
  | 'Diagnosis'
  | 'Treatment Plan'
  | 'Timeline';

const TABS: ProfileTab[] = [
  'Overview',
  'Medical History',
  'Symptoms',
  'Vital Signs',
  'Pulmonary Tests',
  'Reports',
  'Diagnosis',
  'Treatment Plan',
  'Timeline',
];

interface PatientProfileTabsProps {
  activeTab: ProfileTab;
  onSelectTab: (tab: ProfileTab) => void;
}

export const PatientProfileTabs: React.FC<PatientProfileTabsProps> = ({
  activeTab,
  onSelectTab,
}) => {
  return (
    <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar rounded-2xl bg-white p-1.5 shadow-[0_2px_12px_rgba(15,23,42,0.04)] border border-slate-100">
      {TABS.map((tab) => {
        const active = activeTab === tab;
        return (
          <button
            key={tab}
            onClick={() => onSelectTab(tab)}
            className={`whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
              active
                ? 'bg-cyan-50 text-cyan-700 ring-1 ring-cyan-200 shadow-2xs'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
};
