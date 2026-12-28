import { useEffect, useState } from 'react';
import {
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from 'react-router-dom';
import {
  DOCTOR_PROFILE,
  INITIAL_ALERTS,
  INITIAL_APPOINTMENTS,
  INITIAL_CONSULTATION_NOTES,
  INITIAL_PATIENTS,
  INITIAL_SCHEDULE,
} from './data/mockPulmonologyData';
import type {
  Appointment,
  AppointmentStatus,
  ClinicalAlert,
  ConsultationNote,
  NavTab,
} from './types/pulmonology';
import { Header } from './components/Header';
import { WelcomeSection } from './components/WelcomeSection';
import { TodaysAppointments } from './components/TodaysAppointments';
import { AppointmentsPage } from './components/AppointmentsPage';
import { AppointmentCalendar } from './components/AppointmentCalendar';
import { PatientPopupModal } from './components/PatientPopupModal';
import { DoctorSchedule } from './components/DoctorSchedule';
import { PatientOverviewChart } from './components/PatientOverviewChart';
import { ConsultationForm } from './components/ConsultationForm';
import { ClinicalAlertsPanel } from './components/ClinicalAlertsPanel';
import { LabTestsPage } from './components/pulmonology/LabTestsPage';
import { FollowUpsPage } from './components/pulmonology/FollowUpsPage';
import { ImagingPage } from './components/pulmonology/ImagingPage';
import { DietPlanningPage } from './components/pulmonology/DietPlanningPage';
import { PatientConsultationView } from './components/PatientConsultationView';
import { CheckCircle2 } from 'lucide-react';

export function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<NavTab>('Dashboard');
  const [appointments, setAppointments] =
    useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [selectedDate, setSelectedDate] = useState<string>('2026-12-18');
  const [popupAppointment, setPopupAppointment] = useState<Appointment | null>(
    null
  );
  const [selectedPatientId, setSelectedPatientId] = useState<string>(
    INITIAL_PATIENTS[0].id
  );
  const [alerts, setAlerts] = useState<ClinicalAlert[]>(INITIAL_ALERTS);
  const [consultationNotes, setConsultationNotes] = useState<
    ConsultationNote[]
  >(INITIAL_CONSULTATION_NOTES);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showWelcomePopup, setShowWelcomePopup] = useState<boolean>(true);
  const [isScrolledDown, setIsScrolledDown] = useState<boolean>(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowWelcomePopup(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setIsScrolledDown((prev) => {
          if (!prev && y > 140) return true;
          if (prev && y < 80) return false;
          return prev;
        });
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleUpdateAppointmentStatus = (
    appointmentId: string,
    status: AppointmentStatus
  ) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === appointmentId ? { ...a, status } : a))
    );
    setPopupAppointment((prev) =>
      prev && prev.id === appointmentId ? { ...prev, status } : prev
    );
    showToast(`Appointment status updated to "${status}"`);
  };

  const handleSelectTab = (tab: NavTab) => {
    setActiveTab(tab);
    if (tab === 'Appointments') {
      navigate('/appointments');
    } else if (location.pathname !== '/') {
      navigate('/');
    }
  };

  const handleOpenEmr = (apt: Appointment) => {
    setSelectedPatientId(apt.patientId);
    setPopupAppointment(null);
    navigate(`/emr/${apt.patientId}/${apt.id}`);
  };

  const handleStartConsultation = (apt: Appointment) => {
    handleUpdateAppointmentStatus(apt.id, 'In Consultation');
    setSelectedPatientId(apt.patientId);
    setPopupAppointment(null);
    navigate(`/emr/${apt.patientId}/${apt.id}`);
  };

  const handleViewFullProfile = (patientId: string) => {
    setSelectedPatientId(patientId);
    setPopupAppointment(null);
    setActiveTab('Lab Tests');
  };

  const handleAcknowledgeAlert = (id: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, acknowledged: true } : a))
    );
  };

  const handleSaveNote = (note: ConsultationNote) => {
    setConsultationNotes((prev) => [note, ...prev]);
    showToast(`Consultation note saved for ${note.patientName}`);
  };

  return (
    <div className="min-h-screen bg-[#f4f7fb] pb-12">
      {/* Upper Header (smoothly fades/slides out when scrolled down without layout shift) */}
      <div
        className={`sticky top-0 z-40 transition-all duration-300 ease-out ${
          isScrolledDown
            ? 'opacity-0 -translate-y-full pointer-events-none'
            : 'opacity-100 translate-y-0'
        }`}
      >
        <Header
          activeTab={
            location.pathname.startsWith('/emr') ||
            location.pathname === '/appointments'
              ? 'Appointments'
              : activeTab
          }
          onSelectTab={handleSelectTab}
          alerts={alerts}
          onAcknowledgeAlert={handleAcknowledgeAlert}
          onLogoutClick={() =>
            showToast('Session locked. Doctor audit log recorded.')
          }
        />
      </div>

      {/* Welcome Back Floating Pill Popup (on dashboard entry) */}
      {showWelcomePopup && (
        <div
          onClick={() => setShowWelcomePopup(false)}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-3xl cursor-pointer"
        >
          <div className="relative overflow-hidden rounded-full bg-sky-200/80 backdrop-blur-md px-8 py-3.5 text-center shadow-lg ring-1 ring-sky-300/70">
            <div className="text-sm font-bold text-sky-700">
              Welcome back, {DOCTOR_PROFILE.name} !
            </div>
            <div className="mt-0.5 text-xs font-medium text-slate-600">
              Your dashboard is updated with today&apos;s schedule and patient
              analytics
            </div>
            <div className="absolute bottom-0 left-6 right-6 h-1 rounded-full bg-sky-300/40 overflow-hidden flex justify-start">
              <div className="h-full rounded-full bg-sky-500 animate-welcome-progress" />
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-lg">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Content */}
      <main className="mx-auto max-w-[1600px] px-4 sm:px-6 mt-5 space-y-5">
        <Routes>
          <Route
            path="/emr/:patientId/:appointmentId"
            element={
              <EmrRouteView
                appointments={appointments}
                onBack={() => navigate('/appointments')}
                onOpenFullForm={(patientId) => {
                  setSelectedPatientId(patientId);
                  setActiveTab('Consultations');
                  navigate('/');
                }}
                onOpenLabTests={(patientId) => {
                  setSelectedPatientId(patientId);
                  setActiveTab('Lab Tests');
                  navigate('/');
                }}
              />
            }
          />
          <Route
            path="/appointments"
            element={
              <AppointmentsPage
                appointments={appointments}
                onUpdateStatus={handleUpdateAppointmentStatus}
                onStartConsultation={handleStartConsultation}
                onOpenEmr={handleOpenEmr}
              />
            }
          />
          <Route
            path="*"
            element={
              <>
                {activeTab === 'Dashboard' && (
          <>
            <WelcomeSection
              appointments={appointments.filter((a) => a.date === selectedDate)}
              onSelectAppointment={(apt) => setPopupAppointment(apt)}
            />

            {/* Main Grid: Left (Appointments + Schedule) & Right (Calendar + Alerts) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-8 flex flex-col gap-5">
                <TodaysAppointments
                  appointments={appointments}
                  selectedDate={selectedDate}
                  selectedAppointmentId={popupAppointment?.id}
                  onSelectAppointment={(apt) => setPopupAppointment(apt)}
                />

                <DoctorSchedule events={INITIAL_SCHEDULE} />
              </div>

              <div className="lg:col-span-4 flex flex-col gap-5">
                <AppointmentCalendar
                  appointments={appointments}
                  selectedDate={selectedDate}
                  onSelectDate={setSelectedDate}
                />

                <div className="flex-1 flex flex-col [&>*]:flex-1">
                  <ClinicalAlertsPanel
                    alerts={alerts}
                    onAcknowledge={handleAcknowledgeAlert}
                    onSelectPatient={handleViewFullProfile}
                  />
                </div>
              </div>
            </div>

            {/* Full-Width Patient Overview & Respiratory Trends */}
            <PatientOverviewChart />
          </>
        )}

                {activeTab === 'Appointments' && (
                  <AppointmentsPage
                    appointments={appointments}
                    onUpdateStatus={handleUpdateAppointmentStatus}
                    onStartConsultation={handleStartConsultation}
                    onOpenEmr={handleOpenEmr}
                  />
                )}

        {activeTab === 'Consultations' && (
          <ConsultationForm
            patients={INITIAL_PATIENTS}
            selectedPatientId={selectedPatientId}
            notes={consultationNotes}
            onSaveNote={handleSaveNote}
          />
        )}

        {activeTab === 'Lab Tests' && (
          <LabTestsPage
            selectedPatientId={selectedPatientId}
            onSelectPatient={setSelectedPatientId}
            onStartConsultation={() => setActiveTab('Consultations')}
          />
        )}

        {activeTab === 'Imaging' && (
          <ImagingPage
            selectedPatientId={selectedPatientId}
            onSelectPatient={setSelectedPatientId}
            onStartConsultation={() => setActiveTab('Consultations')}
          />
        )}

        {activeTab === 'Follow-ups' && (
          <FollowUpsPage
            selectedPatientId={selectedPatientId}
            onSelectPatient={setSelectedPatientId}
            onStartConsultation={() => setActiveTab('Consultations')}
          />
        )}

        {activeTab === 'Diet Planning' && (
          <DietPlanningPage
            selectedPatientId={selectedPatientId}
            onSelectPatient={setSelectedPatientId}
            onStartConsultation={() => setActiveTab('Consultations')}
          />
        )}
              </>
            }
          />
        </Routes>
      </main>

      {/* Floating Interactive Patient Popup Modal */}
      <PatientPopupModal
        appointment={popupAppointment}
        onClose={() => setPopupAppointment(null)}
        onUpdateStatus={handleUpdateAppointmentStatus}
        onStartConsultation={handleStartConsultation}
        onViewFullProfile={handleViewFullProfile}
      />

      {/* Down Header (smoothly fades/slides in when scrolled down) */}
      <div
        className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-40 transition-all duration-300 ease-out ${
          isScrolledDown
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-6 pointer-events-none'
        }`}
      >
        <nav className="flex items-center gap-1 rounded-full bg-white/95 backdrop-blur-md px-3 py-1.5 shadow-[0_8px_30px_rgba(15,23,42,0.12)] border border-slate-200/80">
          {(
            [
              'Dashboard',
              'Appointments',
              'Lab Tests',
              'Imaging',
              'Follow-ups',
              'Diet Planning',
            ] as NavTab[]
          ).map((tab) => (
            <button
              key={tab}
              onClick={() => {
                handleSelectTab(tab);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                activeTab === tab
                  ? 'bg-cyan-50 text-cyan-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}

function EmrRouteView({
  appointments,
  onBack,
  onOpenFullForm,
  onOpenLabTests,
}: {
  appointments: Appointment[];
  onBack: () => void;
  onOpenFullForm: (patientId: string) => void;
  onOpenLabTests: (patientId: string) => void;
}) {
  const { patientId, appointmentId } = useParams<{
    patientId: string;
    appointmentId: string;
  }>();

  const appointment =
    appointments.find((a) => a.id === appointmentId) ??
    appointments.find((a) => a.patientId === patientId) ??
    appointments[0];

  if (!appointment) return null;

  return (
    <PatientConsultationView
      appointment={appointment}
      onBack={onBack}
      onOpenFullForm={() => onOpenFullForm(appointment.patientId)}
      onOpenLabTests={() => onOpenLabTests(appointment.patientId)}
    />
  );
}

export default App;
