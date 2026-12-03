import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Globe,
  Palette,
  Rocket,
  School,
  Sparkles,
} from 'lucide-react';
import { SUPPORTED_LANGUAGES } from '../../data/eduversamData';

interface StartExperiencePageProps {
  initialContact?: string;
  initialSchoolName?: string;
  onBackHome: () => void;
  onExploreDocs: () => void;
}

const BRAND_COLORS = [
  { label: 'Royal Blue', hex: '#1D4ED8' },
  { label: 'Forest Emerald', hex: '#047857' },
  { label: 'Crimson Crest', hex: '#9F1239' },
  { label: 'Deep Indigo', hex: '#4338CA' },
  { label: 'Warm Amber', hex: '#B45309' },
];

export const StartExperiencePage: React.FC<StartExperiencePageProps> = ({
  initialContact = '',
  initialSchoolName = '',
  onBackHome,
  onExploreDocs,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [schoolName, setSchoolName] = useState(initialSchoolName || 'Sunrise Public School');
  const [contact, setContact] = useState(initialContact || 'principal@sunriseschool.edu');
  const [board, setBoard] = useState('CBSE');
  const [gradesRange, setGradesRange] = useState('Nursery – Class 12');
  const [brandColor, setBrandColor] = useState('#1D4ED8');
  const [selectedLangCode, setSelectedLangCode] = useState('HI');
  const [launched, setLaunched] = useState(false);

  useEffect(() => {
    if (initialContact) setContact(initialContact);
    if (initialSchoolName) setSchoolName(initialSchoolName);
  }, [initialContact, initialSchoolName]);

  const activeLanguage =
    SUPPORTED_LANGUAGES.find((l) => l.code === selectedLangCode) || SUPPORTED_LANGUAGES[0];

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/60 via-white to-sky-50/50 pb-16">
      {/* Colorful Warm Header Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10 relative z-10">
          <button
            type="button"
            onClick={onBackHome}
            className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors mb-5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Manual Home</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-2">
              <p className="text-xs sm:text-sm font-semibold text-amber-100">
                Interactive School Setup <span aria-hidden="true">·</span> Step {step} of 3
              </p>
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
                Configure your school in minutes
              </h1>
              <p className="text-sm sm:text-base text-white/90 max-w-xl leading-relaxed">
                Test your school name, colors, classes, and regional parent language with a live
                interactive portal preview.
              </p>
            </div>

            <div className="lg:col-span-5 hidden sm:flex justify-end">
              <div className="w-72 rounded-2xl overflow-hidden bg-[#FFF5E7] p-2 shadow-lg border border-white/30">
                <img
                  src="/assets/aistudio/laptop1_ec608d15.png"
                  alt="EduVersam interactive setup preview"
                  referrerPolicy="no-referrer"
                  className="w-full h-36 object-cover object-[72%_center] rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Wizard + Live Branded Portal Preview */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Stepper Pills */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-8">
          {[
            { num: 1 as const, label: '01. School Info' },
            { num: 2 as const, label: '02. Brand & Language' },
            { num: 3 as const, label: '03. Go Live' },
          ].map((item) => (
            <button
              key={item.num}
              type="button"
              onClick={() => setStep(item.num)}
              className={`min-h-[46px] px-3 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                step === item.num
                  ? 'bg-amber-600 border-amber-600 text-white shadow-sm'
                  : step > item.num
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form Column */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-amber-200/80 p-5 sm:p-7 shadow-2xs space-y-6">
            {step === 1 && (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                    <School className="w-5 h-5" />
                  </span>
                  <div>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                      Basic School Profile
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500">
                      Everything here updates the live preview on the right.
                    </p>
                  </div>
                </div>

                <div className="space-y-3.5 pt-1">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      School Name
                    </label>
                    <input
                      type="text"
                      value={schoolName}
                      onChange={(e) => setSchoolName(e.target.value)}
                      className="w-full min-h-[46px] px-4 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-100"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Principal / Admin Email or Phone
                    </label>
                    <input
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      className="w-full min-h-[46px] px-4 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-100"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Board</label>
                      <select
                        value={board}
                        onChange={(e) => setBoard(e.target.value)}
                        className="w-full min-h-[46px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-amber-600"
                      >
                        <option value="CBSE">CBSE</option>
                        <option value="ICSE">ICSE</option>
                        <option value="State Board">State Board</option>
                        <option value="IB / Cambridge">IB / Cambridge</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Classes Offered
                      </label>
                      <select
                        value={gradesRange}
                        onChange={(e) => setGradesRange(e.target.value)}
                        className="w-full min-h-[46px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-amber-600"
                      >
                        <option value="Nursery – Class 5">Nursery – Class 5</option>
                        <option value="Nursery – Class 10">Nursery – Class 10</option>
                        <option value="Nursery – Class 12">Nursery – Class 12</option>
                        <option value="Class 6 – Class 12">Class 6 – Class 12</option>
                      </select>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-full min-h-[48px] px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Continue to Brand &amp; Language</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center">
                    <Palette className="w-5 h-5" />
                  </span>
                  <div>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                      Brand Color &amp; Regional Language
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500">
                      Every receipt, parent notice, and screen adapts automatically.
                    </p>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-bold text-slate-700 mb-2">
                    Pick School Accent Color
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {BRAND_COLORS.map((c) => (
                      <button
                        key={c.hex}
                        type="button"
                        onClick={() => setBrandColor(c.hex)}
                        className={`min-h-[42px] px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-2 cursor-pointer ${
                          brandColor === c.hex
                            ? 'border-slate-900 bg-slate-100 text-slate-900'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full shrink-0"
                          style={{ backgroundColor: c.hex }}
                        />
                        <span>{c.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">
                    <span className="inline-flex items-center gap-1.5">
                      <Globe className="w-4 h-4 text-sky-700" />
                      <span>Choose Parent App Language (12 Supported)</span>
                    </span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {SUPPORTED_LANGUAGES.map((lang) => (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => setSelectedLangCode(lang.code)}
                        className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-semibold text-left transition-colors cursor-pointer ${
                          selectedLangCode === lang.code
                            ? 'bg-sky-700 border-sky-700 text-white'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-sky-50'
                        }`}
                      >
                        {lang.name} · {lang.native}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="min-h-[46px] px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-50 cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="flex-1 min-h-[46px] px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Review &amp; Go Live</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <Sparkles className="w-5 h-5" />
                  </span>
                  <div>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                      {launched ? 'School Workspace Ready!' : 'Ready to Launch'}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500">
                      All 10 school modules are pre-configured with your preferences.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 space-y-2 text-sm">
                  <p className="flex items-center gap-2 font-semibold text-emerald-900">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                    <span>Isolated cloud database created for {schoolName}</span>
                  </p>
                  <p className="flex items-center gap-2 font-semibold text-emerald-900">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                    <span>1-tap Attendance, Fee Defaulters &amp; Timetable enabled</span>
                  </p>
                  <p className="flex items-center gap-2 font-semibold text-emerald-900">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                    <span>Parent App circulars active in {activeLanguage.name}</span>
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => setLaunched(true)}
                    className="flex-1 min-h-[48px] px-5 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Rocket className="w-4 h-4" />
                    <span>{launched ? 'Workspace Launched ✓' : 'Go Live Now'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onExploreDocs}
                    className="min-h-[48px] px-5 py-3 rounded-xl border border-slate-300 text-slate-800 hover:bg-slate-50 font-semibold text-sm cursor-pointer"
                  >
                    Browse 10 Guides
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Live Branded School Portal Preview */}
          <div className="lg:col-span-6 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
              <div
                className="p-5 text-white transition-colors"
                style={{ backgroundColor: brandColor }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs uppercase tracking-wider opacity-85 font-semibold">
                      Live School Portal Preview
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-bold mt-0.5">
                      {schoolName || 'Your School Name'}
                    </h3>
                  </div>
                  <span className="px-3 py-1 rounded-lg bg-white/20 text-xs font-mono font-semibold">
                    {board}
                  </span>
                </div>
                <p className="text-xs opacity-90 mt-2">
                  {gradesRange} · Admin: {contact}
                </p>
              </div>

              <div className="p-5 space-y-4">
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-xl bg-sky-50 border border-sky-200/80 p-3">
                    <p className="font-mono text-lg font-bold text-sky-900 tabular-nums">10</p>
                    <p className="text-xs font-medium text-sky-700">Modules</p>
                  </div>
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200/80 p-3">
                    <p className="font-mono text-lg font-bold text-emerald-900 tabular-nums">
                      15s
                    </p>
                    <p className="text-xs font-medium text-emerald-700">Roll Call</p>
                  </div>
                  <div className="rounded-xl bg-amber-50 border border-amber-200/80 p-3">
                    <p className="font-mono text-lg font-bold text-amber-900 tabular-nums">12</p>
                    <p className="text-xs font-medium text-amber-700">Languages</p>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Sample Parent Circular ({activeLanguage.name})
                  </p>
                  <p className="text-sm font-semibold text-slate-900">{activeLanguage.sample}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
