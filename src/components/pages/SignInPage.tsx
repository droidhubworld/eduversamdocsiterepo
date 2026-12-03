import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Lock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

interface SignInPageProps {
  onBackHome: () => void;
  onStartExperience: () => void;
}

type PortalRole = 'Principal / Admin' | 'Teacher' | 'Parent';

export const SignInPage: React.FC<SignInPageProps> = ({ onBackHome, onStartExperience }) => {
  const [role, setRole] = useState<PortalRole>('Principal / Admin');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim() || password.length < 4) {
      setErrorMsg('Please enter your school email/mobile and password (min 4 characters).');
      setStatusMsg('');
      return;
    }
    setErrorMsg('');
    setStatusMsg(`Signed in as ${role} (${identifier}). Redirecting to manual workspace...`);
    setTimeout(() => {
      onBackHome();
    }, 1100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50/50 to-amber-50/40 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
        <button
          type="button"
          onClick={onBackHome}
          className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Manual Home</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Colorful Left Brand Showcase */}
          <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-blue-700 via-indigo-700 to-violet-700 text-white p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="w-12 h-12 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center">
                <GraduationCap className="w-6 h-6" />
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                Welcome back to EduVersam
              </h1>
              <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
                Access your school’s isolated cloud portal for daily attendance, fees, timetables,
                and parent communication.
              </p>
            </div>

            <ul className="space-y-3 pt-8 text-sm text-blue-50">
              <li className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0" />
                <span>Each school’s records stay strictly isolated</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Synced across mobile phones &amp; office desktops</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Lock className="w-4 h-4 text-sky-300 shrink-0" />
                <span>Role-based access for staff, parents &amp; admins</span>
              </li>
            </ul>
          </div>

          {/* Right Sign-In Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-2xs flex flex-col justify-between">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                  Sign in to your portal
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Select your role and enter your school credentials.
                </p>
              </div>

              {/* Role Switcher */}
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl">
                {(['Principal / Admin', 'Teacher', 'Parent'] as PortalRole[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`min-h-[40px] px-2 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      role === r
                        ? 'bg-blue-700 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>

              <div className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    School Email or Registered Mobile
                  </label>
                  <input
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="principal@school.edu or 9876543210"
                    className="w-full min-h-[46px] px-4 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Password / PIN
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full min-h-[46px] px-4 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              {errorMsg && (
                <p className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 px-3.5 py-2.5 rounded-xl">
                  {errorMsg}
                </p>
              )}
              {statusMsg && (
                <p className="text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 rounded-xl">
                  {statusMsg}
                </p>
              )}

              <button
                type="submit"
                className="w-full min-h-[48px] px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Sign in as {role}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-slate-600">
                New to EduVersam? Try configuring a school first.
              </p>
              <button
                type="button"
                onClick={onStartExperience}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4 text-amber-700" />
                <span>Start Experience</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
