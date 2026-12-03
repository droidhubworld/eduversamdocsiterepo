import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Headphones,
  Play,
  Rocket,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  DOC_GUIDES,
  DocGuide,
  FAQ_ITEMS,
  SAMPLE_TEMPLATES,
  SUPPORTED_LANGUAGES,
  TUTORIAL_VIDEOS,
} from '../data/eduversamData';

/* Shared Modal Shell: Bottom-sheet style on mobile, centered dialog on sm+ */
interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidth?: string;
  children: React.ReactNode;
}

const ModalShell: React.FC<ModalShellProps> = ({
  open,
  onClose,
  title,
  subtitle,
  maxWidth = 'max-w-2xl',
  children,
}) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/50 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={`w-full ${maxWidth} bg-white rounded-t-3xl sm:rounded-2xl border border-slate-200 shadow-xl max-h-[90dvh] flex flex-col overflow-hidden`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile drag handle */}
        <div className="sm:hidden pt-2.5 pb-1 flex justify-center">
          <span className="w-10 h-1 rounded-full bg-slate-300" />
        </div>

        {/* Modal Header */}
        <div className="px-5 sm:px-6 py-3.5 sm:py-4 border-b border-slate-200/80 flex items-start justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 truncate">
              {title}
            </h3>
            {subtitle && <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1">{children}</div>
      </div>
    </div>
  );
};

/* 1. Documentation Guide Reader Modal */
interface GuideReaderModalProps {
  guide: DocGuide | null;
  completedGuides: string[];
  onToggleComplete: (id: string) => void;
  onSelectGuide: (guide: DocGuide) => void;
  onClose: () => void;
}

