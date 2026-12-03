import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  HeartHandshake,
  Lightbulb,
  Palette,
  Send,
  UserCheck,
  Users,
  Wallet,
} from 'lucide-react';
import { DOC_GUIDES, DocCategory, DocGuide } from '../../data/eduversamData';

interface GuidePageProps {
  guide: DocGuide;
  completedGuides: string[];
  onToggleComplete: (id: string) => void;
  onSelectGuide: (guide: DocGuide) => void;
  onBackHome: () => void;
  onStartExperience: () => void;
}

const GUIDE_ICON_MAP = {
  Building2,
  GraduationCap,
  CalendarDays,
  Users,
  UserCheck,
  HeartHandshake,
  ClipboardCheck,
  Wallet,
  Award,
  BarChart3,
};

const CATEGORY_HERO_THEMES: Record<
  DocCategory,
  { gradient: string; badgeBg: string; stepBg: string; border: string }
> = {
  Setup: {
    gradient: 'from-sky-600 via-blue-700 to-indigo-700',
    badgeBg: 'bg-sky-100 text-sky-900',
    stepBg: 'bg-sky-600',
    border: 'border-sky-200',
  },
  Academics: {
    gradient: 'from-emerald-600 via-teal-600 to-cyan-700',
    badgeBg: 'bg-emerald-100 text-emerald-900',
    stepBg: 'bg-emerald-600',
    border: 'border-emerald-200',
  },
  People: {
    gradient: 'from-violet-600 via-purple-600 to-fuchsia-700',
    badgeBg: 'bg-violet-100 text-violet-900',
    stepBg: 'bg-violet-600',
    border: 'border-violet-200',
  },
  Finance: {
    gradient: 'from-amber-500 via-orange-600 to-rose-600',
    badgeBg: 'bg-amber-100 text-amber-900',
    stepBg: 'bg-orange-600',
    border: 'border-amber-200',
  },
};

