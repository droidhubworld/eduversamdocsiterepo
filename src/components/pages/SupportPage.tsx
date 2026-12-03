import React, { useState } from 'react';
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Database,
  Headphones,
  MessageSquare,
  Send,
  Smartphone,
  Wallet,
} from 'lucide-react';
import { FAQ_ITEMS } from '../../data/eduversamData';

interface SupportPageProps {
  onBackHome: () => void;
}

const SUPPORT_TOPICS = [
  {
    label: 'Excel & Register Migration',
    detail: 'Bulk import students & parents cleanly',
    icon: Database,
    tint: 'bg-sky-50 border-sky-200 text-sky-800',
  },
  {
    label: 'Fee Structure & Dues',
    detail: 'Configure installments & alerts',
    icon: Wallet,
    tint: 'bg-amber-50 border-amber-200 text-amber-800',
  },
  {
    label: 'Timetable & Clashes',
    detail: 'Auto-schedule rooms & teachers',
    icon: CalendarDays,
    tint: 'bg-emerald-50 border-emerald-200 text-emerald-800',
  },
  {
    label: 'Parent App Access',
    detail: 'OTP sign-in & 12 regional languages',
    icon: Smartphone,
    tint: 'bg-violet-50 border-violet-200 text-violet-800',
  },
];

export const SupportPage: React.FC<SupportPageProps> = ({ onBackHome }) => {
  const [selectedTopic, setSelectedTopic] = useState(SUPPORT_TOPICS[0].label);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [school, setSchool] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50/70 via-white to-blue-50/40 pb-16">
      {/* Colorful Support Hero Banner with Support Advisor Image */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-700 via-sky-600 to-cyan-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10 relative z-10">
          <button
            type="button"
            onClick={onBackHome}
            className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors mb-5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Manual Home</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-2">
              <p className="text-xs sm:text-sm font-semibold text-sky-100">
                EduVersam Support Center <span aria-hidden="true">·</span> Mon–Sat · 9 AM – 7 PM IST
              </p>
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
                We are here to help your school
              </h1>
              <p className="text-sm sm:text-base text-sky-50 max-w-xl leading-relaxed">
                Get friendly, hands-on assistance from our onboarding team for data migration,
                timetables, fee plans, and teacher training.
              </p>
            </div>

            <div className="lg:col-span-5 hidden sm:flex justify-end">
              <div className="w-64 rounded-2xl overflow-hidden bg-[#EAF2FF] border border-white/30 shadow-lg">
                <img
                  src="/assets/aistudio/image_8490f7e8.png"
                  alt="EduVersam support advisor"
                  referrerPolicy="no-referrer"
                  className="w-full h-40 object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Topic Quick Select + Quick FAQs */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Choose what you need help with
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {SUPPORT_TOPICS.map((topic) => {
                  const Icon = topic.icon;
                  const active = selectedTopic === topic.label;
                  return (
                    <button
                      key={topic.label}
                      type="button"
                      onClick={() => setSelectedTopic(topic.label)}
                      className={`p-4 rounded-2xl border text-left flex items-center gap-3.5 transition-all cursor-pointer ${
                        active
                          ? 'bg-blue-700 border-blue-700 text-white shadow-sm'
                          : `${topic.tint} hover:shadow-xs`
                      }`}
                    >
                      <span
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          active ? 'bg-white/20 text-white' : 'bg-white text-current'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <div>
                        <p className="text-sm font-bold">{topic.label}</p>
                        <p className={`text-xs mt-0.5 ${active ? 'text-blue-100' : 'opacity-80'}`}>
                          {topic.detail}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
              <h3 className="font-display text-base font-bold text-slate-900">Quick Answers</h3>
              <div className="space-y-3">
                {FAQ_ITEMS.slice(0, 3).map((faq) => (
                  <div key={faq.id} className="text-xs space-y-1 pb-3 border-b border-slate-100 last:border-0 last:pb-0">
                    <p className="font-bold text-slate-900">{faq.question}</p>
                    <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Support Request Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-blue-200/80 p-5 sm:p-8 shadow-2xs">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <span className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 inline-flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </span>
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  Support Request Received!
                </h2>
                <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-slate-900">{name}</strong>. Our specialist for{' '}
                  <strong className="text-blue-700">{selectedTopic}</strong> will reach out at{' '}
                  <strong className="text-slate-900">{contact}</strong> shortly.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                  <button
                    type="button"
                    onClick={onBackHome}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl border border-slate-300 text-slate-800 hover:bg-slate-50 text-sm font-semibold cursor-pointer"
                  >
                    Return to Home
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5" />
                  </span>
                  <div>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                      Send a Message to Onboarding Support
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500">
                      Topic: <strong className="text-blue-700">{selectedTopic}</strong>
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Your Name
                    </label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rajesh Sharma"
                      className="w-full min-h-[46px] px-4 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Phone or Email
                    </label>
                    <input
                      required
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="9876543210 or name@school.com"
                      className="w-full min-h-[46px] px-4 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    School Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={school}
                    onChange={(e) => setSchool(e.target.value)}
                    placeholder="e.g. Sunrise Public School"
                    className="w-full min-h-[46px] px-4 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    How can we help you?
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your question, import issue, or training request..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[48px] px-6 py-3 rounded-xl bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-800 hover:to-indigo-800 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Support Request</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
