import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Rocket } from 'lucide-react';

interface SchoolOnboardingCardProps {
  onLaunchWizard: (prefillContact: string, schoolName?: string) => void;
  onOpenSupport: () => void;
  onOpenTutorials: () => void;
}

export const SchoolOnboardingCard: React.FC<SchoolOnboardingCardProps> = ({
  onLaunchWizard,
  onOpenSupport,
  onOpenTutorials,
}) => {
  const [contact, setContact] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [step, setStep] = useState<'contact' | 'details' | 'ready'>('contact');
  const [error, setError] = useState('');

  const validateContact = (value: string) => {
    const trimmed = value.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    const digitsOnly = trimmed.replace(/\D/g, '');
    const isPhone = digitsOnly.length >= 10 && digitsOnly.length <= 13;
    return isEmail || isPhone;
  };

  const handleContinueContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateContact(contact)) {
      setError('Please enter a valid school email or 10-digit phone number.');
      return;
    }
    setError('');
    setStep('details');
  };

  const handleFinishQuickStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (schoolName.trim().length < 3) {
      setError('Please enter your school name (at least 3 characters).');
      return;
    }
    setError('');
    setStep('ready');
  };

  return (
    <>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-20">
        <div className="max-w-lg mx-auto rounded-3xl bg-gradient-to-b from-amber-50 to-orange-50/80 border border-amber-200/80 p-6 sm:p-8 text-center shadow-xs">
          <span className="w-12 h-12 rounded-2xl bg-white border border-amber-200 text-amber-600 inline-flex items-center justify-center mb-4 shadow-xs">
            <Rocket className="w-6 h-6" />
          </span>

          {step === 'contact' && (
            <form onSubmit={handleContinueContact} className="space-y-4">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                  Let's meet your school
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  What you enter next will set up your school workspace. You can change all of it
                  later.
                </p>
              </div>

              <div className="text-left space-y-1.5 pt-2">
                <label
                  htmlFor="school-contact-input"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Email or phone
                </label>
                <input
                  id="school-contact-input"
                  type="text"
                  value={contact}
                  onChange={(e) => {
                    setContact(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="principal@school.com or 9876543210"
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-200"
                />
                {error && <p className="text-xs font-medium text-rose-700">{error}</p>}
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors active:scale-[0.99] cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-xs text-slate-500">
                New here? We will ask your school name and preferences next.
              </p>
            </form>
          )}

          {step === 'details' && (
            <form onSubmit={handleFinishQuickStep} className="space-y-4">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                  Name your school
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Creating workspace for <span className="font-semibold text-slate-800">{contact}</span>
                </p>
              </div>

              <div className="text-left space-y-1.5 pt-1">
                <label
                  htmlFor="school-name-input"
                  className="block text-xs font-semibold text-slate-700"
                >
                  School name
                </label>
                <input
                  id="school-name-input"
                  type="text"
                  value={schoolName}
                  onChange={(e) => {
                    setSchoolName(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="e.g. Sunrise Public School"
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-200"
                />
                {error && <p className="text-xs font-medium text-rose-700">{error}</p>}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setStep('contact')}
                  className="min-h-[46px] px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-50 cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 min-h-[46px] px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Prepare Workspace</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {step === 'ready' && (
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold text-sm">
                <CheckCircle2 className="w-5 h-5" />
                <span>Ready to configure {schoolName}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Launch the interactive setup wizard to choose your school colors, classes, and fee
                schedule.
              </p>
              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => onLaunchWizard(contact, schoolName)}
                  className="flex-1 min-h-[46px] px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Open Setup Wizard</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStep('contact');
                    setContact('');
                    setSchoolName('');
                  }}
                  className="min-h-[46px] px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-50 cursor-pointer"
                >
                  Start Over
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-slate-800">EduVersam</span>
            <span aria-hidden="true">·</span>
            <span>User Manual &amp; School Setup Guide</span>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-5">
            <a href="#documentation" className="hover:text-slate-900 transition-colors">
              Documentation
            </a>
            <button
              type="button"
              onClick={onOpenTutorials}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Tutorials
            </button>
            <a href="#faqs" className="hover:text-slate-900 transition-colors">
              FAQs
            </a>
            <button
              type="button"
              onClick={onOpenSupport}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Contact
            </button>
          </nav>
        </div>
      </footer>
    </>
  );
};
