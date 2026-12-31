import React, { useState } from 'react';
import { Bell, LogOut, LayoutDashboard, CalendarDays, FlaskConical, Scan, CalendarClock, Utensils, AlertTriangle, MessageSquare, Menu, X, } from 'lucide-react';
import { DOCTOR_PROFILE } from '../data/mockPulmonologyData';
const NAV_ITEMS = [
    { label: 'Dashboard', icon: <LayoutDashboard className="w-3.5 h-3.5"/> },
    { label: 'Appointments', icon: <CalendarDays className="w-3.5 h-3.5"/> },
    { label: 'Lab Tests', icon: <FlaskConical className="w-3.5 h-3.5"/> },
    { label: 'Imaging', icon: <Scan className="w-3.5 h-3.5"/> },
    { label: 'Follow-ups', icon: <CalendarClock className="w-3.5 h-3.5"/> },
    { label: 'Diet Planning', icon: <Utensils className="w-3.5 h-3.5"/> },
];
export const Header = ({ activeTab, onSelectTab, alerts, onAcknowledgeAlert, onLogoutClick, }) => {
    const [showNotifications, setShowNotifications] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const unreadCount = alerts.filter((a) => !a.acknowledged).length;
    const handleNavSelect = (tab) => {
        onSelectTab(tab);
        setMobileMenuOpen(false);
    };
    return (<header className="sticky top-0 z-40 bg-[#f8fafc]/95 backdrop-blur-md border-b border-slate-100 pt-[env(safe-area-inset-top)]">
      <div className="mx-auto max-w-[1600px] px-3 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Mobile/Tablet Three-Line Menu + BloomLife Hospital Logo */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-xl bg-white text-slate-700 shadow-2xs border border-slate-200/80 hover:bg-sky-50 hover:text-sky-600 transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <div onClick={() => handleNavSelect('Dashboard')} className="flex flex-col items-center cursor-pointer shrink-0">
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* BloomLife Lotus + Hands SVG */}
            <svg viewBox="0 0 100 92" className="h-8 w-9 sm:h-10 sm:w-11 shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* 5 Pink Lotus Petals */}
              <path d="M49 48C38 35 39 18 52 7C58 18 57 34 49 48Z" fill="#d44591"/>
              <path d="M45 49C31 40 24 25 27 11C37 18 44 33 45 49Z" fill="#d44591"/>
              <path d="M42 51C24 48 12 38 10 25C22 27 35 37 42 51Z" fill="#d44591"/>
              <path d="M52 49C53 33 63 20 77 16C78 29 68 42 52 49Z" fill="#d44591"/>
              <path d="M55 52C66 38 80 32 92 35C87 47 73 54 55 52Z" fill="#d44591"/>
              {/* Left Teal Cradling Hand */}
              <path d="M6 42C6 61 19 75 41 78C33 70 25 60 22 48C31 54 41 56 50 56C36 53 26 47 18 39C14 48 10 45 6 42Z" fill="#008c8c"/>
              {/* Right Teal Cradling Hand (sweeping to bottom point) */}
              <path d="M94 42C94 63 79 77 56 80C49 81 44 85 39 90C41 79 49 71 61 66C70 62 78 55 82 46C73 52 63 54 54 54C67 51 77 45 84 37C88 46 91 45 94 42Z" fill="#008c8c"/>
            </svg>
            <div className="leading-none">
              <div className="text-[18px] sm:text-[22px] font-extrabold tracking-tight leading-none">
                <span className="text-[#008c8c]">Bloom</span>
                <span className="text-[#d9468f]">Life</span>
              </div>
              <div className="text-[9px] sm:text-[10px] font-bold tracking-[0.32em] sm:tracking-[0.36em] text-[#6b7280] uppercase mt-0.5">
                HOSPITAL
              </div>
              <div className="hidden sm:block mt-1 text-[8.5px] font-bold tracking-[0.14em] text-[#334155] uppercase">
                PULMONOLOGIST DASHBOARD
              </div>
            </div>
          </div>
        </div>
        </div>

        {/* Center: Rounded White Floating Navigation Pill (Tablet & Desktop) */}
        <nav className="hidden md:flex items-center gap-1 overflow-x-auto no-scrollbar rounded-full bg-white px-2 py-1.5 shadow-[0_2px_14px_rgba(15,23,42,0.06)] border border-slate-100">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.label;
            return (<button key={item.label} onClick={() => onSelectTab(item.label)} className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-150 cursor-pointer ${isActive
                    ? 'bg-cyan-50 text-cyan-700'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}>
                <span className={isActive ? 'text-sky-500' : 'text-slate-400'}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </button>);
        })}
        </nav>

        {/* Right: Message, Notification Bell, Doctor Profile, Logout */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button onClick={() => onSelectTab('Consultations')} title="Consultation Messages" className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-600 shadow-2xs border border-slate-100 hover:bg-sky-50 hover:text-sky-600 transition-colors cursor-pointer">
            <MessageSquare className="h-4 w-4"/>
          </button>

          {/* Notification Bell */}
          <div className="relative">
            <button onClick={() => setShowNotifications((prev) => !prev)} className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-600 shadow-2xs border border-slate-100 hover:bg-sky-50 hover:text-sky-600 transition-colors cursor-pointer" aria-label="Notifications">
              <Bell className="h-4 w-4"/>
              {unreadCount > 0 && (<span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white"/>)}
            </button>

            {showNotifications && (<div className="absolute right-0 mt-2 w-[calc(100vw-2rem)] sm:w-80 rounded-2xl bg-white p-3 shadow-xl ring-1 ring-slate-200/80 z-50">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                  <span className="text-xs font-bold text-slate-800">
                    Respiratory Clinical Alerts ({unreadCount})
                  </span>
                  <button onClick={() => setShowNotifications(false)} className="text-[11px] font-medium text-slate-400 hover:text-slate-600 cursor-pointer">
                    Close
                  </button>
                </div>
                <div className="max-h-64 overflow-y-auto space-y-2">
                  {alerts.map((alert) => (<div key={alert.id} className={`rounded-xl p-2.5 text-xs border ${alert.acknowledged
                    ? 'bg-slate-50 border-slate-100 text-slate-500'
                    : alert.severity === 'Critical'
                        ? 'bg-rose-50/70 border-rose-200 text-rose-900'
                        : 'bg-amber-50/70 border-amber-200 text-amber-900'}`}>
                      <div className="flex items-center justify-between font-semibold">
                        <span className="flex items-center gap-1">
                          <AlertTriangle className="h-3.5 w-3.5"/>
                          {alert.patientName}
                        </span>
                        <span className="text-[10px] opacity-75">
                          {alert.timestamp}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] leading-snug">
                        {alert.message}
                      </p>
                      {!alert.acknowledged && (<button onClick={() => onAcknowledgeAlert(alert.id)} className="mt-1.5 text-[11px] font-semibold text-teal-700 hover:underline cursor-pointer">
                          Acknowledge
                        </button>)}
                    </div>))}
                </div>
              </div>)}
          </div>

          <img src={DOCTOR_PROFILE.photo} alt={DOCTOR_PROFILE.name} title={`${DOCTOR_PROFILE.name} • Pulmonologist`} className="h-9 w-9 rounded-full object-cover ring-2 ring-white shadow-xs"/>

          <button onClick={onLogoutClick} title="Logout" className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-500 shadow-2xs border border-slate-100 hover:bg-rose-50 hover:text-rose-600 transition-colors cursor-pointer">
            <LogOut className="h-4 w-4"/>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white/95 backdrop-blur-md px-4 py-3 shadow-lg">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.label;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavSelect(item.label)}
                  className={`flex items-center gap-3 w-full rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-cyan-50 text-cyan-700'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <span className={isActive ? 'text-sky-500' : 'text-slate-400'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNavSelect('Consultations')}
              className={`sm:hidden flex items-center gap-3 w-full rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === 'Consultations'
                  ? 'bg-cyan-50 text-cyan-700'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <span className={activeTab === 'Consultations' ? 'text-sky-500' : 'text-slate-400'}>
                <MessageSquare className="w-3.5 h-3.5" />
              </span>
              <span>Consultations</span>
            </button>
          </nav>
        </div>
      )}
    </header>);
};
