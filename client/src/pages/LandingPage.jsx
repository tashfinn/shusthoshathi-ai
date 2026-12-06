import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import {
  Bot,
  Pill,
  CalendarCheck,
  Users,
  ShieldAlert,
  ArrowRight,
  CheckCircle2,
  PhoneCall,
  Sparkles,
  ShieldCheck,
  HeartPulse,
} from 'lucide-react';

export const LandingPage = () => {
  const { language, t } = useLanguage();
  const { isAuthenticated } = useAuth();

  const coreModules = [
    {
      id: 'ai-assistant',
      icon: Bot,
      title: language === 'bn' ? 'এআই স্বাস্থ্য সহকারী' : 'AI Health Assistant',
      desc:
        language === 'bn'
          ? 'বাংলা ও ইংরেজিতে সাধারণ স্বাস্থ্য প্রশ্নের নির্ভরযোগ্য তথ্য ও জীবনযাত্রার গাইডলাইন। কঠোর নন-ডায়াগনস্টিক সুরক্ষা।'
          : 'Bilingual health guidance in Bangla and English with strict non-diagnostic clinical boundaries and disclaimers.',
      color: 'from-blue-500/10 to-primary-500/10 text-primary-800 border-primary-100',
    },
    {
      id: 'medicines',
      icon: Pill,
      title: language === 'bn' ? 'ওষুধ ও রিমাইন্ডার' : 'Medicine Management',
      desc:
        language === 'bn'
          ? 'প্রেসক্রিপশন অনুযায়ী ওষুধের ডোজ শিডিউল, অ্যালার্ট রিমাইন্ডার এবং গ্রহণ/মিস করার ট্র্যাকিং।'
          : 'User-entered dosage schedules, alert reminders, and adherence logging (Taken/Missed) to prevent skipped doses.',
      color: 'from-cyan-500/10 to-teal-500/10 text-cyan-800 border-cyan-100',
    },
    {
      id: 'appointments',
      icon: CalendarCheck,
      title: language === 'bn' ? 'ডাক্তার অ্যাপয়েন্টমেন্ট' : 'Doctor Appointments',
      desc:
        language === 'bn'
          ? 'ডাক্তারের তথ্য, ক্লিনিক/হাসপাতাল, ভিজিট শিডিউল ও অ্যাপয়েন্টমেন্ট নোটস এক প্ল্যাটফর্মে সংরক্ষণ।'
          : 'Centralize doctor profiles, visit dates, clinical preparation notes, and consultation history.',
      color: 'from-sky-500/10 to-indigo-500/10 text-sky-800 border-sky-100',
    },
    {
      id: 'family',
      icon: Users,
      title: language === 'bn' ? 'ফ্যামিলি ড্যাশবোর্ড' : 'Family Healthcare',
      desc:
        language === 'bn'
          ? 'পরিবারের সকল সদস্যের প্রোফাইল এবং ১-ক্লিকে কেয়ারগিভার প্রোফাইল পরিবর্তন।'
          : 'Multi-member family profiles with 1-click single-session caregiver profile switching.',
      color: 'from-emerald-500/10 to-teal-500/10 text-emerald-800 border-emerald-100',
    },
    {
      id: 'emergency',
      icon: ShieldAlert,
      title: language === 'bn' ? 'জরুরি সেবা ও হটলাইন' : 'Emergency Contacts',
      desc:
        language === 'bn'
          ? 'জাতীয় স্বাস্থ্য বাতায়ন (১৬২৬৩), জাতীয় জরুরি সেবা (৯৯৯) এবং পারিবারিক এসওএস নম্বর দ্রুত কলিং।'
          : 'Immediate 1-tap dialing for Bangladesh national helplines (16263, 999) and personal SOS contacts.',
      color: 'from-red-500/10 to-rose-500/10 text-red-800 border-red-100',
    },
  ];

  return (
    <div className="space-y-16 py-6 sm:py-10">
      {/* Hero Section */}
      <section className="text-center max-w-4xl mx-auto space-y-6">

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
          {language === 'bn' ? (
            <>
              বাংলাদেশের পরিবারের জন্য <br />
              <span className="text-primary-800">স্মার্ট ডিজিটাল স্বাস্থ্যসঙ্গী</span>
            </>
          ) : (
            <>
              Smart Family Healthcare Assistance for <br />
              <span className="text-primary-800">Every Family in Bangladesh</span>
            </>
          )}
        </h1>

        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          {language === 'bn'
            ? 'ওষুধের সময়সূচি, ডাক্তারের অ্যাপয়েন্টমেন্ট, পারিবারিক স্বাস্থ্য প্রোফাইল এবং নিরাপদ দ্বিভাষিক এআই স্বাস্থ্য পরামর্শ—সবকিছু এক জায়গায়।'
            : 'Organize family medicine routines, doctor visits, health profiles, and safe bilingual AI health guidance in one unified, caregiver-friendly web platform.'}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {isAuthenticated ? (
            <Link
              to="/dashboard"
              className="px-6 py-3 rounded-xl bg-primary-800 text-white font-bold hover:bg-primary-900 shadow-md flex items-center gap-2 text-sm"
            >
              <span>{language === 'bn' ? 'ড্যাশবোর্ডে প্রবেশ করুন' : 'Go to Dashboard'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="px-6 py-3 rounded-xl bg-primary-800 text-white font-bold hover:bg-primary-900 shadow-md flex items-center gap-2 text-sm"
              >
                <span>{language === 'bn' ? 'শুরু করুন (লগইন)' : 'Get Started (Login)'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/register"
                className="px-6 py-3 rounded-xl bg-white border border-slate-300 text-slate-700 font-bold hover:bg-slate-50 text-sm"
              >
                <span>{language === 'bn' ? 'নতুন অ্যাকাউন্ট খুলুন' : 'Create Account'}</span>
              </Link>
            </>
          )}
          <Link
            to="/install"
            className="px-6 py-3 rounded-xl bg-white border border-primary-300 text-primary-800 font-bold hover:bg-primary-50 text-sm flex items-center gap-2"
          >
            <span>{language === 'bn' ? 'অ্যাপ ডাউনলোড করুন' : 'Get the app'}</span>
          </Link>
        </div>

        {/* Quick Highlights */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500 font-medium">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{language === 'bn' ? 'দ্বিভাষিক (বাংলা ও ইংরেজি)' : 'Bilingual (Bangla & English)'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{language === 'bn' ? 'কঠোর নন-ডায়াগনস্টিক সুরক্ষা' : 'Strict Non-Diagnostic Guardrails'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{language === 'bn' ? 'জাতীয় হেল্পলাইন সংযুক্ত (১৬২৬৩)' : 'National Helplines (16263 & 999)'}</span>
          </div>
        </div>
      </section>

      {/* Safety Boundary Banner */}
      <section className="bg-amber-50/80 border border-amber-200 rounded-2xl p-5 sm:p-6 max-w-4xl mx-auto shadow-2xs">
        <div className="flex items-start gap-3.5">
          <ShieldCheck className="w-6 h-6 text-amber-700 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-amber-900">
              {language === 'bn'
                ? 'ক্লিনিক্যাল সুরক্ষা ও দায়িত্বশীলতার প্রতিশ্রুতি'
                : 'Clinical Safety & Informational Boundary Notice'}
            </h3>
            <p className="text-xs sm:text-sm text-amber-800 leading-relaxed">
              {language === 'bn'
                ? 'শুস্থসাথী এআই কোনো পেশাদার চিকিৎসা পরামর্শ, ক্লিনিক্যাল রোগ নির্ণয় বা ড্রাগ প্রেসক্রিপশন প্রদান করে না। এটি একটি সাধারণ স্বাস্থ্য তথ্য ও পারিবারিক সেবা সমন্বয়ের প্ল্যাটফর্ম। যেকোনো অসুস্থতায় রেজিস্টার্ড চিকিৎসকের সরাসরি পরামর্শ নিন।'
                : 'ShusthoShathi AI provides general health information and organizational assistance only. It strictly does not diagnose diseases, recommend drug prescriptions, or replace registered medical professionals.'}
            </p>
          </div>
        </div>
      </section>

      {/* Core 5 Modules Grid */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {language === 'bn' ? 'পাঁচটি প্রধান মডিউল' : 'Five Core Implementation Modules'}
          </h2>
          <p className="text-sm text-slate-500 max-w-xl mx-auto">
            {language === 'bn'
              ? 'পারিবারিক স্বাস্থ্য ব্যবস্থাপনার জন্য প্রয়োজনীয় সব টুলস একসাথে সাজানো।'
              : 'Everything required to organize family healthcare routines seamlessly in one place.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {coreModules.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.id}
                className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-subtle hover:shadow-card transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${mod.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{mod.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{mod.desc}</p>
                </div>
                <div className="pt-5 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-primary-800">
                  <span>{language === 'bn' ? 'কার্যকর মডিউল' : 'Active Module'}</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                </div>
              </div>
            );
          })}

          {/* Bangladesh Emergency Quick Access Card */}
          <div className="bg-gradient-to-br from-red-500 to-rose-600 text-white rounded-2xl p-6 shadow-md flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                <HeartPulse className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-base font-bold">
                {language === 'bn' ? 'জরুরি সরকারি সেবা' : 'Bangladesh Emergency Hotlines'}
              </h3>
              <p className="text-xs leading-relaxed text-red-50">
                {language === 'bn'
                  ? '১৬২৬৩ (স্বাস্থ্য বাতায়ন - ২৪ ঘণ্টা ফ্রি সরকারি ডাক্তার) ও ৯৯৯ (জরুরি অ্যাম্বুলেন্স সেবা)।'
                  : 'Instant access to Shastho Batayon (16263) and National Emergency Ambulance Services (999).'}
              </p>
            </div>
            <div className="pt-4 flex items-center gap-2">
              <a
                href="tel:16263"
                className="px-3 py-1.5 rounded-lg bg-white text-red-700 text-xs font-bold hover:bg-red-50 shadow-xs"
              >
                ১৬২৬৩ ডায়াল
              </a>
              <a
                href="tel:999"
                className="px-3 py-1.5 rounded-lg bg-red-700 text-white text-xs font-bold hover:bg-red-800 border border-white/20"
              >
                ৯৯৯ ডায়াল
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

