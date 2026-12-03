/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Navbar, NavSection } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WorkspaceHub } from './components/WorkspaceHub';
import { FeatureSections } from './components/FeatureSections';
import { SchoolOnboardingCard } from './components/SchoolOnboardingCard';
import { GuidePage } from './components/pages/GuidePage';
import { StartExperiencePage } from './components/pages/StartExperiencePage';
import { TutorialsPage } from './components/pages/TutorialsPage';
import { SupportPage } from './components/pages/SupportPage';
import { SignInPage } from './components/pages/SignInPage';
import { SearchPage } from './components/pages/SearchPage';
import { DocGuide } from './data/eduversamData';

const STORAGE_KEY = 'eduversam_completed_guides';

type ActivePage = 'home' | 'guide' | 'experience' | 'tutorials' | 'support' | 'signin' | 'search';

export default function App() {
  const [completedGuides, setCompletedGuides] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [homeAnchor, setHomeAnchor] = useState<'home' | 'documentation' | 'faqs'>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGuide, setSelectedGuide] = useState<DocGuide | null>(null);
  const [wizardPrefill, setWizardPrefill] = useState<{ contact?: string; schoolName?: string }>({});
  const [tutorialsTab, setTutorialsTab] = useState<'videos' | 'templates'>('videos');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedGuides));
    } catch {
      // Ignore storage errors in private browsing
    }
  }, [completedGuides]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleGuideComplete = (guideId: string) => {
    setCompletedGuides((prev) =>
      prev.includes(guideId) ? prev.filter((id) => id !== guideId) : [...prev, guideId]
    );
  };

  const handleNavigateHome = (anchor: 'top' | 'documentation' | 'faqs' = 'top') => {
    setActivePage('home');
    setHomeAnchor(anchor === 'top' ? 'home' : anchor);

    requestAnimationFrame(() => {
      setTimeout(() => {
        if (anchor === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const el = document.getElementById(anchor);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      }, 40);
    });
  };

  const handleOpenGuide = (guide: DocGuide) => {
    setSelectedGuide(guide);
    setActivePage('guide');
    scrollToTop();
  };

  const handleOpenExperience = (contact?: string, schoolName?: string) => {
    setWizardPrefill({ contact, schoolName });
    setActivePage('experience');
    scrollToTop();
  };

  const handleOpenTutorials = (tab: 'videos' | 'templates' = 'videos') => {
    setTutorialsTab(tab);
    setActivePage('tutorials');
    scrollToTop();
  };

  const handleOpenSupport = () => {
    setActivePage('support');
    scrollToTop();
  };

  const handleOpenSignIn = () => {
    setActivePage('signin');
    scrollToTop();
  };

  const handleOpenSearch = () => {
    setActivePage('search');
    scrollToTop();
  };

  const activeNavSection: NavSection = (() => {
    switch (activePage) {
      case 'home':
        return homeAnchor;
      case 'guide':
        return 'documentation';
      case 'experience':
        return 'start';
      case 'tutorials':
        return 'tutorials';
      case 'support':
        return 'support';
      default:
        return 'other';
    }
  })();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        activeSection={activeNavSection}
        onNavigateHome={handleNavigateHome}
        onOpenSearch={handleOpenSearch}
        onOpenSignIn={handleOpenSignIn}
        onOpenStartExperience={() => handleOpenExperience()}
        onOpenTutorials={() => handleOpenTutorials('videos')}
        onOpenSupport={handleOpenSupport}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <>
            <HeroSection onStartExperience={() => handleOpenExperience()} />

            <WorkspaceHub
              completedGuides={completedGuides}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onSelectGuide={handleOpenGuide}
              onStartExperience={() => handleOpenExperience()}
              onOpenTutorials={(tab = 'videos') => handleOpenTutorials(tab)}
              onOpenSupport={handleOpenSupport}
            />

            <FeatureSections
              onSelectGuide={handleOpenGuide}
              onStartExperience={() => handleOpenExperience()}
              onOpenTemplates={() => handleOpenTutorials('templates')}
            />

            <SchoolOnboardingCard
              onLaunchWizard={(contact, schoolName) => handleOpenExperience(contact, schoolName)}
              onOpenSupport={handleOpenSupport}
              onOpenTutorials={() => handleOpenTutorials('videos')}
            />
          </>
        )}

        {activePage === 'guide' && selectedGuide && (
          <GuidePage
            guide={selectedGuide}
            completedGuides={completedGuides}
            onToggleComplete={handleToggleGuideComplete}
            onSelectGuide={handleOpenGuide}
            onBackHome={() => handleNavigateHome('documentation')}
            onStartExperience={() => handleOpenExperience()}
          />
        )}

        {activePage === 'experience' && (
          <StartExperiencePage
            initialContact={wizardPrefill.contact}
            initialSchoolName={wizardPrefill.schoolName}
            onBackHome={() => handleNavigateHome('top')}
            onExploreDocs={() => handleNavigateHome('documentation')}
          />
        )}

        {activePage === 'tutorials' && (
          <TutorialsPage
            initialTab={tutorialsTab}
            onBackHome={() => handleNavigateHome('top')}
          />
        )}

        {activePage === 'support' && (
          <SupportPage onBackHome={() => handleNavigateHome('top')} />
        )}

        {activePage === 'signin' && (
          <SignInPage
            onBackHome={() => handleNavigateHome('top')}
            onStartExperience={() => handleOpenExperience()}
          />
        )}

        {activePage === 'search' && (
          <SearchPage
            onBackHome={() => handleNavigateHome('top')}
            onSelectGuide={handleOpenGuide}
            onOpenTutorials={(tab) => handleOpenTutorials(tab)}
          />
        )}
      </main>
    </div>
  );
}
