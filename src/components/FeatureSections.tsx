import React, { useState } from 'react';
import {
  ArrowUpRight,
  CalendarCog,
  CheckCircle2,
  ChevronDown,
  Clock,
  Download,
  Eye,
  FileSpreadsheet,
  Globe,
  Layers,
  MessageCircleQuestion,
  Palette,
  PencilLine,
  Rocket,
  ShieldCheck,
  Smartphone,
  XCircle,
} from 'lucide-react';
import {
  COMPARISON_ROWS,
  DOC_GUIDES,
  DocGuide,
  FAQ_ITEMS,
  HOW_IT_WORKS_STEPS,
  SCHOOL_GAINS,
  SUPPORTED_LANGUAGES,
} from '../data/eduversamData';

interface FeatureSectionsProps {
  onSelectGuide: (guide: DocGuide) => void;
  onStartExperience: () => void;
  onOpenTemplates: () => void;
}

const GAIN_ICONS = {
  Clock,
  Layers,
  Smartphone,
  ShieldCheck,
};

const STEP_ICONS = {
  '01': Eye,
  '02': PencilLine,
  '03': Rocket,
};

const BRAND_SWATCHES = [
  { name: 'Cobalt Blue', hex: '#1D4ED8', bg: 'bg-blue-700', ring: 'ring-blue-300' },
  { name: 'Emerald Green', hex: '#047857', bg: 'bg-emerald-700', ring: 'ring-emerald-300' },
  { name: 'Maroon Crest', hex: '#9F1239', bg: 'bg-rose-800', ring: 'ring-rose-300' },
  { name: 'Royal Indigo', hex: '#4338CA', bg: 'bg-indigo-700', ring: 'ring-indigo-300' },
];

