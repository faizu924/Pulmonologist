import React, { useState, useRef, useEffect } from 'react';
import {
  Scan,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  Printer,
  Download,
  Search,
  Maximize2,
  RotateCcw,
  Columns2,
  Plus,
  X,
  FileText,
  ImageOff,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { SharedPatientShell } from './SharedPatientShell';
import type { PatientRecord } from '../../data/pulmonologyRecordsData';

interface StudyImage {
  src: string;
  label: string;
  series: string;
  modality: string;
}

interface ImagingStudy {
  id: string;
  reportId: string;
  test: string;
  type: 'X-Ray' | 'CT Chest' | 'HRCT' | 'Ultrasound';
  orderDate: string;
  studyDate: string;
  status: 'Completed' | 'In Process' | 'Abnormal';
  summary: string;
  images: StudyImage[];
  findings: {
    lungFields: string;
    pleuralFindings: string;
    lungNodules: string;
    airwayCondition: string;
    impression: string;
    reportStatus: string;
  };
}

const BASE_PULMONOLOGY_STUDIES: ImagingStudy[] = [
  {
    id: 'IMG-1',
    reportId: 'RAD-2026-1216',
    test: 'Chest X-Ray',
    type: 'X-Ray',
    orderDate: '16 Dec 2026',
    studyDate: '16 Dec 2026',
    status: 'Completed',
    summary: 'Clear lungs',
    images: [
      {
        src: '/images/imaging/chest-xray-dec16/frontal.png',
        label: 'Frontal PA View',
        series: 'Series 1 • PA Erect',
        modality: 'CR / DX',
      },
      {
        src: '/images/imaging/chest-xray-dec16/ap-view.svg',
        label: 'AP View',
        series: 'Series 2 • AP',
        modality: 'CR / DX',
      },
    ],
    findings: {
      lungFields: 'Clear bilaterally',
      pleuralFindings: 'No effusion',
      lungNodules: 'Not seen',
      airwayCondition: 'Normal',
      impression: 'No acute cardiopulmonary abnormality.',
      reportStatus: 'Finalized',
    },
  },
  {
    id: 'IMG-2',
    reportId: 'RAD-2026-1214',
    test: 'HRCT Chest',
    type: 'HRCT',
    orderDate: '14 Dec 2026',
    studyDate: '14 Dec 2026',
    status: 'Completed',
    summary: 'Mild fibrosis',
    images: [
      {
        src: '/images/imaging/hrct-chest-dec14/axial-upper.png',
        label: 'Upper Zone Axial',
        series: 'Series 1 • Lung Window (1.0mm)',
        modality: 'CT HRCT',
      },
      {
        src: '/images/imaging/hrct-chest-dec14/axial-mid.svg',
        label: 'Mid Zone Axial',
        series: 'Series 1 • Lung Window (1.0mm)',
        modality: 'CT HRCT',
      },
      {
        src: '/images/imaging/hrct-chest-dec14/axial-lower.svg',
        label: 'Lower Zone Axial',
        series: 'Series 1 • Lung Window (1.0mm)',
        modality: 'CT HRCT',
      },
    ],
    findings: {
      lungFields: 'Mild subpleural reticulation',
      pleuralFindings: 'No pleural effusion',
      lungNodules: 'None detected',
      airwayCondition: 'Mild bronchial wall thickening',
      impression: 'Mild interstitial changes; correlate clinically.',
      reportStatus: 'Finalized',
    },
  },
  {
    id: 'IMG-3',
    reportId: 'RAD-2026-1210',
    test: 'CT Chest (HRCT)',
    type: 'CT Chest',
    orderDate: '10 Dec 2026',
    studyDate: '10 Dec 2026',
    status: 'In Process',
    summary: 'Pending',
    images: [
      {
        src: '/images/imaging/ct-chest-dec10/axial-lung.png',
        label: 'Axial Lung Window',
        series: 'Series 1 • Axial 1.25mm',
        modality: 'CT Chest',
      },
      {
        src: '/images/imaging/ct-chest-dec10/coronal-chest.svg',
        label: 'Coronal MPR',
        series: 'Series 2 • Coronal Reconstruction',
        modality: 'CT Chest',
      },
    ],
    findings: {
      lungFields: 'Pending',
      pleuralFindings: 'Pending',
      lungNodules: 'Pending',
      airwayCondition: 'Pending',
      impression: 'Pending',
      reportStatus: 'In Process',
    },
  },
  {
    id: 'IMG-4',
    reportId: 'RAD-2026-1205',
    test: 'Chest X-Ray',
    type: 'X-Ray',
    orderDate: '05 Dec 2026',
    studyDate: '05 Dec 2026',
    status: 'Completed',
    summary: 'No acute findings',
    images: [
      {
        src: '/images/imaging/chest-xray-dec05/frontal.png',
        label: 'Frontal PA View',
        series: 'Series 1 • PA Erect',
        modality: 'CR / DX',
      },
      {
        src: '/images/imaging/chest-xray-dec05/lateral.svg',
        label: 'Lateral View',
        series: 'Series 2 • Left Lateral',
        modality: 'CR / DX',
      },
    ],
    findings: {
      lungFields: 'Clear bilaterally',
      pleuralFindings: 'No effusion',
      lungNodules: 'Not seen',
      airwayCondition: 'Normal',
      impression: 'Normal chest radiograph.',
      reportStatus: 'Finalized',
    },
  },
  {
    id: 'IMG-5',
    reportId: 'RAD-2026-1128',
    test: 'Lung Ultrasound',
    type: 'Ultrasound',
    orderDate: '28 Nov 2026',
    studyDate: '28 Nov 2026',
    status: 'Completed',
    summary: 'Pleural effusion',
    images: [
      {
        src: '/images/imaging/lung-ultrasound-nov28/pleural-line.png',
        label: 'Pleural Line View',
        series: 'Series 1 • Right Basal Zone',
        modality: 'US Lung',
      },
      {
        src: '/images/imaging/lung-ultrasound-nov28/pleural-space.svg',
        label: 'Pleural Space Effusion',
        series: 'Series 2 • Posterior Axillary',
        modality: 'US Lung',
      },
    ],
    findings: {
      lungFields: 'Normal aeration',
      pleuralFindings: 'Minimal right basal pleural effusion',
      lungNodules: 'Not Available',
      airwayCondition: 'Not Available',
      impression: 'Minimal right-sided pleural effusion.',
      reportStatus: 'Finalized',
    },
  },
];

const IMAGING_TRENDS = [
  { month: 'Sep', xray: 9, ct: 9, hrct: 6 },
  { month: 'Oct', xray: 10, ct: 10, hrct: 7 },
  { month: 'Nov', xray: 11, ct: 11, hrct: 8 },
  { month: 'Dec', xray: 12, ct: 12, hrct: 8 },
];

interface ImagingPageProps {
  selectedPatientId: string;
  onSelectPatient: (id: string) => void;
  onStartConsultation: () => void;
}

export const ImagingPage: React.FC<ImagingPageProps> = ({
  selectedPatientId,
  onSelectPatient,
  onStartConsultation,
}) => {
  const [studiesByPatient, setStudiesByPatient] = useState<
    Record<string, ImagingStudy[]>
  >({});
  const [selectedStudyId, setSelectedStudyId] = useState<string>('IMG-1');
  const [imageIndex, setImageIndex] = useState<number>(0);
  const [zoom, setZoom] = useState<number>(1);
  const [search, setSearch] = useState<string>('');
  const [typeFilter, setTypeFilter] = useState<string>('All Types');
  const [statusFilter, setStatusFilter] = useState<string>('All Status');
  const [compareMode, setCompareMode] = useState<boolean>(false);
  const [compareStudyId, setCompareStudyId] = useState<string>('IMG-4');
  const [imgError, setImgError] = useState<boolean>(false);
  const [showRequestModal, setShowRequestModal] = useState<boolean>(false);
  const [newOrderTest, setNewOrderTest] = useState<string>('Chest X-Ray');
  const [newOrderNotes, setNewOrderNotes] = useState<string>('');
  const viewerContainerRef = useRef<HTMLDivElement>(null);

  const patientStudies =
    studiesByPatient[selectedPatientId] || BASE_PULMONOLOGY_STUDIES;

  useEffect(() => {
    setSelectedStudyId(patientStudies[0]?.id || 'IMG-1');
    setImageIndex(0);
    setZoom(1);
    setImgError(false);
    setCompareMode(false);
  }, [selectedPatientId]);

  const filteredStudies = patientStudies.filter((s) => {
    const q = search.toLowerCase();
    const matchesSearch =
      s.test.toLowerCase().includes(q) ||
      s.summary.toLowerCase().includes(q) ||
      s.reportId.toLowerCase().includes(q);
    if (!matchesSearch) return false;
    if (typeFilter !== 'All Types' && s.type !== typeFilter) return false;
    if (statusFilter !== 'All Status' && s.status !== statusFilter) return false;
    return true;
  });

  const currentStudy =
    patientStudies.find((s) => s.id === selectedStudyId) || patientStudies[0];
  const currentImages = currentStudy?.images || [];
  const activeImage = currentImages[imageIndex] || currentImages[0];

  const compatibleCompareStudies = patientStudies.filter(
    (s) => s.id !== currentStudy.id
  );
  const compareStudy =
    patientStudies.find((s) => s.id === compareStudyId) ||
    compatibleCompareStudies[0] ||
    currentStudy;

  const handleSelectStudy = (id: string) => {
    setSelectedStudyId(id);
    setImageIndex(0);
    setZoom(1);
    setImgError(false);
  };

  const handlePrevImage = () => {
    if (currentImages.length === 0) return;
    setImageIndex((prev) =>
      prev === 0 ? currentImages.length - 1 : prev - 1
    );
    setImgError(false);
  };

  const handleNextImage = () => {
    if (currentImages.length === 0) return;
    setImageIndex((prev) =>
      prev === currentImages.length - 1 ? 0 : prev + 1
    );
    setImgError(false);
  };

  const handleZoomIn = () => setZoom((z) => Math.min(2.5, +(z + 0.25).toFixed(2)));
  const handleZoomOut = () => setZoom((z) => Math.max(0.5, +(z - 0.25).toFixed(2)));
  const handleResetView = () => setZoom(1);

  const handleFullscreen = () => {
    if (!viewerContainerRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      viewerContainerRef.current.requestFullscreen?.().catch(() => {});
    }
  };

  const handleDownloadImage = () => {
    if (!activeImage) return;
    const link = document.createElement('a');
    link.href = activeImage.src;
    link.download = `${currentStudy.test.replace(/\s+/g, '-').toLowerCase()}-${activeImage.label.replace(/\s+/g, '-').toLowerCase()}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrintImage = () => {
    if (!activeImage) return;
    const printWin = window.open('', '_blank', 'width=900,height=700');
    if (!printWin) return;
    printWin.document.write(`
      <html>
        <head><title>${currentStudy.test} - ${activeImage.label}</title></head>
        <body style="margin:0;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;color:#fff;font-family:sans-serif;">
          <img src="${activeImage.src}" style="max-width:95%;max-height:85vh;object-fit:contain;" />
          <p style="font-size:12px;color:#94a3b8;margin-top:12px;">${currentStudy.test} (${currentStudy.studyDate}) • ${activeImage.label} • Illustrative Prototype Sample – Not for Clinical Diagnosis</p>
        </body>
      </html>
    `);
    printWin.document.close();
    printWin.focus();
    setTimeout(() => printWin.print(), 250);
  };

  const handleRequestImaging = (e: React.FormEvent) => {
    e.preventDefault();
    const newId = `IMG-${patientStudies.length + 1}`;
    const newStudy: ImagingStudy = {
      id: newId,
      reportId: `RAD-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      test: newOrderTest,
      type:
        newOrderTest === 'HRCT Chest'
          ? 'HRCT'
          : newOrderTest === 'CT Chest (HRCT)'
          ? 'CT Chest'
          : newOrderTest === 'Lung Ultrasound'
          ? 'Ultrasound'
          : 'X-Ray',
      orderDate: '22 Dec 2026',
      studyDate: '22 Dec 2026',
      status: 'In Process',
      summary: newOrderNotes.trim() || 'Pending',
      images: [
        {
          src: '/images/imaging/ct-chest-dec10/axial-lung.png',
          label: 'Preliminary Acquisition',
          series: 'Series 1 • Pending Review',
          modality: newOrderTest,
        },
      ],
      findings: {
        lungFields: 'Pending',
        pleuralFindings: 'Pending',
        lungNodules: 'Pending',
        airwayCondition: 'Pending',
        impression: 'Pending',
        reportStatus: 'In Process',
      },
    };
    setStudiesByPatient((prev) => ({
      ...prev,
      [selectedPatientId]: [newStudy, ...patientStudies],
    }));
    setSelectedStudyId(newId);
    setImageIndex(0);
    setNewOrderNotes('');
    setShowRequestModal(false);
  };

  const completedCount = patientStudies.filter((s) => s.status === 'Completed').length;
  const inProcessCount = patientStudies.filter((s) => s.status === 'In Process').length;
  const abnormalCount = patientStudies.filter(
    (s) =>
      s.status === 'Abnormal' ||
      s.summary.toLowerCase().includes('fibrosis') ||
      s.summary.toLowerCase().includes('effusion')
  ).length;

  const statCards = [
    {
      label: 'Total Imaging',
      value: patientStudies.length,
      icon: <Scan className="h-5 w-5 text-sky-600" />,
      bg: 'bg-sky-50/80 border-sky-100',
      iconBg: 'bg-sky-100',
    },
    {
      label: 'Completed',
      value: completedCount,
      icon: <CheckCircle2 className="h-5 w-5 text-emerald-600" />,
      bg: 'bg-emerald-50/80 border-emerald-100',
      iconBg: 'bg-emerald-100',
    },
    {
      label: 'In Process',
      value: inProcessCount,
      icon: <Clock className="h-5 w-5 text-cyan-600" />,
      bg: 'bg-cyan-50/80 border-cyan-100',
      iconBg: 'bg-cyan-100',
    },
    {
      label: 'Notable Findings',
      value: abnormalCount,
      icon: <AlertTriangle className="h-5 w-5 text-rose-600" />,
      bg: 'bg-rose-50/80 border-rose-100',
      iconBg: 'bg-rose-100',
    },
  ];

  const getStatusBadge = (status: ImagingStudy['status']) => {
    if (status === 'Completed') {
      return 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200';
    }
    if (status === 'In Process') {
      return 'bg-sky-50 text-sky-700 ring-1 ring-sky-200';
    }
    return 'bg-rose-50 text-rose-700 ring-1 ring-rose-200';
  };

  return (
    <SharedPatientShell
      title="Pulmonology Imaging"
      subtitle="Chest X-Ray, CT Chest, HRCT, Lung Ultrasound & structured radiology workstation"
      selectedPatientId={selectedPatientId}
      onSelectPatient={onSelectPatient}
      onStartConsultation={onStartConsultation}
      statCards={statCards}
    >
      {(patient: PatientRecord) => (
        <div className="space-y-4">
          {/* Imaging Orders Section */}
          <div className="rounded-2xl bg-white p-5 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  Imaging Orders ({filteredStudies.length})
                </h2>
                <p className="text-xs text-slate-500">
                  Select a study card to load its series in the PACS viewer
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search study or ID..."
                    className="rounded-xl border border-slate-200 bg-slate-50 pl-8 pr-3 py-1.5 text-xs text-slate-700 focus:border-cyan-500 focus:bg-white focus:outline-none"
                  />
                </div>
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700"
                >
                  <option>All Types</option>
                  <option>X-Ray</option>
                  <option>HRCT</option>
                  <option>CT Chest</option>
                  <option>Ultrasound</option>
                </select>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700"
                >
                  <option>All Status</option>
                  <option>Completed</option>
                  <option>In Process</option>
                </select>
                <button
                  onClick={() => setShowRequestModal(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-cyan-700 transition-colors cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Request Imaging
                </button>
              </div>
            </div>

            {/* Selectable Imaging Order Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-2.5">
              {filteredStudies.map((study) => {
                const isSelected = study.id === currentStudy.id;
                return (
                  <button
                    key={study.id}
                    type="button"
                    onClick={() => handleSelectStudy(study.id)}
                    className={`text-left rounded-xl p-3 border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-sky-50 border-cyan-500 ring-1 ring-cyan-400'
                        : 'bg-white border-slate-200 hover:border-sky-300 hover:bg-slate-50/70'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900 leading-tight">
                        {study.test}
                      </span>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${getStatusBadge(
                          study.status
                        )}`}
                      >
                        {study.status}
                      </span>
                    </div>
                    <div className="mt-1.5 text-[11px] font-medium text-slate-500">
                      {study.studyDate}
                    </div>
                    <div className="mt-0.5 text-[10px] text-slate-400 font-mono">
                      {study.reportId}
                    </div>
                    <div className="mt-2 text-[11px] font-semibold text-slate-700 truncate">
                      {study.summary}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Large PACS-Style Medical Image Viewer */}
          <div
            ref={viewerContainerRef}
            className="rounded-2xl bg-slate-900 p-4 border border-slate-800 space-y-3"
          >
            {/* Viewer Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-slate-200">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white">
                    {currentStudy.test}
                  </span>
                  <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[11px] font-mono text-cyan-300">
                    {activeImage?.modality || currentStudy.type}
                  </span>
                  <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">
                    {imageIndex + 1} / {currentImages.length}
                  </span>
                </div>
                <div className="text-xs text-slate-400 mt-0.5">
                  {activeImage?.series} • {activeImage?.label} •{' '}
                  {currentStudy.studyDate}
                </div>
              </div>

              {/* Upper-right Patient Metadata */}
              <div className="text-right text-xs">
                <div className="font-bold text-white">
                  {patient.name}{' '}
                  <span className="text-cyan-400 font-mono">({patient.id})</span>
                </div>
                <div className="text-slate-400">
                  {patient.age}Y / {patient.gender} • {patient.condition}
                </div>
              </div>
            </div>

            {/* Viewer Canvas */}
            {!compareMode ? (
              <div className="relative bg-black rounded-xl overflow-hidden h-[340px] sm:h-[400px] lg:h-[440px] flex items-center justify-center border border-slate-800">
                {imgError || currentImages.length === 0 ? (
                  <div className="flex flex-col items-center justify-center text-slate-400 gap-2 p-6 text-center">
                    <ImageOff className="h-10 w-10 text-slate-500" />
                    <p className="text-sm font-semibold text-slate-300">
                      Medical image unavailable
                    </p>
                    <p className="text-xs text-slate-500">
                      Unable to load {activeImage?.src || 'selected image'}.
                    </p>
                  </div>
                ) : (
                  <div
                    className="flex h-full w-full transition-transform duration-300 ease-in-out"
                    style={{ transform: `translateX(-${imageIndex * 100}%)` }}
                  >
                    {currentImages.map((img, idx) => (
                      <div
                        key={img.src}
                        className="w-full h-full shrink-0 flex items-center justify-center p-2"
                      >
                        <img
                          src={img.src}
                          alt={`${currentStudy.test} - ${img.label}`}
                          onError={() => {
                            if (idx === imageIndex) setImgError(true);
                          }}
                          style={{
                            transform:
                              idx === imageIndex ? `scale(${zoom})` : 'scale(1)',
                          }}
                          className="max-h-full max-w-full object-contain transition-transform duration-150 select-none"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {/* Left / Right Navigation Buttons */}
                <button
                  type="button"
                  onClick={handlePrevImage}
                  aria-label="Previous Image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white p-2.5 border border-slate-700 cursor-pointer transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNextImage}
                  aria-label="Next Image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white p-2.5 border border-slate-700 cursor-pointer transition-colors"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>

                {/* Prototype Disclaimer Badge */}
                <div className="absolute bottom-2.5 left-3 rounded-md bg-slate-900/85 px-2.5 py-1 text-[10px] font-medium text-slate-300 border border-slate-700/80">
                  Illustrative Prototype Sample – Not for Clinical Diagnosis
                </div>
                <div className="absolute bottom-2.5 right-3 rounded-md bg-slate-900/85 px-2 py-1 text-[10px] font-mono text-cyan-300 border border-slate-700/80">
                  Zoom: {Math.round(zoom * 100)}%
                </div>
              </div>
            ) : (
              /* Side-by-Side Compare Studies Mode */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-black rounded-xl overflow-hidden h-[340px] sm:h-[400px] flex flex-col border border-cyan-500/50">
                  <div className="bg-slate-900/90 px-3 py-1.5 text-xs font-semibold text-cyan-300 flex justify-between">
                    <span>
                      Primary: {currentStudy.test} ({currentStudy.studyDate})
                    </span>
                    <span>{activeImage?.label}</span>
                  </div>
                  <div className="flex-1 flex items-center justify-center p-2 overflow-hidden">
                    <img
                      src={activeImage?.src}
                      alt={currentStudy.test}
                      style={{ transform: `scale(${zoom})` }}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                </div>

                <div className="bg-black rounded-xl overflow-hidden h-[340px] sm:h-[400px] flex flex-col border border-slate-700">
                  <div className="bg-slate-900/90 px-3 py-1.5 text-xs font-semibold text-slate-200 flex items-center justify-between gap-2">
                    <span>Compare With:</span>
                    <select
                      value={compareStudy.id}
                      onChange={(e) => setCompareStudyId(e.target.value)}
                      className="rounded bg-slate-800 border border-slate-700 px-2 py-0.5 text-xs text-white"
                    >
                      {compatibleCompareStudies.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.test} ({s.studyDate})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex-1 flex items-center justify-center p-2 overflow-hidden">
                    <img
                      src={compareStudy.images[0]?.src}
                      alt={compareStudy.test}
                      style={{ transform: `scale(${zoom})` }}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Viewer Controls Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleZoomIn}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-200 cursor-pointer"
                >
                  <ZoomIn className="h-3.5 w-3.5 text-cyan-400" />
                  Zoom In
                </button>
                <button
                  type="button"
                  onClick={handleZoomOut}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-200 cursor-pointer"
                >
                  <ZoomOut className="h-3.5 w-3.5 text-cyan-400" />
                  Zoom Out
                </button>
                <button
                  type="button"
                  onClick={handleResetView}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-200 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-cyan-400" />
                  Reset View
                </button>
                <button
                  type="button"
                  onClick={handleFullscreen}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-200 cursor-pointer"
                >
                  <Maximize2 className="h-3.5 w-3.5 text-cyan-400" />
                  Fullscreen
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setCompareMode((m) => !m)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    compareMode
                      ? 'bg-cyan-600 text-white'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                  }`}
                >
                  <Columns2 className="h-3.5 w-3.5" />
                  {compareMode ? 'Exit Compare' : 'Compare Studies'}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadImage}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-200 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5 text-cyan-400" />
                  Download Image
                </button>
                <button
                  type="button"
                  onClick={handlePrintImage}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-200 cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5 text-cyan-400" />
                  Print Image
                </button>
              </div>
            </div>

            {/* Horizontal Thumbnail Gallery */}
            <div className="pt-2 border-t border-slate-800">
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                {currentImages.map((img, idx) => {
                  const active = idx === imageIndex;
                  return (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => {
                        setImageIndex(idx);
                        setImgError(false);
                      }}
                      className={`group shrink-0 rounded-xl overflow-hidden bg-black border-2 transition-all cursor-pointer p-1 w-28 text-left ${
                        active
                          ? 'border-cyan-400 ring-2 ring-cyan-400/40'
                          : 'border-slate-700 hover:border-slate-500'
                      }`}
                    >
                      <img
                        src={img.src}
                        alt={img.label}
                        className="h-16 w-full object-contain bg-black rounded-lg"
                      />
                      <div className="mt-1 px-1 text-[10px] font-medium text-slate-300 truncate">
                        {img.label}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Reports and Clinical Findings Below Viewer */}
          <div className="rounded-2xl bg-white p-5 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-cyan-600" />
                <h3 className="text-sm font-bold text-slate-900">
                  Reports & Clinical Findings — {currentStudy.test} (
                  {currentStudy.studyDate})
                </h3>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${getStatusBadge(
                  currentStudy.status
                )}`}
              >
                {currentStudy.findings.reportStatus}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { label: 'Lung Fields', value: currentStudy.findings.lungFields },
                {
                  label: 'Pleural Findings',
                  value: currentStudy.findings.pleuralFindings,
                },
                { label: 'Lung Nodules', value: currentStudy.findings.lungNodules },
                {
                  label: 'Airway Condition',
                  value: currentStudy.findings.airwayCondition,
                },
                {
                  label: 'Radiologist Impression',
                  value: currentStudy.findings.impression,
                },
                {
                  label: 'Report Status',
                  value: currentStudy.findings.reportStatus,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl bg-sky-50/50 border border-sky-100 p-3.5"
                >
                  <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                    {item.label}
                  </div>
                  <div className="mt-1 text-xs font-semibold text-slate-800">
                    {item.value || 'Not Available'}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Row: Imaging Trends & Recent Reports */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-7 rounded-2xl bg-white p-5 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 mb-3">
                Pulmonology Imaging Trends
              </h3>
              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={IMAGING_TRENDS}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="xray"
                      name="Chest X-Ray"
                      stroke="#0284c7"
                      strokeWidth={2}
                    />
                    <Line
                      type="monotone"
                      dataKey="ct"
                      name="CT Chest"
                      stroke="#0d9488"
                      strokeWidth={2}
                    />
                    <Line
                      type="monotone"
                      dataKey="hrct"
                      name="HRCT"
                      stroke="#06b6d4"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-white p-5 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 mb-3">
                Recent Radiology Reports
              </h3>
              <div className="space-y-2">
                {patientStudies.slice(0, 4).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => handleSelectStudy(s.id)}
                    className="w-full text-left flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/70 hover:bg-sky-50 px-3 py-2.5 transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-800 truncate">
                        {s.test}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {s.studyDate} • {s.summary}
                      </div>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${getStatusBadge(
                        s.status
                      )}`}
                    >
                      {s.status}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Request Imaging Modal */}
          {showRequestModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
              <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl border border-slate-100">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold text-slate-900">
                    Request Pulmonology Imaging
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowRequestModal(false)}
                    className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <form onSubmit={handleRequestImaging} className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Patient
                    </label>
                    <div className="rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-600 border border-slate-200">
                      {patient.name} ({patient.id})
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Imaging Modality
                    </label>
                    <select
                      value={newOrderTest}
                      onChange={(e) => setNewOrderTest(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800"
                    >
                      <option>Chest X-Ray</option>
                      <option>HRCT Chest</option>
                      <option>CT Chest (HRCT)</option>
                      <option>Lung Ultrasound</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Clinical Indication
                    </label>
                    <textarea
                      rows={3}
                      value={newOrderNotes}
                      onChange={(e) => setNewOrderNotes(e.target.value)}
                      placeholder="e.g., Evaluate persistent dyspnea or pleural effusion..."
                      className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-800 focus:border-cyan-500 focus:outline-none"
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowRequestModal(false)}
                      className="rounded-xl border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded-xl bg-cyan-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-cyan-700"
                    >
                      Submit Order
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}
    </SharedPatientShell>
  );
};
