import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import {
  Settings,
  Globe,
  Bell,
  Shield,
  Activity,
  Database,
  Info,
  CheckCircle2,
  RefreshCw,
  LogOut,
  AlertTriangle,
  PhoneCall,
  Lock,
  User,
  Edit2,
  Save,
  X,
  Cpu,
  Check,
} from 'lucide-react';

export const SettingsPage = () => {
  const { language, setLanguage, t } = useLanguage();
  const { user, updateUser, logout } = useAuth();

  // Notification states with localStorage persistence
  const [notifications, setNotifications] = useState(() => {
    try {
      const saved = localStorage.getItem('shustho_notifications');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return {
      medicineReminders: true,
      appointmentAlerts: true,
      emergencyBroadcast: true,
      weeklyReport: false,
    };
  });

  // Browser notification permission state
  const [browserPermission, setBrowserPermission] = useState(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      return Notification.permission;
    }
    return 'unsupported';
  });

  // System Health state
  const [healthStatus, setHealthStatus] = useState(null);
  const [latencyMs, setLatencyMs] = useState(null);
  const [isCheckingHealth, setIsCheckingHealth] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  // Profile Edit State
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileName, setProfileName] = useState(user?.name || '');
  const [profilePhone, setProfilePhone] = useState(user?.phone || '');
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileFeedback, setProfileFeedback] = useState(null); // { type: 'success' | 'error', message: '' }

  // Sync profile fields if user object loads/changes
  useEffect(() => {
    if (user) {
      setProfileName(user.name || '');
      setProfilePhone(user.phone || '');
    }
  }, [user]);

  // Check health diagnostics
  const checkBackendHealth = async () => {
    setIsCheckingHealth(true);
    setStatusMessage('');
    const startTime = performance.now();
    try {
      const res = await api.getHealth();
      const endTime = performance.now();
      setLatencyMs(Math.round(endTime - startTime));
      setHealthStatus(res);
      setStatusMessage(
        language === 'bn'
          ? 'সার্ভার এপিআই সফলভাবে সাড়া দিচ্ছে'
          : 'Backend REST API is fully operational'
      );
    } catch (err) {
      setHealthStatus({
        status: 'error',
        message: err.message || 'Cannot connect to backend server',
      });
      setStatusMessage(
        language === 'bn'
          ? 'সার্ভারের সাথে সংযোগ স্থাপন করা যায়নি'
          : 'Failed to communicate with backend server'
      );
    } finally {
      setIsCheckingHealth(false);
    }
  };

  useEffect(() => {
    checkBackendHealth();
  }, []);

  // Handle Notification Toggle with local persistence
  const handleToggleNotification = (key) => {
    setNotifications((prev) => {
      const updated = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem('shustho_notifications', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
  };

  // Request real Browser Web Notification Permission
  const requestBrowserPermission = async () => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      try {
        const perm = await Notification.requestPermission();
        setBrowserPermission(perm);
        if (perm === 'granted') {
          new Notification(
            language === 'bn' ? 'শুস্থসাথী এআই' : 'ShusthoShathi AI',
            {
              body:
                language === 'bn'
                  ? 'ব্রাউজার নোটিফিকেশন সফলভাবে সক্রিয় হয়েছে।'
                  : 'Browser notifications are now active.',
              icon: '/logo-icon.svg',
            }
          );
        }
      } catch (err) {
        console.warn('Notification permission error:', err);
      }
    }
  };

  // Switch Language & sync with server if logged in
  const handleLanguageChange = async (newLang) => {
    setLanguage(newLang);
    if (user) {
      try {
        await api.auth.updateProfile({ preferredLanguage: newLang });
      } catch (e) {}
    }
  };

  // Save Caregiver Profile
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setProfileSaving(true);
    setProfileFeedback(null);

    try {
      const res = await api.auth.updateProfile({
        name: profileName.trim(),
        phone: profilePhone.trim(),
        preferredLanguage: language,
      });

      if (res.success && res.user) {
        updateUser(res.user);
        setIsEditingProfile(false);
        setProfileFeedback({
          type: 'success',
          message: t('profileUpdatedSuccess'),
        });
        setTimeout(() => setProfileFeedback(null), 4000);
      }
    } catch (err) {
      setProfileFeedback({
        type: 'error',
        message: err.message || t('profileUpdateFailed'),
      });
    } finally {
      setProfileSaving(false);
    }
  };

  const handleCancelProfileEdit = () => {
    setProfileName(user?.name || '');
    setProfilePhone(user?.phone || '');
    setIsEditingProfile(false);
    setProfileFeedback(null);
  };

  const handleResetData = () => {
    const confirmText =
      language === 'bn'
        ? 'আপনি কি স্থানীয় ক্যাশ পরিষ্কার করে রিলোড করতে চান?'
        : 'Do you want to reset cached local preferences and reload?';
    if (window.confirm(confirmText)) {
      localStorage.removeItem('shustho_active_member');
      localStorage.removeItem('shustho_notifications');
      window.location.reload();
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <Settings className="w-7 h-7 text-primary-700" />
          {t('settingsTitle')}
        </h1>
        <p className="text-slate-500 text-sm mt-1">{t('settingsSubtitle')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Settings Controls */}
        <div className="lg:col-span-2 space-y-6">
          {/* 1. Language Preference Card */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-700 flex items-center justify-center">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  {t('settingsLanguageTitle')}
                </h2>
                <p className="text-xs text-slate-500">
                  {t('settingsLanguageSubtitle')}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <button
                type="button"
                onClick={() => handleLanguageChange('bn')}
                className={`p-4 rounded-xl border-2 text-left transition-all ${
                  language === 'bn'
                    ? 'border-primary-700 bg-primary-50/50 shadow-2xs'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-bold text-slate-900 text-sm flex items-center gap-2">
                    বাংলা (Bangla)
                  </span>
                  {language === 'bn' && (
                    <CheckCircle2 className="w-5 h-5 text-primary-700" />
                  )}
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  বাংলাদেশের পরিবার ও সেবাদানকারীদের জন্য উপযোগী সম্পূর্ণ বাংলা ইন্টারফেস
                </p>
              </button>

              <button
                type="button"
                onClick={() => handleLanguageChange('en')}
                className={`p-4 rounded-xl border-2 text-left transition-all ${
                  language === 'en'
                    ? 'border-primary-700 bg-primary-50/50 shadow-2xs'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-bold text-slate-900 text-sm flex items-center gap-2">
                    English
                  </span>
                  {language === 'en' && (
                    <CheckCircle2 className="w-5 h-5 text-primary-700" />
                  )}
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Standard English interface with full clinical safety & family management features
                </p>
              </button>
            </div>
          </div>

          {/* 2. Caregiver Profile & Account Information */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    {t('settingsProfileTitle')}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {t('settingsProfileSubtitle')}
                  </p>
                </div>
              </div>

              {!isEditingProfile && (
                <button
                  type="button"
                  onClick={() => setIsEditingProfile(true)}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 hover:border-primary-400 text-slate-700 hover:text-primary-800 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>{t('edit')}</span>
                </button>
              )}
            </div>

            {/* Profile Feedback Toast */}
            {profileFeedback && (
              <div
                className={`mb-4 p-3 rounded-xl text-xs font-medium flex items-center gap-2 ${
                  profileFeedback.type === 'success'
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-red-50 text-red-800 border border-red-200'
                }`}
              >
                {profileFeedback.type === 'success' ? (
                  <Check className="w-4 h-4 text-emerald-600" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-red-600" />
                )}
                <span>{profileFeedback.message}</span>
              </div>
            )}

            {isEditingProfile ? (
              <form onSubmit={handleSaveProfile} className="space-y-4 pt-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {language === 'bn' ? 'পুরো নাম *' : 'Full Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-700"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {language === 'bn' ? 'মোবাইল নম্বর' : 'Phone Number'}
                    </label>
                    <input
                      type="text"
                      value={profilePhone}
                      onChange={(e) => setProfilePhone(e.target.value)}
                      placeholder="+8801..."
                      className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-700"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {language === 'bn' ? 'ইমেইল অ্যাড্রেস' : 'Email Address'}
                  </label>
                  <input
                    type="email"
                    disabled
                    value={user?.email || ''}
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed"
                  />
                  <span className="text-[0.75rem] text-slate-400 mt-0.5 block">
                    {language === 'bn'
                      ? 'নিরাপত্তার স্বার্থে প্রাথমিক ইমেইল পরিবর্তন করা যায় না'
                      : 'Primary authentication email address is locked for security'}
                  </span>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={handleCancelProfileEdit}
                    disabled={profileSaving}
                    className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>{t('cancelChanges')}</span>
                  </button>

                  <button
                    type="submit"
                    disabled={profileSaving || !profileName.trim()}
                    className="px-4 py-2 rounded-xl bg-primary-800 text-white hover:bg-primary-900 text-xs font-bold flex items-center gap-1.5 shadow-2xs transition-colors disabled:opacity-50"
                  >
                    {profileSaving ? (
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Save className="w-3.5 h-3.5" />
                    )}
                    <span>{t('saveChanges')}</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 block text-xs mb-0.5">
                    {language === 'bn' ? 'কেয়ারগিভারের নাম' : 'Caregiver Name'}
                  </span>
                  <span className="font-bold text-slate-800 text-sm">
                    {user?.name || 'Miftahul Islam Tashfin'}
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 block text-xs mb-0.5">
                    {language === 'bn' ? 'ইমেইল অ্যাড্রেস' : 'Email Address'}
                  </span>
                  <span className="font-semibold text-slate-700">
                    {user?.email || 'demo@shusthoshathi.ai'}
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 block text-xs mb-0.5">
                    {language === 'bn' ? 'মোবাইল নম্বর' : 'Phone Number'}
                  </span>
                  <span className="font-semibold text-slate-700">
                    {user?.phone || '+8801712345678'}
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 block text-xs mb-0.5">
                    {language === 'bn' ? 'অ্যাকাউন্টের ধরন ও ভূমিকা' : 'Account Role'}
                  </span>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[0.75rem] font-bold bg-primary-100 text-primary-800">
                    {user?.role === 'admin' ? 'Administrator' : 'Primary Family Caregiver'}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* 3. Notifications & Reminders Card */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-cyanAccent-50 text-cyanAccent-700 flex items-center justify-center">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  {t('settingsNotificationTitle')}
                </h2>
                <p className="text-xs text-slate-500">
                  {t('settingsNotificationSubtitle')}
                </p>
              </div>
            </div>

            {/* Browser Permission Bar */}
            <div className="mb-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div>
                <span className="font-bold text-slate-800 block mb-0.5">
                  {t('browserNotificationPermission')}
                </span>
                <span className="text-xs text-slate-500">
                  {browserPermission === 'granted'
                    ? t('browserNotificationGranted')
                    : browserPermission === 'denied'
                    ? t('browserNotificationDenied')
                    : t('browserNotificationDefault')}
                </span>
              </div>

              {browserPermission !== 'granted' && browserPermission !== 'unsupported' && (
                <button
                  type="button"
                  onClick={requestBrowserPermission}
                  className="px-3 py-1.5 rounded-lg bg-cyanAccent-600 hover:bg-cyanAccent-700 text-white font-bold text-xs shadow-2xs transition-colors shrink-0"
                >
                  {t('requestBrowserNotification')}
                </button>
              )}
            </div>

            <div className="divide-y divide-slate-100">
              <div className="py-3.5 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    {language === 'bn'
                      ? 'দৈনিক ওষুধ খাওয়ার রিমাইন্ডার'
                      : 'Daily Medicine Dosage Reminders'}
                  </p>
                  <p className="text-xs text-slate-500">
                    {language === 'bn'
                      ? 'সকাল, দুপুর ও রাতের নির্ধারিত সময়ে রিমাইন্ডার প্রদর্শন'
                      : 'Trigger alerts based on scheduled morning, afternoon, and night dosages'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleNotification('medicineReminders')}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    notifications.medicineReminders ? 'bg-primary-700' : 'bg-slate-200'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                      notifications.medicineReminders ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <div className="py-3.5 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    {language === 'bn'
                      ? 'ডাক্তার অ্যাপয়েন্টমেন্ট অ্যালার্ট'
                      : 'Doctor Appointment Alerts'}
                  </p>
                  <p className="text-xs text-slate-500">
                    {language === 'bn'
                      ? 'অ্যাপয়েন্টমেন্টের ১ দিন পূর্বে ও ২ ঘণ্টা পূর্বে সতর্কতা'
                      : 'Notify caregiver 24 hours and 2 hours prior to consultation schedule'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleNotification('appointmentAlerts')}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    notifications.appointmentAlerts ? 'bg-primary-700' : 'bg-slate-200'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                      notifications.appointmentAlerts ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <div className="py-3.5 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    {language === 'bn'
                      ? 'জরুরি এসওএস অ্যালার্ট প্রোটোকল'
                      : 'Urgent SOS Broadcast Protocol'}
                  </p>
                  <p className="text-xs text-slate-500">
                    {language === 'bn'
                      ? 'এআই বা জরুরি পেজে লাল বিপদসংকেত সনাক্ত হলে সরাসরি হটলাইন হাইলাইট'
                      : 'Instantly promote national 999/16263 hotlines upon high-risk symptom detection'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleNotification('emergencyBroadcast')}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    notifications.emergencyBroadcast ? 'bg-primary-700' : 'bg-slate-200'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                      notifications.emergencyBroadcast ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>

            <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-2 text-xs text-slate-500">
              <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
              <span>{t('notificationTabNotice')}</span>
            </div>
          </div>

          {/* 4. Privacy & Compliance Card */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  {language === 'bn' ? 'ডেটা গোপনীয়তা ও আইনি সম্মতি' : 'Privacy & Compliance Standards'}
                </h2>
                <p className="text-xs text-slate-500">
                  {language === 'bn'
                    ? 'বাংলাদেশের সাইবার নিরাপত্তা আইন ২০২৬ ও ব্যক্তিগত তথ্য সুরক্ষা আইন অনুসারী'
                    : 'Aligned with Bangladesh Cyber Security Act 2026 & Personal Data Protection Act'}
                </p>
              </div>
            </div>

            <div className="space-y-3 text-xs text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div className="flex items-start gap-2">
                <Lock className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-800">
                    {language === 'bn' ? 'তথ্য সুরক্ষা ও গোপনীয়তা: ' : 'Data Security & Tokenization: '}
                  </span>
                  {language === 'bn'
                    ? 'পাসওয়ার্ডসমূহ Bcrypt অ্যালগরিদম দিয়ে ওয়ান-ওয়ে হ্যাশ করা হয় এবং সমস্ত যোগাযোগ JSON Web Token (JWT) দিয়ে সুরক্ষিত।'
                    : 'Passwords are irreversibly hashed using salted Bcrypt and API requests are verified through stateless JWT credentials.'}
                </div>
              </div>
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-800">
                    {language === 'bn' ? 'ক্লিনিক্যাল সীমাবদ্ধতা: ' : 'Clinical Non-Diagnostic Policy: '}
                  </span>
                  {language === 'bn'
                    ? 'শুস্থসাথী এআই কোনো প্রেসক্রিপশন বা রোগ নির্ণয় প্রদান করে না। এটি শুধুমাত্র পরিবারের স্বাস্থ্য তথ্য ব্যবস্থাপনায় সহায়তা করে।'
                    : 'ShusthoShathi AI never generates drug prescriptions or definitive disease diagnosis. It serves as an assistive family record organizer.'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 1 Column: Diagnostics & Helplines */}
        <div className="space-y-6">
          {/* Detailed System Diagnostics Card */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary-700" />
                {t('settingsHealthTitle')}
              </h2>
              <button
                type="button"
                onClick={checkBackendHealth}
                disabled={isCheckingHealth}
                className="p-1.5 rounded-lg text-slate-500 hover:text-primary-700 hover:bg-slate-100 transition-colors"
                title={language === 'bn' ? 'রিফ্রেশ করুন' : 'Refresh Diagnostics'}
              >
                <RefreshCw className={`w-4 h-4 ${isCheckingHealth ? 'animate-spin' : ''}`} />
              </button>
            </div>

            <div className="space-y-3">
              {/* Frontend Availability */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-xs text-slate-600 font-medium">
                  {language === 'bn' ? 'ফ্রন্টএন্ড ক্লায়েন্ট (Vite)' : 'Frontend (Vite)'}
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                  {language === 'bn' ? 'সক্রিয় (Port 5173)' : 'Online (5173)'}
                </span>
              </div>

              {/* Backend REST API */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-xs text-slate-600 font-medium">
                  {language === 'bn' ? 'সার্ভার এপিআই সংযোগ' : 'Backend REST API'}
                </span>
                <div className="text-right">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold ${
                      healthStatus?.status === 'healthy'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {healthStatus?.status === 'healthy'
                      ? language === 'bn' ? 'সক্রিয় (Port 5000)' : 'Online (5000)'
                      : language === 'bn' ? 'বিচ্ছিন্ন (Offline)' : 'Offline'}
                  </span>
                  {latencyMs !== null && (
                    <span className="text-[0.75rem] text-slate-400 block mt-0.5 font-mono">
                      {latencyMs}ms latency
                    </span>
                  )}
                </div>
              </div>

              {/* Database Architecture & State */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-600 font-medium flex items-center gap-1.5">
                    <Database className="w-3.5 h-3.5 text-slate-500" />
                    {language === 'bn' ? 'ডাটাবেস সংরক্ষণ' : 'Data Persistence'}
                  </span>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-[0.75rem] font-bold ${
                      healthStatus?.database?.connected
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {healthStatus?.database?.connected
                      ? 'MongoDB Atlas'
                      : language === 'bn' ? 'ইন-মেমোরি সেফ স্টোর' : 'In-Memory Safe Store'}
                  </span>
                </div>
                <p className="text-[0.75rem] text-slate-500 leading-normal pt-1">
                  {healthStatus?.database?.connected
                    ? 'MongoDB Atlas cloud database connected and active.'
                    : language === 'bn'
                    ? 'জিরো-কনফিগ মোড: সমস্ত ৫টি মডিউল ও ডেটা সক্রিয় রয়েছে কিন্তু সার্ভার রিস্টার্টে রিসেট হবে।'
                    : 'Zero-config mode: All 5 modules are functional in memory without local DB installation.'}
                </p>
              </div>

              {/* AI Engine Status */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-600 font-medium flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-slate-500" />
                    {language === 'bn' ? 'এআই স্বাস্থ্য ইঞ্জিন' : 'AI Assistant Engine'}
                  </span>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-[0.75rem] font-bold ${
                      healthStatus?.aiService?.modelConfigured
                        ? 'bg-cyanAccent-100 text-cyanAccent-800'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {healthStatus?.aiService?.modelConfigured
                      ? 'Open model (Qwen3 / gpt-oss)'
                      : language === 'bn' ? 'ক্লিনিক্যাল ফলব্যাক' : 'Clinical Fallback'}
                  </span>
                </div>
                <p className="text-[0.75rem] text-slate-500 leading-normal pt-1">
                  {healthStatus?.aiService?.modelConfigured
                    ? (language === 'bn' ? 'ওপেন-সোর্স ভাষা মডেল সক্রিয়; জরুরি ৯৯৯/১৬২৬৩ সুরক্ষা ও ক্লিনিক্যাল ফলব্যাক চালু।' : 'Open-weights language model active, with 999/16263 triage and the clinical engine as backup.')
                    : language === 'bn'
                    ? 'অন্তর্নির্মিত ক্লিনিক্যাল নলেজ ও ৯৯৯/১৬২৬৩ ইমার্জেন্সি ইন্টারসেপ্টর সক্রিয়।'
                    : 'Embedded clinical rule engine and 999/16263 emergency triage active.'}
                </p>
              </div>

              {statusMessage && (
                <p className="text-xs text-slate-500 text-center italic mt-1">
                  {statusMessage}
                </p>
              )}
            </div>
          </div>

          {/* Quick Helplines Box */}
          <div className="bg-gradient-to-br from-primary-900 to-slate-900 rounded-2xl p-6 text-white shadow-sm">
            <h3 className="text-sm font-bold flex items-center gap-2 mb-2 text-cyanAccent-300">
              <PhoneCall className="w-4 h-4" />
              {language === 'bn' ? 'জরুরি জরুরি নম্বর' : 'National Helplines'}
            </h3>
            <p className="text-xs text-slate-300 mb-4 leading-relaxed">
              {language === 'bn'
                ? 'যেকোনো চিকিৎসা সংক্রান্ত জরুরি প্রয়োজনে সরকারি টোল-ফ্রি হটলাইনে সরাসরি কল করুন:'
                : 'Free direct telephone access across Bangladesh for urgent care:'}
            </p>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <a
                href="tel:999"
                className="flex items-center justify-between p-2.5 rounded-lg bg-white/10 hover:bg-white/20 transition-all font-bold"
              >
                <span>৯৯৯ জাতীয় সেবা</span>
                <span className="text-red-300">999</span>
              </a>
              <a
                href="tel:16263"
                className="flex items-center justify-between p-2.5 rounded-lg bg-white/10 hover:bg-white/20 transition-all font-bold"
              >
                <span>স্বাস্থ্য বাতায়ন</span>
                <span className="text-cyanAccent-300">16263</span>
              </a>
              <a
                href="tel:333"
                className="flex items-center justify-between p-2.5 rounded-lg bg-white/10 hover:bg-white/20 transition-all font-bold"
              >
                <span>৩৩৩ জাতীয় তথ্য</span>
                <span className="text-amber-300">333</span>
              </a>
              <a
                href="tel:10655"
                className="flex items-center justify-between p-2.5 rounded-lg bg-white/10 hover:bg-white/20 transition-all font-bold"
              >
                <span>আইইডিসিআর</span>
                <span className="text-emerald-300">10655</span>
              </a>
            </div>
          </div>

          {/* Local Cache & Session Actions */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs">
            <h3 className="text-sm font-bold text-slate-900 mb-3">
              {language === 'bn' ? 'সেশন ও ক্যাশ ব্যবস্থাপনা' : 'Session & Cache Control'}
            </h3>
            <div className="space-y-2">
              <button
                type="button"
                onClick={handleResetData}
                className="w-full text-xs font-semibold py-2.5 px-3 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                {language === 'bn' ? 'লোকাল প্রিফারেন্স রিসেট করুন' : 'Reset Local Preferences'}
              </button>
              <button
                type="button"
                onClick={() => {
                  logout();
                  window.location.href = '/login';
                }}
                className="w-full text-xs font-semibold py-2.5 px-3 rounded-xl bg-red-50 text-red-700 hover:bg-red-100 transition-colors flex items-center justify-center gap-2"
              >
                <LogOut className="w-3.5 h-3.5" />
                {language === 'bn' ? 'অ্যাকাউন্ট থেকে লগআউট' : 'Sign Out Account'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
