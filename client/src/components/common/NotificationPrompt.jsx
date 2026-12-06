import React, { useEffect, useState } from 'react';
import { Bell } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

const KEY = 'ss_notif_prompt';

export const NotificationPrompt = () => {
  const { isAuthenticated } = useAuth();
  const { language } = useLanguage();
  const [show, setShow] = useState(false);
  const bn = language === 'bn';

  useEffect(() => {
    if (!isAuthenticated || typeof window === 'undefined' || !('Notification' in window)) return;
    if (Notification.permission !== 'default') { localStorage.setItem(KEY, Notification.permission); return; }
    if (localStorage.getItem(KEY)) return;
    const id = setTimeout(() => setShow(true), 800);
    return () => clearTimeout(id);
  }, [isAuthenticated]);

  const allow = async () => {
    setShow(false);
    try {
      const r = await Notification.requestPermission();
      localStorage.setItem(KEY, r);
    } catch { localStorage.setItem(KEY, 'error'); }
  };
  const later = () => { localStorage.setItem(KEY, 'dismissed'); setShow(false); };

  if (!show) return null;
  return (
    <div className="fixed inset-x-3 bottom-20 sm:bottom-6 sm:left-auto sm:right-6 sm:w-96 z-[60] bg-white border border-slate-200 shadow-xl rounded-2xl p-4">
      <div className="flex gap-3">
        <div className="w-10 h-10 shrink-0 rounded-xl bg-primary-50 text-primary-800 flex items-center justify-center"><Bell size={20} /></div>
        <div className="flex-1">
          <p className="text-sm font-bold text-slate-900">{bn ? 'নোটিফিকেশন চালু করবেন?' : 'Turn on notifications?'}</p>
          <p className="text-xs text-slate-500 mt-1">{bn ? 'ওষুধ ও অ্যাপয়েন্টমেন্টের রিমাইন্ডার পেতে অনুমতি দিন।' : 'Allow notifications to get medicine and appointment reminders.'}</p>
          <div className="flex gap-2 mt-3">
            <button onClick={allow} className="px-4 py-2 rounded-xl bg-primary-800 text-white text-xs font-bold">{bn ? 'অনুমতি দিন' : 'Allow'}</button>
            <button onClick={later} className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">{bn ? 'এখন না' : 'Not now'}</button>
          </div>
        </div>
      </div>
    </div>
  );
};
