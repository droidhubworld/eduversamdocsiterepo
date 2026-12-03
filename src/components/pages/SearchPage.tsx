import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  FileSpreadsheet,
  HelpCircle,
  PlayCircle,
  Search,
  X,
} from 'lucide-react';
import {
  DOC_GUIDES,
  DocGuide,
  FAQ_ITEMS,
  SAMPLE_TEMPLATES,
  TUTORIAL_VIDEOS,
} from '../../data/eduversamData';

interface SearchPageProps {
  onBackHome: () => void;
  onSelectGuide: (guide: DocGuide) => void;
  onOpenTutorials: (tab: 'videos' | 'templates') => void;
}

export const SearchPage: React.FC<SearchPageProps> = ({
  onBackHome,
  onSelectGuide,
  onOpenTutorials,
}) => {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const matchedGuides = DOC_GUIDES.filter(
    (g) =>
      !q ||
      g.title.toLowerCase().includes(q) ||
      g.summary.toLowerCase().includes(q) ||
      g.category.toLowerCase().includes(q)
  );
  const matchedVideos = TUTORIAL_VIDEOS.filter(
    (v) =>
      !q ||
      v.title.toLowerCase().includes(q) ||
      v.summary.toLowerCase().includes(q) ||
      v.module.toLowerCase().includes(q)
  );
  const matchedTemplates = SAMPLE_TEMPLATES.filter(
    (t) =>
      !q ||
      t.name.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q)
  );
  const matchedFaqs = FAQ_ITEMS.filter(
    (f) => !q || f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50/70 via-white to-indigo-50/40 pb-16">
      {/* Colorful Search Header */}
      <div className="bg-gradient-to-r from-blue-700 via-cyan-600 to-teal-600 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10 space-y-5">
          <button
            type="button"
            onClick={onBackHome}
            className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Manual Home</span>
          </button>

          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
              Search EduVersam Manual
            </h1>
            <p className="text-sm text-sky-100 mt-1">
              Find step-by-step guides, video lessons, CSV templates, and answers.
            </p>
          </div>

          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search topics (e.g. timetable, fees, attendance, CSV, languages)..."
              className="w-full min-h-[52px] pl-12 pr-11 py-3 rounded-2xl bg-white text-slate-900 placeholder:text-slate-400 text-sm sm:text-base shadow-lg focus:outline-none focus:ring-2 focus:ring-white/80"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Grid */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Documentation Guides */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-blue-800">
            <BookOpen className="w-5 h-5" />
            <h2 className="font-display text-lg font-bold text-slate-900">
              Documentation Modules ({matchedGuides.length})
            </h2>
          </div>

          {matchedGuides.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {matchedGuides.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => onSelectGuide(g)}
                  className={`p-4 rounded-2xl border ${g.accentBg} ${g.accentBorder} text-left flex items-center justify-between gap-3 hover:shadow-xs transition-all cursor-pointer`}
                >
                  <div>
                    <p className="text-sm font-bold text-slate-900">{g.title}</p>
                    <p className="text-xs text-slate-600 mt-0.5 line-clamp-2">{g.summary}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
                </button>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500">No documentation modules match "{query}".</p>
          )}
        </section>

        {/* Tutorials & CSV Templates */}
        {(matchedVideos.length > 0 || matchedTemplates.length > 0) && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-indigo-700">
                <PlayCircle className="w-5 h-5" />
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Video Tutorials ({matchedVideos.length})
                </h2>
              </div>
              <div className="space-y-2.5">
                {matchedVideos.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => onOpenTutorials('videos')}
                    className="w-full p-4 rounded-2xl border border-indigo-200/80 bg-indigo-50/50 hover:bg-indigo-50 text-left flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-900">{v.title}</p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {v.module} · {v.duration}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-indigo-600 shrink-0" />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-emerald-700">
                <FileSpreadsheet className="w-5 h-5" />
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Sample CSV Templates ({matchedTemplates.length})
                </h2>
              </div>
              <div className="space-y-2.5">
                {matchedTemplates.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onOpenTutorials('templates')}
                    className="w-full p-4 rounded-2xl border border-emerald-200/80 bg-emerald-50/50 hover:bg-emerald-50 text-left flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-900">{t.name}</p>
                      <p className="text-xs font-mono text-emerald-800 mt-0.5">{t.filename}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-emerald-700 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQs */}
        {matchedFaqs.length > 0 && (
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-amber-700">
              <HelpCircle className="w-5 h-5" />
              <h2 className="font-display text-lg font-bold text-slate-900">
                Frequently Asked Questions ({matchedFaqs.length})
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {matchedFaqs.map((f) => (
                <div
                  key={f.id}
                  className="p-4 rounded-2xl border border-amber-200/80 bg-amber-50/40"
                >
                  <p className="text-sm font-bold text-slate-900">{f.question}</p>
                  <p className="text-xs sm:text-sm text-slate-700 mt-1 leading-relaxed">
                    {f.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