export const GuidePage: React.FC<GuidePageProps> = ({
  guide,
  completedGuides,
  onToggleComplete,
  onSelectGuide,
  onBackHome,
  onStartExperience,
}) => {
  const [clashFixed, setClashFixed] = useState(false);
  const [attendanceMap, setAttendanceMap] = useState<Record<string, boolean>>({
    'Aarav Sharma': true,
    'Ananya Verma': true,
    'Rohan Patel': false,
    'Zoya Khan': true,
    'Kabir Nair': true,
    'Priya Joshi': true,
  });
  const [attendanceSaved, setAttendanceSaved] = useState(false);
  const [feeAlertSent, setFeeAlertSent] = useState(false);
  const [brandHex, setBrandHex] = useState('#1D4ED8');

  useEffect(() => {
    setClashFixed(false);
    setAttendanceSaved(false);
    setFeeAlertSent(false);
  }, [guide.id]);

  const Icon = GUIDE_ICON_MAP[guide.iconName];
  const theme = CATEGORY_HERO_THEMES[guide.category];
  const currentIdx = DOC_GUIDES.findIndex((g) => g.id === guide.id);
  const prevGuide = currentIdx > 0 ? DOC_GUIDES[currentIdx - 1] : null;
  const nextGuide = currentIdx < DOC_GUIDES.length - 1 ? DOC_GUIDES[currentIdx + 1] : null;
  const isCompleted = completedGuides.includes(guide.id);
  const progressPct = Math.round((completedGuides.length / DOC_GUIDES.length) * 100);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-blue-50/40 pb-16">
      {/* Colorful Module Banner */}
      <div className={`bg-gradient-to-r ${theme.gradient} text-white`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <button
              type="button"
              onClick={onBackHome}
              className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer backdrop-blur-xs"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Manual Home</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleComplete(guide.id)}
              className={`min-h-[40px] px-4 py-1.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-all cursor-pointer ${
                isCompleted
                  ? 'bg-emerald-400 text-slate-950 shadow-sm'
                  : 'bg-white text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Check className="w-4 h-4" />
              <span>{isCompleted ? 'Completed' : 'Mark Guide Complete'}</span>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
            <span className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-xs border border-white/25 flex items-center justify-center shrink-0">
              <Icon className="w-7 h-7 text-white" />
            </span>
            <div className="space-y-1.5">
              <p className="text-xs sm:text-sm font-semibold text-white/90">
                {guide.category} <span aria-hidden="true">·</span> {guide.readTime}{' '}
                <span aria-hidden="true">·</span> Role: {guide.role}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
                {guide.title}
              </h1>
              <p className="text-sm sm:text-base text-white/90 max-w-2xl leading-relaxed">
                {guide.summary}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content + Module Switcher Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Walkthrough Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* Interactive Module Demo Card */}
            {guide.demoType === 'timetable' && (
              <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50/70 p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display text-base sm:text-lg font-bold text-slate-900">
                      Interactive Clash Detector Demo
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600">
                      See how EduVersam flags and fixes double-booked teachers automatically.
                    </p>
                  </div>
                  <span
                    className={`font-mono text-xs font-bold px-3 py-1 rounded-lg ${
                      clashFixed
                        ? 'bg-emerald-600 text-white'
                        : 'bg-amber-100 text-amber-900'
                    }`}
                  >
                    {clashFixed ? '0 Clashes' : '1 Clash Detected'}
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-white border border-emerald-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    {clashFixed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {clashFixed
                          ? 'Period 2 assigned to Vikram Singh (Free Slot)'
                          : 'Anita Sharma double-booked in Class 6A & 8B at 09:10 AM'}
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {clashFixed
                          ? 'Both class timetables updated and verified.'
                          : 'Tap Auto-Resolve to swap an available Science teacher.'}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setClashFixed((p) => !p)}
                    className="min-h-[42px] px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {clashFixed ? 'Reset Demo' : 'Auto-Resolve'}
                  </button>
                </div>
              </div>
            )}

            {guide.demoType === 'attendance' && (
              <div className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 to-blue-50/70 p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display text-base sm:text-lg font-bold text-slate-900">
                      Try 1-Tap Roll Call Demo
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Class 6 · Section A — tap any student card to mark Absent/Present.
                    </p>
                  </div>
                  <span className="font-mono text-xs font-bold text-indigo-800 bg-white px-3 py-1 rounded-lg border border-indigo-200 tabular-nums">
                    {Object.values(attendanceMap).filter(Boolean).length}/
                    {Object.keys(attendanceMap).length} Present
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                  {Object.entries(attendanceMap).map(([student, isPresent]) => (
                    <button
                      key={student}
                      type="button"
                      onClick={() => {
                        setAttendanceSaved(false);
                        setAttendanceMap((prev) => ({ ...prev, [student]: !prev[student] }));
                      }}
                      className={`min-h-[46px] px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        isPresent
                          ? 'bg-white border-emerald-300 text-slate-900'
                          : 'bg-rose-50 border-rose-300 text-rose-950'
                      }`}
                    >
                      <span className="text-xs sm:text-sm font-semibold truncate">{student}</span>
                      <span
                        className={`text-xs font-bold shrink-0 ${
                          isPresent ? 'text-emerald-700' : 'text-rose-700'
                        }`}
                      >
                        {isPresent ? 'Present' : 'Absent'}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-slate-600">
                    {attendanceSaved
                      ? 'Roll call locked & absentee parents notified.'
                      : 'Defaults all students present for fast morning roll call.'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setAttendanceSaved(true)}
                    className="min-h-[40px] px-4 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs sm:text-sm font-semibold cursor-pointer"
                  >
                    {attendanceSaved ? 'Saved & Notified ✓' : 'Submit Roll Call'}
                  </button>
                </div>
              </div>
            )}

            {guide.demoType === 'fees' && (
              <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50/70 p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display text-base sm:text-lg font-bold text-slate-900">
                      Defaulter Alert Simulator
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Preview overdue invoices and test sending a one-tap payment reminder.
                    </p>
                  </div>
                  <span className="font-mono text-xs font-bold text-orange-800 bg-white px-3 py-1 rounded-lg border border-orange-200 tabular-nums">
                    ₹14,200 Overdue
                  </span>
                </div>

                <div className="bg-white rounded-xl border border-amber-200/80 divide-y divide-slate-100">
                  <div className="p-3.5 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-slate-900">Rohan Patel · Class 7B</p>
                      <p className="text-xs text-slate-500">Tuition + Transport · Due 5 days ago</p>
                    </div>
                    <span className="font-mono text-sm font-bold text-rose-700 tabular-nums">
                      ₹4,400
                    </span>
                  </div>
                  <div className="p-3.5 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-slate-900">Kabir Nair · Class 9C</p>
                      <p className="text-xs text-slate-500">Quarter 3 Lab · Due 3 days ago</p>
                    </div>
                    <span className="font-mono text-sm font-bold text-rose-700 tabular-nums">
                      ₹9,800
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setFeeAlertSent(true)}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {feeAlertSent ? 'Payment Reminders Sent ✓' : 'Send Reminder to 2 Parents'}
                  </span>
                </button>
              </div>
            )}

            {guide.demoType === 'brand' && (
              <div className="rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 to-blue-50/70 p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Palette className="w-5 h-5 text-blue-700" />
                    <h2 className="font-display text-base sm:text-lg font-bold text-slate-900">
                      Live School Brand Color Preview
                    </h2>
                  </div>
                  <div className="flex items-center gap-2">
                    {['#1D4ED8', '#047857', '#9F1239', '#4338CA', '#B45309'].map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        aria-label={`Select color ${hex}`}
                        onClick={() => setBrandHex(hex)}
                        className={`w-7 h-7 rounded-full transition-transform cursor-pointer ${
                          brandHex === hex ? 'ring-2 ring-offset-2 ring-slate-900 scale-110' : ''
                        }`}
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>

                <div className="rounded-xl overflow-hidden border border-slate-200 bg-white">
                  <div
                    className="px-4 py-3 text-white flex items-center justify-between transition-colors"
                    style={{ backgroundColor: brandHex }}
                  >
                    <span className="font-display font-bold text-sm">
                      Sunrise Public School · Parent App
                    </span>
                    <span className="text-xs font-mono opacity-90">CBSE</span>
                  </div>
                  <div className="p-3.5 text-xs text-slate-600">
                    Every receipt, student ID card, and circular automatically matches this theme.
                  </div>
                </div>
              </div>
            )}

            {/* Step-by-Step Guide Cards */}
            <div className="space-y-4">
              <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                Step-by-Step Instructions
              </h2>

              <div className="space-y-3.5">
                {guide.steps.map((step, idx) => (
                  <div
                    key={step.heading}
                    className={`rounded-2xl border ${theme.border} bg-white p-5 flex items-start gap-4 shadow-2xs`}
                  >
                    <span
                      className={`w-9 h-9 rounded-xl ${theme.stepBg} text-white font-mono text-sm font-bold flex items-center justify-center shrink-0 tabular-nums`}
                    >
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">
                        {step.heading}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1 leading-relaxed">{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Practical Tip Highlight */}
            <div className="rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 via-orange-50/70 to-yellow-50/70 p-5 flex items-start gap-3.5">
              <span className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
                <Lightbulb className="w-5 h-5" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
                  Practical School Tip
                </p>
                <p className="text-sm sm:text-base font-medium text-slate-800 mt-1 leading-relaxed">
                  {guide.proTip}
                </p>
              </div>
            </div>

            {/* Prev / Next Navigation Footer */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              {prevGuide ? (
                <button
                  type="button"
                  onClick={() => onSelectGuide(prevGuide)}
                  className="min-h-[46px] px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-blue-300 text-sm font-semibold text-slate-800 inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous: {prevGuide.shortTitle}</span>
                </button>
              ) : (
                <div />
              )}

              {nextGuide ? (
                <button
                  type="button"
                  onClick={() => onSelectGuide(nextGuide)}
                  className="min-h-[46px] px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Next: {nextGuide.shortTitle}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onStartExperience}
                  className="min-h-[46px] px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Try Interactive School Setup</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Right Sidebar: All 10 Modules & Progress */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span>Manual Reading Progress</span>
                <span className="font-mono tabular-nums text-blue-700">
                  {completedGuides.length}/{DOC_GUIDES.length} ({progressPct}%)
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
              <p className="px-2 pb-1 text-xs font-bold uppercase tracking-wider text-slate-400">
                All 10 Modules
              </p>
              <div className="space-y-1">
                {DOC_GUIDES.map((item) => {
                  const ItemIcon = GUIDE_ICON_MAP[item.iconName];
                  const active = item.id === guide.id;
                  const done = completedGuides.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectGuide(item)}
                      className={`w-full min-h-[44px] px-3 py-2 rounded-xl flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-blue-600 text-white'
                          : 'hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <ItemIcon
                          className={`w-4 h-4 shrink-0 ${
                            active ? 'text-white' : item.accentText
                          }`}
                        />
                        <span className="text-xs sm:text-sm font-semibold truncate">
                          {item.shortTitle}
                        </span>
                      </span>
                      {done && (
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${
                            active ? 'text-emerald-200' : 'text-emerald-600'
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
