/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WorkspaceHub } from './components/WorkspaceHub';
import { FeatureSections } from './components/FeatureSections';
import { SchoolOnboardingCard } from './components/SchoolOnboardingCard';
import {
  GuideReaderModal,
  SearchModal,
  SignInModal,
  StartExperienceModal,
  SupportModal,
  TutorialsModal,
} from './components/InteractiveModals';
import { DocGuide } from './data/eduversamData';

const STORAGE_KEY = 'eduversam_completed_guides';

export default function App() {
  const [completedGuides, setCompletedGuides] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGuide, setSelectedGuide] = useState<DocGuide | null>(null);
  const [wizardOpen, setWizardOpen] = useState(false);
  const [wizardPrefill, setWizardPrefill] = useState<{ contact?: string; schoolName?: string }>({});
  const [tutorialsState, setTutorialsState] = useState<{
    open: boolean;
    tab: 'videos' | 'templates';
  }>({ open: false, tab: 'videos' });
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedGuides));
    } catch {
      // Ignore storage errors in private browsing
    }
  }, [completedGuides]);

  const handleToggleGuideComplete = (guideId: string) => {
    setCompletedGuides((prev) =>
      prev.includes(guideId) ? prev.filter((id) => id !== guideId) : [...prev, guideId]
    );
  };

  const handleOpenWizard = (contact?: string, schoolName?: string) => {
    setWizardPrefill({ contact, schoolName });
    setWizardOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        onOpenSearch={() => setSearchModalOpen(true)}
        onOpenSignIn={() => setSignInOpen(true)}
        onOpenStartExperience={() => handleOpenWizard()}
        onOpenTutorials={() => setTutorialsState({ open: true, tab: 'videos' })}
        onOpenSupport={() => setSupportOpen(true)}
      />

      <main className="flex-1">
        <HeroSection onStartExperience={() => handleOpenWizard()} />

        <WorkspaceHub
          completedGuides={completedGuides}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSelectGuide={(guide) => setSelectedGuide(guide)}
          onStartExperience={() => handleOpenWizard()}
          onOpenTutorials={(tab = 'videos') => setTutorialsState({ open: true, tab })}
          onOpenSupport={() => setSupportOpen(true)}
        />

        <FeatureSections
          onSelectGuide={(guide) => setSelectedGuide(guide)}
          onStartExperience={() => handleOpenWizard()}
          onOpenTemplates={() => setTutorialsState({ open: true, tab: 'templates' })}
        />

        <SchoolOnboardingCard
          onLaunchWizard={(contact, schoolName) => handleOpenWizard(contact, schoolName)}
          onOpenSupport={() => setSupportOpen(true)}
          onOpenTutorials={() => setTutorialsState({ open: true, tab: 'videos' })}
        />
      </main>

      {/* Interactive Modals & Mobile Drawers */}
      <GuideReaderModal
        guide={selectedGuide}
        completedGuides={completedGuides}
        onToggleComplete={handleToggleGuideComplete}
        onSelectGuide={(guide) => setSelectedGuide(guide)}
        onClose={() => setSelectedGuide(null)}
      />

      <StartExperienceModal
        open={wizardOpen}
        initialContact={wizardPrefill.contact}
        initialSchoolName={wizardPrefill.schoolName}
        onClose={() => setWizardOpen(false)}
      />

      <TutorialsModal
        open={tutorialsState.open}
        initialTab={tutorialsState.tab}
        onClose={() => setTutorialsState((prev) => ({ ...prev, open: false }))}
      />

      <SearchModal
        open={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onSelectGuide={(guide) => setSelectedGuide(guide)}
      />

      <SupportModal open={supportOpen} onClose={() => setSupportOpen(false)} />

      <SignInModal
        open={signInOpen}
        onClose={() => setSignInOpen(false)}
        onStartNewSchool={() => handleOpenWizard()}
      />
    </div>
  );
}