export const GuideReaderModal: React.FC<GuideReaderModalProps> = ({
  guide,
  completedGuides,
  onToggleComplete,
  onSelectGuide,
  onClose,
}) => {
  const [clashFixed, setClashFixed] = useState(false);

  useEffect(() => {
    setClashFixed(false);
  }, [guide?.id]);

  if (!guide) return null;

  const currentIdx = DOC_GUIDES.findIndex((g) => g.id === guide.id);
  const prevGuide = currentIdx > 0 ? DOC_GUIDES[currentIdx - 1] : null;
  const nextGuide = currentIdx < DOC_GUIDES.length - 1 ? DOC_GUIDES[currentIdx + 1] : null;
  const isCompleted = completedGuides.includes(guide.id);

  return (
    <ModalShell
      open={Boolean(guide)}
      onClose={onClose}
      title={guide.title}
      subtitle={`${guide.category} · ${guide.readTime} · For ${guide.role}`}
    >
      <div className="space-y-6">
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{guide.summary}</p>

        {/* Interactive Mini-Widget inside specific guides */}
        {guide.demoType === 'timetable' && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Clash Detector Demo
              </span>
              <span className="text-xs font-semibold text-slate-700">
                {clashFixed ? '0 Clashes Remaining' : '1 Teacher Clash Found'}
              </span>
            </div>
            <div className="p-3 rounded-lg bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                {clashFixed ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-slate-900">
                    {clashFixed
                      ? 'Period 2 assigned to Vikram Singh (Free Slot)'
                      : 'Anita Sharma scheduled in Class 6A & 8B at 09:10 AM'}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {clashFixed
                      ? 'Timetable updated across both class sections.'
                      : 'Tap auto-resolve to assign an available Science teacher.'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setClashFixed((prev) => !prev)}
                className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                {clashFixed ? 'Reset Demo' : 'Auto-Resolve'}
              </button>
            </div>
          </div>
        )}

        {/* Step-by-Step Instructions */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Step-by-Step Setup
          </h4>
          <ol className="space-y-3">
            {guide.steps.map((step, index) => (
              <li
                key={step.heading}
                className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 flex items-start gap-3.5"
              >
                <span className="w-7 h-7 rounded-lg bg-blue-700 text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                  0{index + 1}
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">{step.heading}</p>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Pro Tip */}
        <div className="rounded-xl border border-blue-200/80 bg-blue-50/60 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-800 mb-1">
            Practical Tip
          </p>
          <p className="text-sm text-slate-700 leading-relaxed">{guide.proTip}</p>
        </div>

        {/* Footer Actions: Mark Complete & Prev/Next */}
        <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onToggleComplete(guide.id)}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 border transition-colors cursor-pointer ${
              isCompleted
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-slate-900 border-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            <Check className="w-4 h-4" />
            <span>{isCompleted ? 'Marked as Read' : 'Mark Guide Complete'}</span>
          </button>

          <div className="flex items-center justify-between sm:justify-end gap-2">
            {prevGuide && (
              <button
                type="button"
                onClick={() => onSelectGuide(prevGuide)}
                className="min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
            )}
            {nextGuide && (
              <button
                type="button"
                onClick={() => onSelectGuide(nextGuide)}
                className="min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Next: {nextGuide.shortTitle}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </ModalShell>
  );
};

/* 2. Start Experience Interactive Wizard Modal */
interface StartExperienceModalProps {
  open: boolean;
  initialContact?: string;
  initialSchoolName?: string;
  onClose: () => void;
}

export const StartExperienceModal: React.FC<StartExperienceModalProps> = ({
  open,
  initialContact = '',
  initialSchoolName = '',
  onClose,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [schoolName, setSchoolName] = useState(initialSchoolName || 'Sunrise Public School');
  const [contact, setContact] = useState(initialContact || 'principal@sunriseschool.edu');
  const [board, setBoard] = useState('CBSE');
  const [language, setLanguage] = useState('English + Hindi');
  const [brandColor, setBrandColor] = useState('#1D4ED8');
  const [gradesRange, setGradesRange] = useState('Nursery – Class 12');

  useEffect(() => {
    if (open) {
      if (initialContact) setContact(initialContact);
      if (initialSchoolName) setSchoolName(initialSchoolName);
      setStep(1);
    }
  }, [open, initialContact, initialSchoolName]);

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Interactive School Setup"
      subtitle={`Step ${step} of 3 · Guided Experience`}
    >
      <div className="space-y-6">
        {/* Progress Bar */}
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3].map((num) => (
            <div
              key={num}
              className={`h-1.5 rounded-full transition-colors ${
                step >= num ? 'bg-amber-600' : 'bg-slate-200'
              }`}
            />
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-4">
            <div>
              <h4 className="font-display text-base font-bold text-slate-900">
                01. Basic School Details
              </h4>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                What you enter here builds your live sample portal—editable anytime later.
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  School Name
                </label>
                <input
                  type="text"
                  value={schoolName}
                  onChange={(e) => setSchoolName(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Admin Email or Phone
                </label>
                <input
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Education Board
                  </label>
                  <select
                    value={board}
                    onChange={(e) => setBoard(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-blue-600"
                  >
                    <option value="CBSE">CBSE</option>
                    <option value="ICSE">ICSE</option>
                    <option value="State Board">State Board</option>
                    <option value="IB / Cambridge">IB / Cambridge</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Classes Offered
                  </label>
                  <select
                    value={gradesRange}
                    onChange={(e) => setGradesRange(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-blue-600"
                  >
                    <option value="Nursery – Class 5">Nursery – Class 5</option>
                    <option value="Nursery – Class 10">Nursery – Class 10</option>
                    <option value="Nursery – Class 12">Nursery – Class 12</option>
                    <option value="Class 6 – Class 12">Class 6 – Class 12</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Next: Brand &amp; Language</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <h4 className="font-display text-base font-bold text-slate-900">
                02. Make it your school's brand
              </h4>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Pick a primary accent color and default language for parent notices.
              </p>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-2">
                School Brand Color
              </span>
              <div className="flex flex-wrap gap-2.5">
                {[
                  { label: 'Royal Blue', hex: '#1D4ED8' },
                  { label: 'Forest Emerald', hex: '#047857' },
                  { label: 'Crimson Crest', hex: '#9F1239' },
                  { label: 'Deep Indigo', hex: '#4338CA' },
                  { label: 'Warm Amber', hex: '#B45309' },
                ].map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    onClick={() => setBrandColor(c.hex)}
                    className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-2 cursor-pointer ${
                      brandColor === c.hex
                        ? 'border-slate-900 bg-slate-100 text-slate-900'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full shrink-0"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span>{c.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Parent App Language
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-blue-600"
              >
                {SUPPORTED_LANGUAGES.map((l) => (
                  <option key={l.code} value={`${l.name} (${l.native})`}>
                    {l.name} · {l.native}
                  </option>
                ))}
              </select>
            </div>

            <div className="pt-2 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Preview Live Portal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-emerald-700">
              <Sparkles className="w-5 h-5" />
              <h4 className="font-display text-base font-bold text-slate-900">
                03. Your School Preview is Ready
              </h4>
            </div>

            {/* Live Branded Preview Card */}
            <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-xs">
              <div
                className="px-4 py-3 text-white flex items-center justify-between"
                style={{ backgroundColor: brandColor }}
              >
                <div>
                  <p className="font-display font-bold text-sm sm:text-base">
                    {schoolName || 'Your School'}
                  </p>
                  <p className="text-[11px] opacity-90">
                    {board} · {gradesRange}
                  </p>
                </div>
                <span className="text-[11px] font-mono bg-white/20 px-2 py-0.5 rounded">
                  Live Draft
                </span>
              </div>
              <div className="p-4 grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/70">
                  <p className="text-slate-500">Admin</p>
                  <p className="font-semibold text-slate-900 truncate mt-0.5">{contact}</p>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/70">
                  <p className="text-slate-500">Language</p>
                  <p className="font-semibold text-slate-900 truncate mt-0.5">{language}</p>
                </div>
                <div className="col-span-2 sm:col-span-1 p-2.5 rounded-lg bg-emerald-50 border border-emerald-200/70">
                  <p className="text-emerald-700">Modules Active</p>
                  <p className="font-semibold text-emerald-900 mt-0.5">All 10 Ready</p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Adjust Brand
              </button>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Rocket className="w-4 h-4" />
                <span>Done — Explore User Manual</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </ModalShell>
  );
};

/* 3. Tutorials & Sample CSV Downloads Modal */
interface TutorialsModalProps {
  open: boolean;
  initialTab: 'videos' | 'templates';
  onClose: () => void;
}

export const TutorialsModal: React.FC<TutorialsModalProps> = ({ open, initialTab, onClose }) => {
  const [tab, setTab] = useState<'videos' | 'templates'>(initialTab);
  const [activeVideoId, setActiveVideoId] = useState(TUTORIAL_VIDEOS[0].id);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  useEffect(() => {
    if (open) setTab(initialTab);
  }, [open, initialTab]);

  const handleDownloadCsv = (filename: string, content: string, id: string) => {
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setDownloadedId(id);
    setTimeout(() => setDownloadedId(null), 2500);
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Video Tutorials & Sample Data"
      subtitle="Watch guided walkthroughs or download ready-to-use Excel/CSV import templates."
    >
      <div className="space-y-5">
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
          <button
            type="button"
            onClick={() => setTab('videos')}
            className={`flex-1 min-h-[40px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              tab === 'videos' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            Video Walkthroughs (4)
          </button>
          <button
            type="button"
            onClick={() => setTab('templates')}
            className={`flex-1 min-h-[40px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              tab === 'templates' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            Sample CSV Templates (3)
          </button>
        </div>

        {tab === 'videos' && (
          <div className="space-y-3">
            {TUTORIAL_VIDEOS.map((vid) => {
              const isSelected = activeVideoId === vid.id;
              return (
                <div
                  key={vid.id}
                  className={`rounded-xl border transition-colors ${
                    isSelected
                      ? 'border-blue-300 bg-blue-50/40'
                      : 'border-slate-200 bg-white hover:bg-slate-50/60'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveVideoId(vid.id)}
                    className="w-full p-4 text-left flex items-start justify-between gap-3 cursor-pointer"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                          isSelected ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        <Play className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{vid.title}</p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {vid.module} · <span className="font-mono tabular-nums">{vid.duration}</span>
                        </p>
                      </div>
                    </div>
                  </button>

                  {isSelected && (
                    <div className="px-4 pb-4 pt-1 border-t border-blue-100/80 space-y-2.5">
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {vid.summary}
                      </p>
                      <ul className="space-y-1.5">
                        {vid.keyTakeaways.map((point) => (
                          <li
                            key={point}
                            className="text-xs text-slate-700 flex items-center gap-2"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {tab === 'templates' && (
          <div className="space-y-3">
            {SAMPLE_TEMPLATES.map((tpl) => {
              const isDownloaded = downloadedId === tpl.id;
              return (
                <div
                  key={tpl.id}
                  className="rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white"
                >
                  <div className="flex items-start gap-3">
                    <span className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-100 flex items-center justify-center shrink-0">
                      <FileSpreadsheet className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{tpl.name}</p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        <span className="font-mono">{tpl.filename}</span> · {tpl.rowsCount}
                      </p>
                      <p className="text-xs text-slate-600 mt-1">{tpl.description}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDownloadCsv(tpl.filename, tpl.csvContent, tpl.id)}
                    className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 shrink-0 transition-colors cursor-pointer ${
                      isDownloaded
                        ? 'bg-emerald-700 text-white'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    {isDownloaded ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Downloaded</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        <span>Download CSV</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </ModalShell>
  );
};

/* 4. Quick Search Modal (Mobile & Keyboard) */
interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectGuide: (guide: DocGuide) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ open, onClose, onSelectGuide }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const q = query.trim().toLowerCase();
  const matchedGuides = DOC_GUIDES.filter(
    (g) =>
      !q ||
      g.title.toLowerCase().includes(q) ||
      g.summary.toLowerCase().includes(q) ||
      g.category.toLowerCase().includes(q)
  );
  const matchedFaqs = FAQ_ITEMS.filter(
    (f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)
  );

  return (
    <ModalShell open={open} onClose={onClose} title="Search User Manual" maxWidth="max-w-xl">
      <div className="space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a feature or question (e.g. fees, attendance, CSV)..."
            className="w-full min-h-[46px] pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div className="space-y-2 max-h-[55vh] overflow-y-auto">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Documentation Modules ({matchedGuides.length})
          </p>
          {matchedGuides.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => {
                onSelectGuide(g);
                onClose();
              }}
              className="w-full p-3 rounded-xl border border-slate-200/80 hover:border-blue-300 hover:bg-blue-50/40 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer"
            >
              <div>
                <p className="text-sm font-bold text-slate-900">{g.title}</p>
                <p className="text-xs text-slate-500 line-clamp-1">{g.summary}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
            </button>
          ))}

          {q && matchedFaqs.length > 0 && (
            <div className="pt-3 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Matching FAQs ({matchedFaqs.length})
              </p>
              {matchedFaqs.map((f) => (
                <div key={f.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                  <p className="text-xs font-bold text-slate-900">{f.question}</p>
                  <p className="text-xs text-slate-600 mt-1">{f.answer}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </ModalShell>
  );
};

/* 5. Support & Sign In Modals */
interface SupportModalProps {
  open: boolean;
  onClose: () => void;
}

export const SupportModal: React.FC<SupportModalProps> = ({ open, onClose }) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setContact('');
    setMessage('');
    onClose();
  };

  return (
    <ModalShell
      open={open}
      onClose={resetAndClose}
      title="Contact EduVersam Support"
      subtitle="Get guided help with school migration, timetable rules, or fee setup."
      maxWidth="max-w-lg"
    >
      {submitted ? (
        <div className="py-6 text-center space-y-3">
          <span className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 inline-flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </span>
          <h4 className="font-display text-lg font-bold text-slate-900">Request Received</h4>
          <p className="text-sm text-slate-600">
            Thank you, {name}. Our school onboarding team will reach out at{' '}
            <span className="font-semibold text-slate-900">{contact}</span> shortly.
          </p>
          <button
            type="button"
            onClick={resetAndClose}
            className="mt-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold cursor-pointer"
          >
            Back to Manual
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="rounded-xl bg-blue-50/70 border border-blue-200/80 p-3 flex items-center gap-3 text-xs text-slate-700">
            <Headphones className="w-5 h-5 text-blue-700 shrink-0" />
            <span>Support hours: Monday – Saturday, 9:00 AM to 7:00 PM IST.</span>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name</label>
            <input
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Rajesh Sharma"
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Phone or Email
            </label>
            <input
              required
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="9876543210 or name@school.com"
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              How can we help?
            </label>
            <textarea
              required
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us which module or import step you need help with..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600"
            />
          </div>
          <button
            type="submit"
            className="w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm cursor-pointer"
          >
            Send Support Request
          </button>
        </form>
      )}
    </ModalShell>
  );
};

interface SignInModalProps {
  open: boolean;
  onClose: () => void;
  onStartNewSchool: () => void;
}

export const SignInModal: React.FC<SignInModalProps> = ({ open, onClose, onStartNewSchool }) => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim() || password.length < 4) {
      setStatusMsg('Enter your registered email/phone and password.');
      return;
    }
    setStatusMsg('Signed in to Demo School Preview.');
    setTimeout(() => {
      setStatusMsg('');
      onClose();
    }, 900);
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Sign in to EduVersam"
      subtitle="Access your school admin, teacher, or parent portal."
      maxWidth="max-w-md"
    >
      <form onSubmit={handleSignIn} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            School Email or Mobile
          </label>
          <input
            type="text"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="admin@school.com"
            className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600"
          />
        </div>
        {statusMsg && (
          <p className="text-xs font-medium text-blue-700 bg-blue-50 px-3 py-2 rounded-lg">
            {statusMsg}
          </p>
        )}
        <button
          type="submit"
          className="w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm cursor-pointer"
        >
          Sign in
        </button>

        <div className="pt-2 border-t border-slate-100 text-center">
          <p className="text-xs text-slate-500">
            Setting up a new school?{' '}
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartNewSchool();
              }}
              className="font-semibold text-blue-700 hover:underline cursor-pointer"
            >
              Start Experience instead
            </button>
          </p>
        </div>
      </form>
    </ModalShell>
  );
};
