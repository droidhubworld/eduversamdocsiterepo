import React, { useState } from 'react';
import {
  BookOpen,
  GraduationCap,
  Headphones,
  HelpCircle,
  Home,
  Menu,
  PlayCircle,
  Rocket,
  Search,
  X,
} from 'lucide-react';

export type NavSection = 'home' | 'documentation' | 'start' | 'tutorials' | 'faqs' | 'support' | 'other';

interface NavbarProps {
  activeSection: NavSection;
  onNavigateHome: (anchor?: 'top' | 'documentation' | 'faqs') => void;
  onOpenSearch: () => void;
  onOpenSignIn: () => void;
  onOpenStartExperience: () => void;
  onOpenTutorials: () => void;
  onOpenSupport: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigateHome,
  onOpenSearch,
  onOpenSignIn,
  onOpenStartExperience,
  onOpenTutorials,
  onOpenSupport,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  const navItemClass = (section: NavSection) =>
    `inline-flex items-center gap-1.5 px-3 xl:px-4 py-2 rounded-full text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
      activeSection === section
        ? 'bg-blue-600 text-white shadow-xs'
        : 'text-slate-700 hover:text-blue-700 hover:bg-slate-100'
    }`;

  const mobileNavClass = (section: NavSection) =>
    `w-full flex items-center justify-between min-h-[44px] px-3.5 rounded-xl text-base font-semibold text-left transition-colors ${
      activeSection === section
        ? 'bg-blue-600 text-white'
        : 'text-slate-800 hover:bg-slate-50'
    }`;

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 lg:gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick(() => onNavigateHome('top'));
          }}
          className="flex items-center gap-2.5 text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg py-1"
        >
          <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-700 text-white shrink-0">
            <GraduationCap className="w-4 h-4" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight">EduVersam</span>
        </a>

        {/* Zone 2: Icon-labeled navigation bar matching reference design */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-1 xl:gap-2"
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick(() => onNavigateHome('top'));
            }}
            className={navItemClass('home')}
          >
            <Home className="w-4 h-4 shrink-0" />
            <span>Home</span>
          </a>
          <a
            href="#documentation"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick(() => onNavigateHome('documentation'));
            }}
            className={navItemClass('documentation')}
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>Documentation</span>
          </a>
          <button
            type="button"
            onClick={() => handleLinkClick(onOpenStartExperience)}
            className={navItemClass('start')}
          >
            <Rocket className="w-4 h-4 shrink-0" />
            <span>Start Experience</span>
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(onOpenTutorials)}
            className={navItemClass('tutorials')}
          >
            <PlayCircle className="w-4 h-4 shrink-0" />
            <span>Tutorials</span>
          </button>
          <a
            href="#faqs"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick(() => onNavigateHome('faqs'));
            }}
            className={navItemClass('faqs')}
          >
            <HelpCircle className="w-4 h-4 shrink-0" />
            <span>FAQs</span>
          </a>
          <button
            type="button"
            onClick={() => handleLinkClick(onOpenSupport)}
            className={navItemClass('support')}
          >
            <Headphones className="w-4 h-4 shrink-0" />
            <span>Support</span>
          </button>
        </nav>

        {/* Zone 3: Primary Action + Mobile Controls */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick(onOpenSearch)}
            aria-label="Search documentation topics"
            className={`min-h-[40px] min-w-[40px] sm:min-h-[42px] sm:min-w-[42px] flex items-center justify-center rounded-lg transition-colors cursor-pointer ${
              activeSection === 'other'
                ? 'bg-blue-50 text-blue-700'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick(onOpenSignIn)}
            className="min-h-[40px] sm:min-h-[42px] px-4 py-2 text-sm font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            Sign in
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1 shadow-lg">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick(() => onNavigateHome('top'));
            }}
            className={mobileNavClass('home')}
          >
            <span className="flex items-center gap-3">
              <Home className="w-4 h-4 shrink-0" />
              <span>Home</span>
            </span>
          </a>
          <a
            href="#documentation"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick(() => onNavigateHome('documentation'));
            }}
            className={mobileNavClass('documentation')}
          >
            <span className="flex items-center gap-3">
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>Documentation</span>
            </span>
            <span
              className={`text-xs ${
                activeSection === 'documentation' ? 'text-blue-100' : 'text-slate-400'
              }`}
            >
              10 modules
            </span>
          </a>
          <button
            type="button"
            onClick={() => handleLinkClick(onOpenStartExperience)}
            className={mobileNavClass('start')}
          >
            <span className="flex items-center gap-3">
              <Rocket className="w-4 h-4 shrink-0" />
              <span>Start Experience</span>
            </span>
            <span
              className={`text-xs font-medium ${
                activeSection === 'start' ? 'text-blue-100' : 'text-amber-700'
              }`}
            >
              Interactive
            </span>
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(onOpenTutorials)}
            className={mobileNavClass('tutorials')}
          >
            <span className="flex items-center gap-3">
              <PlayCircle className="w-4 h-4 shrink-0" />
              <span>Tutorials</span>
            </span>
            <span
              className={`text-xs ${
                activeSection === 'tutorials' ? 'text-blue-100' : 'text-slate-400'
              }`}
            >
              4 lessons
            </span>
          </button>
          <a
            href="#faqs"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick(() => onNavigateHome('faqs'));
            }}
            className={mobileNavClass('faqs')}
          >
            <span className="flex items-center gap-3">
              <HelpCircle className="w-4 h-4 shrink-0" />
              <span>FAQs</span>
            </span>
          </a>
          <button
            type="button"
            onClick={() => handleLinkClick(onOpenSupport)}
            className={mobileNavClass('support')}
          >
            <span className="flex items-center gap-3">
              <Headphones className="w-4 h-4 shrink-0" />
              <span>Support</span>
            </span>
          </button>
          <div className="pt-2 border-t border-slate-100 mt-2">
            <button
              type="button"
              onClick={() => handleLinkClick(onOpenSearch)}
              className="w-full min-h-[44px] px-3.5 flex items-center gap-2.5 rounded-xl bg-slate-100 text-slate-600 text-sm font-medium"
            >
              <Search className="w-4 h-4 text-slate-500" />
              <span>Search user manual topics...</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
