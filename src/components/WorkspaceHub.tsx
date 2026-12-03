import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Database,
  Download,
  GraduationCap,
  Headphones,
  HeartHandshake,
  HelpCircle,
  MessageSquare,
  PlayCircle,
  Rocket,
  Search,
  UserCheck,
  UserPlus,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import {
  DOC_GUIDES,
  DocCategory,
  DocGuide,
  POPULAR_TOPICS,
} from '../data/eduversamData';

interface WorkspaceHubProps {
  completedGuides: string[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectGuide: (guide: DocGuide) => void;
  onStartExperience: () => void;
  onOpenTutorials: (initialTab?: 'videos' | 'templates') => void;
  onOpenSupport: () => void;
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

const TOPIC_ICON_MAP = {
  CalendarDays,
  UserPlus,
  Wallet,
  ClipboardCheck,
  Award,
};

const CATEGORIES: ('All' | DocCategory)[] = ['All', 'Setup', 'Academics', 'People', 'Finance'];

export const WorkspaceHub: React.FC<WorkspaceHubProps> = ({
  completedGuides,
  searchQuery,
  onSearchChange,
  onSelectGuide,
  onStartExperience,
  onOpenTutorials,
  onOpenSupport,
}) => {
  const [activeCategory, setActiveCategory] = useState<'All' | DocCategory>('All');
  const carouselRef = useRef<HTMLDivElement>(null);

  const filteredGuides = DOC_GUIDES.filter((guide) => {
    const matchesCategory = activeCategory === 'All' || guide.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      guide.title.toLowerCase().includes(q) ||
      guide.summary.toLowerCase().includes(q) ||
      guide.category.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (!carouselRef.current) return;
    const amount = direction === 'left' ? -220 : 220;
    carouselRef.current.scrollBy({ left: amount, behavior: 'smooth' });
  };

  const handleOpenTopic = (guideId: string) => {
    const found = DOC_GUIDES.find((g) => g.id === guideId);
    if (found) onSelectGuide(found);
  };

  return (
    <section id="documentation" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
      {/* Row 1: Documentation Center + Start Experience */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Documentation Center (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-6 flex flex-col justify-between">
          <div>
            {/* Header row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 border border-blue-100 flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5" />
                </span>
                <div>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                    Documentation Center
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500">
                    Step-by-step guides, interactive demos, and templates ·{' '}
                    <span className="font-medium text-slate-700 tabular-nums">
                      {completedGuides.length}/{DOC_GUIDES.length} read
                    </span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  onSearchChange('');
                  onSelectGuide(DOC_GUIDES[0]);
                }}
                className="self-start sm:self-auto inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 min-h-[40px] px-2 -mx-2 sm:mx-0 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Open Reader</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Search + Category Filter Bar */}
            <div className="flex flex-col sm:flex-row gap-3 mb-5">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search topics (e.g. timetable, fees, attendance)..."
                  aria-label="Search documentation topics"
                  className="w-full min-h-[44px] pl-10 pr-9 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div
                role="tablist"
                aria-label="Filter documentation modules"
                className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto no-scrollbar shrink-0"
              >
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === category}
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeCategory === category
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Responsive Module Grid */}
            {filteredGuides.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 sm:gap-3">
                {filteredGuides.map((guide) => {
                  const Icon = GUIDE_ICON_MAP[guide.iconName];
                  const isDone = completedGuides.includes(guide.id);
                  return (
                    <button
                      key={guide.id}
                      type="button"
                      onClick={() => onSelectGuide(guide)}
                      className={`group relative text-center p-3 sm:p-3.5 rounded-xl border ${guide.accentBg} ${guide.accentBorder} hover:shadow-sm hover:-translate-y-0.5 active:scale-[0.98] transition-all flex flex-col items-center justify-center gap-2 min-h-[100px] sm:min-h-[106px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600`}
                    >
                      {isDone && (
                        <span
                          aria-label="Completed"
                          className="absolute top-2 right-2 w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center"
                        >
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                      )}
                      <span className={`${guide.accentText}`}>
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="text-xs font-semibold text-slate-800 leading-snug">
                        {guide.shortTitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="py-10 px-4 text-center rounded-xl border border-dashed border-slate-200 bg-slate-50/70">
                <p className="text-sm font-medium text-slate-700">
                  No guides match "{searchQuery}"
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange('');
                    setActiveCategory('All');
                  }}
                  className="mt-2 text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Start Experience Card (5 cols) — compact height with text over blended bottom-right image */}
        <div className="relative overflow-hidden lg:col-span-5 self-start h-fit bg-[#FFF5E7] rounded-2xl border border-amber-200/80 p-5 sm:p-6">
          {/* Borderless bottom-right laptop artwork blended into card across all screens */}
          <img
            src="/assets/aistudio/laptop1_ec608d15.png"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="absolute right-0 bottom-0 w-[68%] sm:w-[64%] lg:w-[68%] xl:w-[64%] h-auto max-h-[82%] object-contain object-right-bottom pointer-events-none select-none [mask-image:linear-gradient(to_right,transparent_0%,black_32%,black_100%)]"
          />
          {/* Subtle readability scrim on left so text over image stays sharp on mobile & desktop */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#FFF5E7] via-[#FFF5E7]/85 via-44% to-transparent pointer-events-none"
          />

          {/* Header Row */}
          <div className="relative z-10 flex items-start justify-between gap-3 mb-4">
            <div className="flex items-start gap-3">
              <span className="w-10 h-10 rounded-xl bg-white border border-amber-200 text-amber-600 flex items-center justify-center shrink-0">
                <Rocket className="w-5 h-5" />
              </span>
              <div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                  Start Experience
                </h2>
                <p className="text-xs sm:text-sm text-slate-700 max-w-xs">
                  Interactive walkthrough to set up your school step by step.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onStartExperience}
              className="text-xs sm:text-sm font-semibold text-slate-900 hover:text-amber-800 inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Get Started</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Checklist & CTA sitting over left portion */}
          <div className="relative z-10 max-w-[68%] sm:max-w-[56%] space-y-4 pt-1">
            <ul className="space-y-2">
              <li className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Enter your email or phone</span>
              </li>
              <li className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Configure your school &amp; brand</span>
              </li>
              <li className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Preview &amp; go live in 1 tap</span>
              </li>
            </ul>

            <button
              type="button"
              onClick={onStartExperience}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors active:scale-[0.99] whitespace-nowrap cursor-pointer shadow-xs"
            >
              <span>Start Now</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      </div>

      {/* Row 2: Quick Links + Popular Topics + Need Help */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch">
        {/* Quick Links (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">
              Quick Links
            </h3>
            <button
              type="button"
              onClick={() => onOpenTutorials('templates')}
              className="text-xs sm:text-sm font-semibold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <span>Resources</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-3 xl:grid-cols-5 gap-2">
            <button
              type="button"
              onClick={() => onOpenTutorials('videos')}
              className="min-h-[80px] p-2 rounded-xl bg-slate-50 hover:bg-blue-50/70 border border-slate-200/70 hover:border-blue-200 flex flex-col items-center justify-center gap-1.5 text-center transition-colors cursor-pointer"
            >
              <PlayCircle className="w-5 h-5 text-blue-700" />
              <span className="text-[11px] font-semibold text-slate-700 leading-tight">
                Video Tutorials
              </span>
            </button>

            <button
              type="button"
              onClick={() => onOpenTutorials('templates')}
              className="min-h-[80px] p-2 rounded-xl bg-slate-50 hover:bg-emerald-50/70 border border-slate-200/70 hover:border-emerald-200 flex flex-col items-center justify-center gap-1.5 text-center transition-colors cursor-pointer"
            >
              <Database className="w-5 h-5 text-emerald-700" />
              <span className="text-[11px] font-semibold text-slate-700 leading-tight">
                Sample Data
              </span>
            </button>

            <button
              type="button"
              onClick={() => onOpenTutorials('templates')}
              className="min-h-[80px] p-2 rounded-xl bg-slate-50 hover:bg-sky-50/70 border border-slate-200/70 hover:border-sky-200 flex flex-col items-center justify-center gap-1.5 text-center transition-colors cursor-pointer"
            >
              <Download className="w-5 h-5 text-sky-700" />
              <span className="text-[11px] font-semibold text-slate-700 leading-tight">
                Downloads
              </span>
            </button>

            <a
              href="#faqs"
              className="min-h-[80px] p-2 rounded-xl bg-slate-50 hover:bg-amber-50/70 border border-slate-200/70 hover:border-amber-200 flex flex-col items-center justify-center gap-1.5 text-center transition-colors"
            >
              <HelpCircle className="w-5 h-5 text-amber-700" />
              <span className="text-[11px] font-semibold text-slate-700 leading-tight">FAQs</span>
            </a>

            <button
              type="button"
              onClick={onOpenSupport}
              className="min-h-[80px] p-2 rounded-xl bg-slate-50 hover:bg-violet-50/70 border border-slate-200/70 hover:border-violet-200 flex flex-col items-center justify-center gap-1.5 text-center transition-colors cursor-pointer"
            >
              <MessageSquare className="w-5 h-5 text-violet-700" />
              <span className="text-[11px] font-semibold text-slate-700 leading-tight">
                Contact Us
              </span>
            </button>
          </div>
        </div>

        {/* Popular Topics (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">
              Popular Topics
            </h3>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => scrollCarousel('left')}
                aria-label="Scroll popular topics left"
                className="w-8 h-8 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel('right')}
                aria-label="Scroll popular topics right"
                className="w-8 h-8 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex items-stretch gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-1"
          >
            {POPULAR_TOPICS.map((topic) => {
              const Icon = TOPIC_ICON_MAP[topic.iconName];
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => handleOpenTopic(topic.guideId)}
                  className={`snap-start shrink-0 w-[165px] sm:w-[175px] p-3.5 rounded-xl border text-left flex flex-col justify-between gap-2.5 transition-all cursor-pointer ${topic.tintClass}`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${topic.iconBgClass} ${topic.iconTextClass}`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                      {topic.title}
                    </p>
                    <p className="text-[11px] text-slate-600 mt-0.5 line-clamp-2">
                      {topic.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Need Help? Card (4 cols) */}
        <div className="relative overflow-hidden md:col-span-2 lg:col-span-4 bg-[#EAF2FF] rounded-2xl border border-blue-200/80 p-5 flex flex-col justify-between min-h-[200px]">
          {/* Borderless bottom-right support advisor blended into card */}
          <img
            src="/assets/aistudio/image_8490f7e8.png"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="absolute right-0 bottom-0 w-[48%] sm:w-[44%] lg:w-[50%] xl:w-[48%] h-auto max-h-[94%] object-contain object-right-bottom pointer-events-none select-none [mask-image:linear-gradient(to_right,transparent_0%,black_30%,black_100%)]"
          />

          <div className="relative z-10 max-w-[60%] sm:max-w-[58%] space-y-1.5">
            <div className="flex items-center gap-2 text-blue-800">
              <Headphones className="w-5 h-5 shrink-0" />
              <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">
                Need Help?
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Our support team helps you migrate registers, set up fees, and train teachers.
            </p>
          </div>

          <div className="relative z-10 pt-4 max-w-[62%] space-y-2">
            <button
              type="button"
              onClick={onOpenSupport}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-white hover:bg-blue-700 hover:text-white text-blue-800 border border-blue-200 font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer shadow-xs"
            >
              <span>Contact Support</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
            <p className="text-[11px] text-slate-600 font-medium">Mon–Sat · 9 AM – 7 PM IST</p>
          </div>
        </div>
      </div>
    </section>
  );
};
