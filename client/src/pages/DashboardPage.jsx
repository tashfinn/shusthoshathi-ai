import React, { useState, useEffect } from 'react';
import { Loader } from '../components/common/Loader';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useFamily } from '../context/FamilyContext';
import { api } from '../services/api';
import {
  Pill,
  CalendarCheck,
  Users,
  ShieldAlert,
  Bot,
  Clock,
  Check,
  X,
  ArrowRight,
  AlertCircle,
  Sparkles,
  Send,
  Heart,
} from 'lucide-react';

export const DashboardPage = () => {
  const { user } = useAuth();
  const { language, t } = useLanguage();
  const { family, members, activeMember } = useFamily();
  const navigate = useNavigate();

  const [schedule, setSchedule] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quickQuery, setQuickQuery] = useState('');

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const memberId = activeMember?._id || undefined;

      const [schedRes, appRes, medRes] = await Promise.all([
        api.medicines.getDailySchedule(memberId),
        api.appointments.getAppointments({ filter: 'upcoming', memberId }),
        api.medicines.getMedicines({ status: 'active', memberId }),
      ]);

      if (schedRes.success) setSchedule(schedRes.schedule || []);
      if (appRes.success) setAppointments(appRes.appointments || []);
      if (medRes.success) setMedicines(medRes.medicines || []);
    } catch (err) {
      console.warn('[Dashboard] Error fetching overview data:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, [activeMember]);

  const handleLogAdherence = async (medicineId, status, scheduleSlotId) => {
    try {
      const slot = schedule.find((s) => s.id === scheduleSlotId);
      await api.medicines.logAdherence(medicineId, status, slot?.dateTime, slot?.scheduledTime);
      // Update local state optimistically
      setSchedule((prev) =>
        prev.map((slot) => (slot.id === scheduleSlotId ? { ...slot, status } : slot))
      );
    } catch (err) {
      console.error('Failed to log adherence:', err);
    }
  };

  const handleQuickAiSubmit = (e) => {
    e.preventDefault();
    if (quickQuery.trim()) {
      navigate('/ai-assistant', { state: { initialQuery: quickQuery } });
    }
  };

  return (
    <div className="space-y-6">
      {/* Caregiver Welcome Banner */}
      <div className="bg-gradient-to-r from-primary-800 to-primary-900 text-white rounded-2xl p-6 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-cyanAccent-500/20 text-cyanAccent-300 text-xs font-bold border border-cyanAccent-400/30">
              {activeMember ? activeMember.name : t('allMembers')}
            </span>
            <span className="text-primary-200 text-xs">
              {family?.name || 'Family Healthcare'}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
            {language === 'bn' ? `স্বাগতম, ${user?.name || 'ব্যবহারকারী'}` : `Welcome back, ${user?.name || 'User'}`}
          </h1>
          <p className="text-xs sm:text-sm text-primary-200/90 max-w-xl">
            {language === 'bn'
              ? 'আজকের পারিবারিক ওষুধের রুটিন, আসন্ন ডাক্তার ভিজিট এবং স্বাস্থ্য রেকর্ড পর্যবেক্ষণ করুন।'
              : "Review today's medication routine, upcoming doctor consultations, and family records."}
          </p>
        </div>

        <Link
          to="/ai-assistant"
          className="self-start md:self-auto px-4 py-2.5 rounded-xl bg-cyanAccent-500 text-slate-900 font-bold hover:bg-cyanAccent-400 text-xs shadow-sm flex items-center gap-2 transition-all"
        >
          <Bot className="w-4 h-4" />
          <span>{language === 'bn' ? 'এআই পরামর্শ নিন' : 'Ask AI Assistant'}</span>
        </Link>
      </div>

      {/* 4 Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">{t('navMedicines')}</span>
            <div className="w-8 h-8 rounded-lg bg-primary-50 text-primary-800 flex items-center justify-center">
              <Pill className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900">{loading ? <span className="inline-block w-8 h-7 rounded-md bg-slate-100 animate-pulse align-middle" /> : medicines.length}</div>
          <span className="text-xs text-slate-400">
            {language === 'bn' ? 'সক্রিয় ওষুধ তালিকাভুক্ত' : 'Active prescriptions'}
          </span>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">{language === 'bn' ? 'আজকের ডোজ' : "Today's Doses"}</span>
            <div className="w-8 h-8 rounded-lg bg-cyan-50 text-cyan-800 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900">{loading ? <span className="inline-block w-8 h-7 rounded-md bg-slate-100 animate-pulse align-middle" /> : schedule.length}</div>
          <span className="text-xs text-slate-400">
            {language === 'bn' ? 'আজকের মোট শিডিউল' : 'Scheduled reminder slots'}
          </span>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">{t('navAppointments')}</span>
            <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-800 flex items-center justify-center">
              <CalendarCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900">{loading ? <span className="inline-block w-8 h-7 rounded-md bg-slate-100 animate-pulse align-middle" /> : appointments.length}</div>
          <span className="text-xs text-slate-400">
            {language === 'bn' ? 'আসন্ন ডাক্তার ভিজিট' : 'Upcoming doctor visits'}
          </span>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">{t('navFamily')}</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900">{members.length}</div>
          <span className="text-xs text-slate-400">
            {language === 'bn' ? 'নিবন্ধিত সদস্য' : 'Family members'}
          </span>
        </div>
      </div>

      {/* Main Grid: Left Schedule + Right Appointments & Emergency */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Today's Medication Routine */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-card space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary-800" />
                <h2 className="text-sm font-bold text-slate-900">{t('todaySchedule')}</h2>
              </div>
              <Link to="/medicines" className="text-xs font-bold text-primary-800 hover:underline flex items-center gap-1">
                <span>{t('viewAll')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {!loading && schedule.length > 0 && (() => {
              const taken = schedule.filter((s) => s.status === 'taken').length;
              const missed = schedule.filter((s) => s.status === 'missed').length;
              const pct = Math.round((taken / schedule.length) * 100);
              return (
                <div className="space-y-1.5" aria-label="Today's adherence">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                    <span>
                      {language === 'bn'
                        ? `আজকের ডোজ: ${taken}/${schedule.length} নেওয়া হয়েছে${missed ? `, ${missed}টি বাদ` : ''}`
                        : `Today's doses: ${taken}/${schedule.length} taken${missed ? `, ${missed} missed` : ''}`}
                    </span>
                    <span>{pct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full bg-emerald-500 transition-all" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })()}

            {loading ? (
              <Loader className="py-8" />
            ) : schedule.length === 0 ? (
              <div className="py-8 text-center space-y-2">
                <Pill className="w-8 h-8 text-slate-300 mx-auto" />
                <p className="text-xs text-slate-500">{t('noMedicines')}</p>
                <Link
                  to="/medicines"
                  className="inline-block px-3 py-1.5 rounded-lg bg-primary-50 text-primary-800 font-semibold text-xs hover:bg-primary-100"
                >
                  {language === 'bn' ? '+ নতুন ওষুধ যোগ করুন' : '+ Add Medication'}
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {schedule.map((slot) => (
                  <div key={slot.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-800 font-bold text-xs flex flex-col items-center justify-center border border-primary-100 shrink-0">
                        <span>{slot.scheduledTime}</span>
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-900">{slot.medicineName}</span>
                          <span className="text-xs px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-medium">
                            {slot.dosage}
                          </span>
                        </div>
                        <div className="text-xs text-slate-400 flex items-center gap-2">
                          <span>{slot.timing?.replace('_', ' ')}</span>
                          {slot.familyMember?.name && (
                            <>
                              <span>•</span>
                              <span className="text-primary-700 font-medium">{slot.familyMember.name}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Adherence Actions */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      {slot.status === 'taken' ? (
                        <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" />
                          {t('taken')}
                        </span>
                      ) : slot.status === 'missed' ? (
                        <span className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 text-xs font-bold border border-rose-200 flex items-center gap-1">
                          <X className="w-3.5 h-3.5" />
                          {t('missed')}
                        </span>
                      ) : (
                        <>
                          <button
                            onClick={() => handleLogAdherence(slot.medicineId, 'taken', slot.id)}
                            className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-2xs"
                          >
                            {t('markTaken')}
                          </button>
                          <button
                            onClick={() => handleLogAdherence(slot.medicineId, 'missed', slot.id)}
                            className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
                          >
                            {t('markMissed')}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick AI Question Input */}
          <div className="bg-gradient-to-r from-cyanAccent-50/50 to-primary-50/50 rounded-2xl border border-cyanAccent-200/80 p-4 shadow-subtle">
            <div className="flex items-center gap-2 mb-2">
              <Bot className="w-4 h-4 text-cyanAccent-700" />
              <span className="text-xs font-bold text-primary-900">
                {language === 'bn' ? 'এআই স্বাস্থ্য সহকারীকে প্রশ্ন করুন' : 'Ask AI Health Assistant'}
              </span>
            </div>
            <form onSubmit={handleQuickAiSubmit} className="flex gap-2">
              <input
                type="text"
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                placeholder={
                  language === 'bn'
                    ? 'যেমন: জ্বর ও মাথাব্যথা হলে প্রাথমিক করণীয় কী?'
                    : 'e.g. How to manage mild fever and headache at home?'
                }
                className="flex-1 px-3.5 py-2 text-xs rounded-xl bg-white border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-primary-800 text-white text-xs font-bold hover:bg-primary-900 flex items-center gap-1.5"
              >
                <span>{t('submit')}</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Right 1 Col: Upcoming Doctor Visit & Emergency */}
        <div className="space-y-4">
          {/* Upcoming Doctor Appointment */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-card space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <CalendarCheck className="w-4 h-4 text-primary-800" />
                <h3 className="text-xs font-bold text-slate-900">{t('upcomingVisits')}</h3>
              </div>
              <Link to="/appointments" className="text-xs font-bold text-primary-800 hover:underline">
                {t('viewAll')}
              </Link>
            </div>

            {appointments.length === 0 ? (
              <div className="py-6 text-center space-y-1">
                <p className="text-xs text-slate-400">{t('noAppointments')}</p>
                <Link
                  to="/appointments"
                  className="inline-block text-xs font-bold text-primary-800 hover:underline"
                >
                  {language === 'bn' ? '+ শিডিউল অ্যাপয়েন্টমেন্ট' : '+ Schedule Visit'}
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {appointments.slice(0, 2).map((app) => (
                  <div
                    key={app._id}
                    className="p-3 rounded-xl bg-slate-50/80 border border-slate-200/80 space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900">{app.doctorName}</span>
                      <span className="px-2 py-0.5 text-[0.75rem] rounded-md bg-sky-100 text-sky-800 font-bold">
                        {app.appointmentTime}
                      </span>
                    </div>
                    <p className="text-xs text-primary-700 font-medium">{app.specialization}</p>
                    <p className="text-xs text-slate-500 truncate">{app.hospitalOrClinic}</p>
                    <div className="text-[0.75rem] text-slate-400 pt-1 border-t border-slate-200/60 flex items-center justify-between">
                      <span>{new Date(app.appointmentDate).toLocaleDateString(language === 'bn' ? 'bn-BD' : 'en-US')}</span>
                      <span className="font-semibold text-slate-600">{app.familyMemberId?.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Bangladesh Emergency Quick Access Card */}
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-red-600" />
              <h3 className="text-xs font-bold text-red-900">
                {language === 'bn' ? 'জরুরি চিকিৎসা সহায়তা' : 'Emergency Medical Helplines'}
              </h3>
            </div>
            <p className="text-xs text-red-800 leading-relaxed">
              {language === 'bn'
                ? 'তাত্ক্ষণিক স্বাস্থ্য পরামর্শ বা জরুরি সহায়তার জন্য সরকারি টোল-ফ্রি হেল্পলাইনে কল করুন।'
                : 'Free nationwide 24/7 emergency telemedicine and ambulance hotlines.'}
            </p>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <a
                href="tel:16263"
                className="py-2 px-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs text-center shadow-xs"
              >
                16263 (ডাক্তার)
              </a>
              <a
                href="tel:999"
                className="py-2 px-2.5 rounded-xl bg-white border border-red-300 text-red-700 hover:bg-red-50 font-bold text-xs text-center shadow-2xs"
              >
                999 (অ্যাম্বুলেন্স)
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

