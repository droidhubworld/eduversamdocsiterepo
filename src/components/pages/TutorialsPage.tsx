import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Database,
  Download,
  FileSpreadsheet,
  Play,
  PlayCircle,
} from 'lucide-react';
import { SAMPLE_TEMPLATES, TUTORIAL_VIDEOS } from '../../data/eduversamData';

interface TutorialsPageProps {
  initialTab: 'videos' | 'templates';
  onBackHome: () => void;
}

export const TutorialsPage: React.FC<TutorialsPageProps> = ({ initialTab, onBackHome }) => {
  const [tab, setTab] = useState<'videos' | 'templates'>(initialTab);
  const [activeVideoId, setActiveVideoId] = useState(TUTORIAL_VIDEOS[0].id);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  const activeVideo =
    TUTORIAL_VIDEOS.find((v) => v.id === activeVideoId) || TUTORIAL_VIDEOS[0];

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
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 via-white to-emerald-50/30 pb-16">
      {/* Colorful Tutorials Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-violet-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
          <button
            type="button"
            onClick={onBackHome}
            className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors mb-5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Manual Home</span>
          </button>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="space-y-2">
              <p className="text-xs sm:text-sm font-semibold text-indigo-100">
                Learning &amp; Migration Resources
              </p>
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
                Video Tutorials &amp; Sample Data
              </h1>
              <p className="text-sm sm:text-base text-indigo-100 max-w-2xl leading-relaxed">
                Watch step-by-step school setup walkthroughs or download clean CSV templates to
                import your existing records.
              </p>
            </div>

            {/* Colorful Tab Switcher */}
            <div className="inline-flex items-center gap-1 p-1.5 rounded-2xl bg-white/15 backdrop-blur-xs border border-white/20 self-start">
              <button
                type="button"
                onClick={() => setTab('videos')}
                className={`min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                  tab === 'videos'
                    ? 'bg-white text-indigo-900 shadow-sm'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                <PlayCircle className="w-4 h-4" />
                <span>Video Tutorials (4)</span>
              </button>
              <button
                type="button"
                onClick={() => setTab('templates')}
                className={`min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                  tab === 'templates'
                    ? 'bg-white text-emerald-900 shadow-sm'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                <Database className="w-4 h-4" />
                <span>Sample CSVs (3)</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {tab === 'videos' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Active Lesson Player Stage */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-indigo-200/80 overflow-hidden shadow-xs">
              <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-950 text-white p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between gap-2 text-xs text-indigo-200 font-mono">
                  <span>{activeVideo.module}</span>
                  <span>Duration: {activeVideo.duration}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-lg shadow-blue-600/30">
                    <Play className="w-6 h-6 ml-0.5" />
                  </span>
                  <h2 className="font-display text-lg sm:text-2xl font-bold leading-snug">
                    {activeVideo.title}
                  </h2>
                </div>
                <p className="text-sm text-indigo-100 leading-relaxed">{activeVideo.summary}</p>
              </div>

              <div className="p-5 sm:p-6 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  What you will learn in this lesson
                </h3>
                <ul className="space-y-2.5">
                  {activeVideo.keyTakeaways.map((point) => (
                    <li
                      key={point}
                      className="p-3 rounded-xl bg-indigo-50/60 border border-indigo-100 flex items-center gap-3 text-sm font-semibold text-slate-800"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Lesson Playlist */}
            <div className="lg:col-span-5 space-y-3">
              <h3 className="font-display text-base font-bold text-slate-900 px-1">
                All Walkthrough Lessons
              </h3>
              {TUTORIAL_VIDEOS.map((vid) => {
                const selected = vid.id === activeVideoId;
                return (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => setActiveVideoId(vid.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-3.5 cursor-pointer ${
                      selected
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                        : 'bg-white border-slate-200 hover:border-indigo-300 text-slate-900'
                    }`}
                  >
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        selected ? 'bg-white/20 text-white' : 'bg-indigo-50 text-indigo-700'
                      }`}
                    >
                      <Play className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold leading-snug">{vid.title}</p>
                      <p
                        className={`text-xs mt-1 ${
                          selected ? 'text-indigo-100' : 'text-slate-500'
                        }`}
                      >
                        {vid.module} · <span className="font-mono tabular-nums">{vid.duration}</span>
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SAMPLE_TEMPLATES.map((tpl) => {
              const isDownloaded = downloadedId === tpl.id;
              const previewLines = tpl.csvContent.split('\n').slice(0, 3);
              return (
                <div
                  key={tpl.id}
                  className="rounded-2xl border border-emerald-200/80 bg-white p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-2xs"
                >
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <span className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                        <FileSpreadsheet className="w-5 h-5" />
                      </span>
                      <div>
                        <h2 className="font-display text-base font-bold text-slate-900">
                          {tpl.name}
                        </h2>
                        <p className="text-xs font-mono text-emerald-800 mt-0.5">
                          {tpl.filename} · {tpl.rowsCount}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">{tpl.description}</p>

                    <div className="rounded-xl bg-slate-900 text-emerald-300 p-3 font-mono text-[11px] overflow-x-auto no-scrollbar space-y-1">
                      {previewLines.map((line, idx) => (
                        <div key={idx} className="whitespace-nowrap">
                          {line}
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDownloadCsv(tpl.filename, tpl.csvContent, tpl.id)}
                    className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                      isDownloaded
                        ? 'bg-emerald-700 text-white'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    {isDownloaded ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Downloaded!</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        <span>Download Sample CSV</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
