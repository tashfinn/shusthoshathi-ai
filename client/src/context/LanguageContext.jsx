import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const translations = {
  // Brand & Slogans
  brandName: {
    bn: 'শুস্থসাথী এআই',
    en: 'ShusthoShathi AI',
  },
  brandTagline: {
    bn: 'স্মার্ট ফ্যামিলি হেলথকেয়ার অ্যাসিস্ট্যান্স প্ল্যাটফর্ম',
    en: 'Smart Family Healthcare Assistance Platform',
  },
  bangladeshCare: {
    bn: 'বাংলাদেশের প্রতিটি পরিবারের ডিজিটাল স্বাস্থ্যসঙ্গী',
    en: 'A Digital Healthcare Companion for Every Family in Bangladesh',
  },

  // Navigation Items
  navDashboard: { bn: 'ড্যাশবোর্ড', en: 'Dashboard' },
  navAiAssistant: { bn: 'এআই স্বাস্থ্য সহকারী', en: 'AI Health Assistant' },
  navMedicines: { bn: 'ওষুধ ও রিমাইন্ডার', en: 'Medicines & Reminders' },
  navAppointments: { bn: 'ডাক্তার অ্যাপয়েন্টমেন্ট', en: 'Doctor Appointments' },
  navFamily: { bn: 'ফ্যামিলি প্রোফাইল', en: 'Family Profiles' },
  navEmergency: { bn: 'জরুরি সেবা ও হটলাইন', en: 'Emergency Services' },
  navProfile: { bn: 'ব্যবহারকারী প্রোফাইল', en: 'User Profile' },
  navSettings: { bn: 'সেটিংস', en: 'Settings' },
  navLogout: { bn: 'লগআউট', en: 'Logout' },
  navLogin: { bn: 'লগইন', en: 'Login' },
  navRegister: { bn: 'রেজিস্ট্রেশন', en: 'Register' },

  // Emergency Hotlines
  emergencyHelpline: { bn: 'জরুরি সেবা', en: 'Emergency' },
  shasthoBatayon: { bn: 'স্বাস্থ্য বাতায়ন (১৬২৬৩)', en: 'Shastho Batayon (16263)' },
  nationalEmergency: { bn: 'জাতীয় জরুরি সেবা (৯৯৯)', en: 'National Emergency (999)' },
  citizenService: { bn: 'নাগরিক সেবা (৩৩৩)', en: 'Citizen Helpline (333)' },
  iedcrHelpline: { bn: 'আইইডিসিআর (১০৬৫৫)', en: 'IEDCR (10655)' },

  // Caregiver Switcher
  activeProfile: { bn: 'সক্রিয় প্রোফাইল', en: 'Active Profile' },
  switchMember: { bn: 'পরিবারের সদস্য পরিবর্তন', en: 'Switch Family Member' },
  allMembers: { bn: 'সকল সদস্য', en: 'All Members' },

  // Common UI Actions
  save: { bn: 'সংরক্ষণ করুন', en: 'Save' },
  cancel: { bn: 'বাতিল', en: 'Cancel' },
  edit: { bn: 'সম্পাদনা', en: 'Edit' },
  delete: { bn: 'মুছে ফেলুন', en: 'Delete' },
  add: { bn: 'নতুন যোগ করুন', en: 'Add New' },
  loading: { bn: 'লোড হচ্ছে...', en: 'Loading...' },
  submit: { bn: 'জমা দিন', en: 'Submit' },
  search: { bn: 'অনুসন্ধান করুন...', en: 'Search...' },
  actions: { bn: 'পদক্ষেপ', en: 'Actions' },
  status: { bn: 'অবস্থা', en: 'Status' },
  viewAll: { bn: 'সব দেখুন', en: 'View All' },
  copy: { bn: 'কপি', en: 'Copy' },
  copied: { bn: 'কপি হয়েছে!', en: 'Copied!' },
  confirmDelete: {
    bn: 'আপনি কি নিশ্চিত যে এটি মুছে ফেলতে চান?',
    en: 'Are you sure you want to delete this record?',
  },

  // Settings & Profile specific keys
  settingsTitle: { bn: 'অ্যাপ্লিকেশন সেটিংস', en: 'Application Settings' },
  settingsSubtitle: {
    bn: 'ভাষা, নোটিফিকেশন, প্রোফাইল ডেটা এবং সিস্টেম স্থিতি নিয়ন্ত্রণ করুন',
    en: 'Manage language, alert notifications, profile credentials, and system diagnostics',
  },
  settingsLanguageTitle: { bn: 'ভাষা নির্বাচন (Language)', en: 'Language & Localization' },
  settingsLanguageSubtitle: {
    bn: 'সম্পূর্ণ অ্যাপ্লিকেশন এবং এআই স্বাস্থ্য সহকারীর ভাষা নির্ধারণ করুন',
    en: 'Choose preferred language across the entire platform and AI consultations',
  },
  settingsNotificationTitle: { bn: 'সতর্কবার্তা ও রিমাইন্ডার', en: 'Notifications & Alert Reminders' },
  settingsNotificationSubtitle: {
    bn: 'ওষুধ খাওয়ার সময়সূচি এবং ডাক্তার অ্যাপয়েন্টমেন্ট অ্যালার্ট কনফিগার করুন',
    en: 'Configure medicine routine schedules and doctor visit alerts',
  },
  settingsProfileTitle: { bn: 'কেয়ারগিভার প্রোফাইল তথ্য', en: 'Caregiver Profile Information' },
  settingsProfileSubtitle: {
    bn: 'আপনার প্রাথমিক যোগাযোগের তথ্য ও নাম পরিবর্তন বা সংরক্ষণ করুন',
    en: 'Manage your primary contact information and personal details',
  },
  settingsHealthTitle: { bn: 'সিস্টেম স্ট্যাটাস ও ডায়াগনস্টিকস', en: 'System Diagnostics & Health' },
  saveChanges: { bn: 'পরিবর্তন সংরক্ষণ করুন', en: 'Save Changes' },
  cancelChanges: { bn: 'বাতিল করুন', en: 'Cancel' },
  profileUpdatedSuccess: { bn: 'প্রোফাইল সফলভাবে আপডেট করা হয়েছে!', en: 'Profile updated successfully!' },
  profileUpdateFailed: { bn: 'প্রোফাইল সংরক্ষণে সমস্যা হয়েছে।', en: 'Failed to update profile.' },
  requestBrowserNotification: { bn: 'ব্রাউজার নোটিফিকেশন সক্রিয় করুন', en: 'Enable Browser Notifications' },
  browserNotificationGranted: { bn: 'ব্রাউজার পারমিশন অনুমোদিত (ট্যাব খোলা থাকলে সক্রিয়)', en: 'Browser Permission Granted (Active while tab is open)' },
  browserNotificationDenied: { bn: 'ব্রাউজার সেটিংসে পারমিশন ব্লক করা আছে (শুধুমাত্র ইন-অ্যাপ ব্যাজ দেখাবে)', en: 'Browser Permission Denied (In-app badges only)' },
  browserNotificationDefault: { bn: 'পারমিশন চাওয়া হয়নি (ক্লিক করে চালু করুন)', en: 'Permission not requested yet (Click to enable)' },
  notificationTabNotice: {
    bn: 'বিজ্ঞপ্তি: ব্রাউজার নোটিফিকেশন শুধুমাত্র শুস্থসাথী এআই ট্যাব খোলা থাকা অবস্থায় অ্যালার্ট দেবে। ব্রাউজার সম্পূর্ণ বন্ধ থাকলে পুশ নোটিফিকেশন সার্ভিস ওয়ার্কারের মাধ্যমে ভবিষ্যৎ সংস্করণে যুক্ত হবে।',
    en: 'Notice: Web notifications trigger alerts while this browser tab remains open. Offline closed-browser push reminders require service-worker registration in a future release.',
  },

  // Medical Disclaimer Warning
  safetyNoticeHeader: {
    bn: 'ক্লিনিক্যাল সুরক্ষা ও সীমাবদ্ধতা নীতিমালা',
    en: 'Clinical Safety & Boundary Notice',
  },
  safetyNoticeBody: {
    bn: 'শুস্থসাথী এআই শুধুমাত্র সাধারণ স্বাস্থ্য তথ্য প্রদানের জন্য তৈরি। এটি কোনো রোগ নির্ণয় বা চিকিৎসা প্রেসক্রিপশন প্রদান করে না এবং নিবন্ধিত চিকিৎসকের বিকল্প নয়।',
    en: 'ShusthoShathi AI provides general health information and organizational support only. It operates strictly within non-diagnostic boundaries and never replaces professional medical diagnosis, treatment, or prescription advice.',
  },

  // Today's Routine
  todaySchedule: { bn: 'আজকের ওষুধের রুটিন', en: "Today's Medicine Schedule" },
  markTaken: { bn: 'খেয়েছি', en: 'Mark Taken' },
  markMissed: { bn: 'বাদ গেছে', en: 'Mark Missed' },
  taken: { bn: 'গৃহীত', en: 'Taken' },
  missed: { bn: 'বাদ গেছে', en: 'Missed' },
  pending: { bn: 'বাকি আছে', en: 'Pending' },

  // Upcoming Appointments
  upcomingVisits: { bn: 'আসন্ন ডাক্তার অ্যাপয়েন্টমেন্ট', en: 'Upcoming Doctor Appointments' },
  noAppointments: { bn: 'কোনো আসন্ন অ্যাপয়েন্টমেন্ট নেই', en: 'No upcoming appointments scheduled' },
  noMedicines: { bn: 'কোনো সক্রিয় ওষুধ তালিকাভুক্ত নেই', en: 'No active medicines listed' },

  // Auth Forms
  emailAddress: { bn: 'ইমেইল অ্যাড্রেস', en: 'Email Address' },
  password: { bn: 'পাসওয়ার্ড', en: 'Password' },
  fullName: { bn: 'পুরো নাম', en: 'Full Name' },
  phoneNumber: { bn: 'মোবাইল নম্বর', en: 'Phone Number' },
  dontHaveAccount: { bn: 'নতুন অ্যাকাউন্ট তৈরি করবেন?', en: "Don't have an account?" },
  alreadyHaveAccount: { bn: 'আগে থেকেই অ্যাকাউন্ট আছে?', en: 'Already have an account?' },
  demoLoginBtn: { bn: 'এক ক্লিকে ডেমো লগইন', en: '1-Click Demo Login' },
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(() => {
    return localStorage.getItem('shustho_lang') || 'bn';
  });

  const setLanguage = (newLang) => {
    setLanguageState(newLang);
    localStorage.setItem('shustho_lang', newLang);
    document.documentElement.lang = newLang;
  };

  useEffect(() => {
    localStorage.setItem('shustho_lang', language);
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(language === 'bn' ? 'en' : 'bn');
  };

  const t = (key) => {
    if (!translations[key]) return key;
    return translations[key][language] || translations[key]['en'] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