export const FeatureSections: React.FC<FeatureSectionsProps> = ({
  onSelectGuide,
  onStartExperience,
  onOpenTemplates,
}) => {
  const [selectedBrandIdx, setSelectedBrandIdx] = useState(0);
  const [selectedLangIdx, setSelectedLangIdx] = useState(1); // Default Hindi preview
  const [mobileCompareMode, setMobileCompareMode] = useState<'both' | 'after' | 'before'>('both');
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const openGuideById = (id: string) => {
    const found = DOC_GUIDES.find((g) => g.id === id);
    if (found) onSelectGuide(found);
  };

  return (
    <div className="space-y-14 sm:space-y-20 pb-12 sm:pb-16">
      {/* 1. How it works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            How it works
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Learn by watching, configure one simple prompt at a time, and launch when ready.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {HOW_IT_WORKS_STEPS.map((step) => {
            const StepIcon = STEP_ICONS[step.number as keyof typeof STEP_ICONS] || Eye;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() =>
                  step.number === '02' ? onStartExperience() : openGuideById(step.guideId)
                }
                className={`group text-left rounded-2xl border p-5 sm:p-6 transition-all hover:shadow-sm hover:-translate-y-0.5 cursor-pointer flex flex-col justify-between ${step.tint}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg text-xs font-mono font-semibold tabular-nums ${step.badgeBg}`}
                    >
                      <StepIcon className="w-3.5 h-3.5" />
                      <span>Step {step.number}</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-slate-700 transition-colors" />
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 mt-0.5">{step.subtitle}</p>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{step.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. What your school gains */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            What your school gains
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Practical everyday time savings for principals, teachers, accountants, and parents.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {SCHOOL_GAINS.map((gain) => {
            const Icon = GAIN_ICONS[gain.iconName];
            return (
              <div
                key={gain.title}
                className={`rounded-2xl border p-5 sm:p-6 flex flex-col justify-between ${gain.surface}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${gain.iconBg}`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="font-mono text-xs font-medium text-slate-600 tabular-nums">
                      {gain.metric}
                    </span>
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">
                    {gain.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{gain.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Things you will not find everywhere */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Things you will not find everywhere
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Built specifically around how Indian schools operate—on every screen size.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {/* Card 1: Make it your school's brand (Interactive Swatch) */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <span className="w-10 h-10 rounded-xl bg-rose-50 text-rose-700 border border-rose-100 flex items-center justify-center shrink-0">
                <Palette className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  Make it your school's brand
                </h3>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                  Pick your colours and logo; every screen, receipt, and ID card follows them.
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {BRAND_SWATCHES.map((swatch, idx) => (
                  <button
                    key={swatch.name}
                    type="button"
                    onClick={() => setSelectedBrandIdx(idx)}
                    aria-label={`Preview ${swatch.name}`}
                    className={`w-7 h-7 rounded-full ${swatch.bg} transition-transform cursor-pointer ${
                      selectedBrandIdx === idx ? `ring-2 ring-offset-2 ${swatch.ring} scale-110` : ''
                    }`}
                  />
                ))}
              </div>
              <span
                className="text-xs font-semibold px-2.5 py-1 rounded-md text-white transition-colors"
                style={{ backgroundColor: BRAND_SWATCHES[selectedBrandIdx].hex }}
              >
                {BRAND_SWATCHES[selectedBrandIdx].name}
              </span>
            </div>
          </div>

          {/* Card 2: Ask your school */}
          <button
            type="button"
            onClick={() => openGuideById('reports')}
            className="text-left bg-white rounded-2xl border border-slate-200/90 hover:border-blue-300 p-5 sm:p-6 flex items-start gap-3.5 transition-colors cursor-pointer"
          >
            <span className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 border border-blue-100 flex items-center justify-center shrink-0">
              <MessageCircleQuestion className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">Ask your school</h3>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                Type a question in plain words—like "Class 8 fee defaulters"—and get answers from
                your own data.
              </p>
            </div>
          </button>

          {/* Card 3: Timetable that builds itself */}
          <button
            type="button"
            onClick={() => openGuideById('timetable')}
            className="text-left bg-white rounded-2xl border border-slate-200/90 hover:border-emerald-300 p-5 sm:p-6 flex items-start gap-3.5 transition-colors cursor-pointer"
          >
            <span className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-100 flex items-center justify-center shrink-0">
              <CalendarCog className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">
                Timetable that builds itself
              </h3>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                Set the rules once; teacher and classroom clashes are caught automatically for you.
              </p>
            </div>
          </button>

          {/* Card 4: Reports you design */}
          <button
            type="button"
            onClick={() => openGuideById('reports')}
            className="text-left bg-white rounded-2xl border border-slate-200/90 hover:border-amber-300 p-5 sm:p-6 flex items-start gap-3.5 transition-colors cursor-pointer"
          >
            <span className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 border border-amber-100 flex items-center justify-center shrink-0">
              <FileSpreadsheet className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">Reports you design</h3>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                Pick the exact columns and filters you want, then print, share, or download.
              </p>
            </div>
          </button>

          {/* Card 5: 12 languages (Interactive language preview) */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 flex flex-col justify-between gap-3">
            <div className="flex items-start gap-3.5">
              <span className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 border border-sky-100 flex items-center justify-center shrink-0">
                <Globe className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">12 languages</h3>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                  English, Hindi, and ten more Indian languages for parent notices &amp; menus.
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-2">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                {SUPPORTED_LANGUAGES.slice(0, 6).map((lang, idx) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setSelectedLangIdx(idx)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      selectedLangIdx === idx
                        ? 'bg-sky-700 text-white'
                        : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {lang.native}
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-700 bg-slate-50 rounded-lg px-2.5 py-1.5 border border-slate-200/70 truncate">
                {SUPPORTED_LANGUAGES[selectedLangIdx].sample}
              </p>
            </div>
          </div>

          {/* Card 6: Your data stays yours */}
          <button
            type="button"
            onClick={onOpenTemplates}
            className="text-left bg-white rounded-2xl border border-slate-200/90 hover:border-violet-300 p-5 sm:p-6 flex items-start gap-3.5 transition-colors cursor-pointer"
          >
            <span className="w-10 h-10 rounded-xl bg-violet-50 text-violet-700 border border-violet-100 flex items-center justify-center shrink-0">
              <Download className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">
                Your data stays yours
              </h3>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                Zero lock-in. Export your student, attendance, and fee spreadsheets whenever you want.
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* 4. Before and with EduVersam (Mobile-first + Desktop Table) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Before and with EduVersam
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            See how daily school work changes when registers move into one shared system.
          </p>
        </div>

        {/* Mobile Segmented Filter (visible < md) */}
        <div className="flex md:hidden items-center justify-center gap-1 p-1 bg-slate-200/70 rounded-xl mb-5 max-w-xs mx-auto">
          <button
            type="button"
            onClick={() => setMobileCompareMode('both')}
            className={`flex-1 min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              mobileCompareMode === 'both' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            Compare
          </button>
          <button
            type="button"
            onClick={() => setMobileCompareMode('after')}
            className={`flex-1 min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              mobileCompareMode === 'after'
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'text-slate-600'
            }`}
          >
            EduVersam
          </button>
          <button
            type="button"
            onClick={() => setMobileCompareMode('before')}
            className={`flex-1 min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              mobileCompareMode === 'before'
                ? 'bg-rose-700 text-white shadow-xs'
                : 'text-slate-600'
            }`}
          >
            Registers
          </button>
        </div>

        {/* Desktop Column Headers (visible md+) */}
        <div className="hidden md:grid grid-cols-2 gap-4 mb-4">
          <div className="rounded-xl bg-rose-50 border border-rose-200/80 py-3 px-4 text-center">
            <span className="text-sm font-bold text-rose-900">Registers and Excel</span>
          </div>
          <div className="rounded-xl bg-emerald-50 border border-emerald-200/80 py-3 px-4 text-center">
            <span className="text-sm font-bold text-emerald-900">With EduVersam</span>
          </div>
        </div>

        {/* Comparison Rows */}
        <div className="space-y-3 sm:space-y-4">
          {COMPARISON_ROWS.map((row) => (
            <div
              key={row.category}
              className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                {row.category}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                {/* Before column */}
                {(mobileCompareMode === 'both' || mobileCompareMode === 'before') && (
                  <div className="rounded-xl bg-rose-50/70 border border-rose-200/70 p-3.5 flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="md:hidden block text-[11px] font-bold uppercase tracking-wider text-rose-700 mb-0.5">
                        Before · Registers &amp; Excel
                      </span>
                      <p className="text-sm text-slate-700 leading-relaxed">{row.before}</p>
                    </div>
                  </div>
                )}

                {/* With EduVersam column */}
                {(mobileCompareMode === 'both' || mobileCompareMode === 'after') && (
                  <div className="rounded-xl bg-emerald-50/75 border border-emerald-200/80 p-3.5 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="md:hidden block text-[11px] font-bold uppercase tracking-wider text-emerald-800 mb-0.5">
                        With EduVersam
                      </span>
                      <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                        {row.withEduVersam}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FAQs Section */}
      <section id="faqs" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="text-center mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Frequently asked questions
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Quick answers for school principals, coordinators, and parents.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 divide-y divide-slate-200/80 overflow-hidden">
          {FAQ_ITEMS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                  className="w-full min-h-[56px] px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-900">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-blue-700' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
