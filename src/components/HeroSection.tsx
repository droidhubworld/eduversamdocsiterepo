import React, { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onStartExperience: () => void;
}

type AudienceRole = 'Principal' | 'Teacher' | 'Accountant' | 'Parent';

const ROLE_COPY: Record<
  AudienceRole,
  { headlineTail: string; lead: string; summary: string }
> = {
  Principal: {
    headlineTail: 'school management system',
    lead: 'Your school brand, clash-free timetables & live reports',
    summary: 'configured in minutes without messy spreadsheets.',
  },
  Teacher: {
    headlineTail: 'daily classroom workflow',
    lead: '15-second attendance, live timetables & single-entry marks',
    summary: 'built for fast daily use on phone or laptop.',
  },
  Accountant: {
    headlineTail: 'fee collection & ledgers',
    lead: 'Automated monthly invoices, instant receipts & defaulter alerts',
    summary: 'so fee tracking stays accurate every single term.',
  },
  Parent: {
    headlineTail: 'parent & student updates',
    lead: 'Attendance, homework, fee receipts & school bus updates',
    summary: 'delivered clearly in 12 Indian languages.',
  },
};

const ROLES: AudienceRole[] = ['Principal', 'Teacher', 'Accountant', 'Parent'];

export const HeroSection: React.FC<HeroSectionProps> = ({ onStartExperience }) => {
  const [imgError, setImgError] = useState(false);
  const [activeRole, setActiveRole] = useState<AudienceRole>('Principal');

  const currentCopy = ROLE_COPY[activeRole];

  return (
    <section
      id="top"
      className="relative w-full overflow-hidden bg-gradient-to-b from-sky-100 via-sky-50 to-white border-b border-slate-200/70"
    >
      {/* Full-bleed hero artwork across mobile, tablet, and desktop */}
      {!imgError && (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <img
            src="/assets/aistudio/hero_3b81001c.png"
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-left md:object-[22%_bottom] lg:object-center"
          />
          {/* Crisp bright scrim keeping sky vivid while ensuring high text contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-sky-50/55 to-sky-50/35 md:bg-gradient-to-r md:from-white/85 md:via-sky-50/65 md:via-34% md:to-transparent lg:from-white/85 lg:via-sky-50/60 lg:via-32% lg:to-54% lg:to-transparent" />
        </div>
      )}

      {/* Full screen width container */}
      <div className="relative w-full px-4 sm:px-8 lg:px-10 xl:px-14 py-8 sm:py-11 lg:py-8 xl:py-10">
        <div className="w-full">
          {/* Primary Copy & Interactive Role Switcher — 50% width on md+ */}
          <div className="w-full md:w-[54%] lg:w-[50%] space-y-3.5 sm:space-y-4 lg:space-y-3">
            {/* Interactive Role Switcher */}
            <div className="flex flex-wrap items-center gap-2">
              <div
                role="tablist"
                aria-label="Tailor guide by school role"
                className="inline-flex items-center gap-0.5 p-1 rounded-xl bg-white/85 backdrop-blur-xs border border-blue-200/80 shadow-xs overflow-x-auto no-scrollbar max-w-full"
              >
                {ROLES.map((role) => (
                  <button
                    key={role}
                    type="button"
                    role="tab"
                    aria-selected={activeRole === role}
                    onClick={() => setActiveRole(role)}
                    className={`min-h-[32px] px-3 py-1 rounded-lg text-xs sm:text-[13px] font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      activeRole === role
                        ? 'bg-blue-700 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-950 hover:bg-sky-50'
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            <h1 className="font-display font-extrabold text-slate-950 tracking-tight leading-[1.12] text-[clamp(1.85rem,3.4vw,2.75rem)] lg:text-[clamp(1.95rem,2.85vw,2.75rem)]">
              Your complete guide to{' '}
              <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 bg-clip-text text-transparent">
                {currentCopy.headlineTail}
              </span>
            </h1>

            <p className="text-[15px] sm:text-base lg:text-[17px] text-slate-800 font-medium leading-relaxed tracking-[-0.01em] max-w-2xl">
              <strong className="font-bold text-slate-950">{currentCopy.lead}</strong>{' '}
              <span className="text-slate-700 font-semibold">— {currentCopy.summary}</span>
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row lg:flex-nowrap items-stretch sm:items-center gap-3 pt-0.5">
              <a
                href="#documentation"
                className="min-h-[46px] px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-800 hover:to-indigo-800 text-white font-semibold text-sm sm:text-[15px] inline-flex items-center justify-center gap-2 transition-all active:scale-[0.98] whitespace-nowrap shrink-0 shadow-sm shadow-blue-700/20"
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>Explore Documentation</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>

              <button
                type="button"
                onClick={onStartExperience}
                className="min-h-[46px] px-5 py-2.5 rounded-xl bg-white/95 hover:bg-amber-50 text-slate-900 font-semibold text-sm sm:text-[15px] border border-amber-300/90 hover:border-amber-400 inline-flex items-center justify-center gap-2 transition-all active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
              >
                <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Start Experience</span>
                <ArrowRight className="w-4 h-4 text-amber-700 shrink-0" />
              </button>
            </div>

            {/* Clean bold key highlights strip */}
            <div className="pt-2.5 mt-1 border-t border-slate-900/10 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs sm:text-sm font-bold text-slate-900">
              <a
                href="#documentation"
                className="inline-flex items-center gap-1.5 hover:text-blue-700 transition-colors whitespace-nowrap"
              >
                <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0" />
                <span>10 guided modules</span>
              </a>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0" />
                <span>12 Indian languages</span>
              </span>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0" />
                <span>Mobile &amp; desktop ready</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


