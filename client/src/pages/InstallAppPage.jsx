import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Smartphone, Download, Share, PlusSquare, CheckCircle2, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

// "Download the app" page. The app is installed from the browser (a progressive web app),
// because there is no Play Store or App Store release.
export const InstallAppPage = () => {
  const { language } = useLanguage();
  const bn = language === 'bn';
  const [canPrompt, setCanPrompt] = useState(Boolean(window.__shusthoInstallPrompt));
  const [installed, setInstalled] = useState(window.matchMedia?.('(display-mode: standalone)').matches);

  useEffect(() => {
    const ready = () => setCanPrompt(true);
    const done = () => { setInstalled(true); setCanPrompt(false); };
    window.addEventListener('shustho-install-ready', ready);
    window.addEventListener('appinstalled', done);
    return () => { window.removeEventListener('shustho-install-ready', ready); window.removeEventListener('appinstalled', done); };
  }, []);

  const install = async () => {
    const p = window.__shusthoInstallPrompt;
    if (!p) return;
    p.prompt();
    const { outcome } = await p.userChoice;
    window.__shusthoInstallPrompt = null;
    setCanPrompt(false);
    if (outcome === 'accepted') setInstalled(true);
  };

  const steps = [
    { icon: Smartphone, en: 'Android (Chrome): tap the button below, or open the ⋮ menu and choose "Install app".', bn: 'অ্যান্ড্রয়েড (ক্রোম): নিচের বোতামে চাপ দিন, অথবা ⋮ মেনু থেকে "Install app" বেছে নিন।' },
    { icon: Share, en: 'iPhone (Safari): tap the Share button.', bn: 'আইফোন (সাফারি): শেয়ার বোতামে চাপ দিন।' },
    { icon: PlusSquare, en: 'Then choose "Add to Home Screen". ShusthoShathi opens like an app.', bn: 'তারপর "Add to Home Screen" বেছে নিন। শুস্থসাথী অ্যাপের মতো খুলবে।' },
  ];

  return (
    <div className="max-w-2xl mx-auto py-8 space-y-6">
      <Link to="/" className="inline-flex items-center gap-1 text-sm text-slate-600 hover:text-primary-800">
        <ArrowLeft className="w-4 h-4" /> {bn ? 'হোমে ফিরুন' : 'Back to home'}
      </Link>
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5 text-center">
        <img src="/icon-192.png" alt="" className="w-20 h-20 mx-auto rounded-2xl" />
        <h1 className="text-2xl font-extrabold text-slate-900">{bn ? 'শুস্থসাথী অ্যাপ নিন' : 'Get the ShusthoShathi app'}</h1>
        <p className="text-slate-600 text-sm">
          {bn
            ? 'প্লে স্টোর ছাড়াই সরাসরি এই ওয়েবসাইট থেকে ফোনে ইনস্টল করুন। মাত্র কয়েক কেবি, কোনো APK লাগবে না।'
            : 'Install it on your phone straight from this website, no Play Store needed. It takes a few kilobytes and no APK file.'}
        </p>
        {installed ? (
          <p className="inline-flex items-center gap-2 text-emerald-700 font-semibold"><CheckCircle2 className="w-5 h-5" /> {bn ? 'অ্যাপটি ইনস্টল করা আছে' : 'The app is installed'}</p>
        ) : (
          <button
            onClick={install}
            disabled={!canPrompt}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-800 text-white font-bold shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-5 h-5" /> {bn ? 'অ্যাপ ইনস্টল করুন' : 'Install the app'}
          </button>
        )}
        {!canPrompt && !installed && (
          <p className="text-xs text-slate-500">{bn ? 'বোতামটি কাজ না করলে নিচের ধাপগুলো অনুসরণ করুন।' : 'If the button is greyed out, follow the steps below.'}</p>
        )}
      </div>
      <ol className="space-y-3">
        {steps.map((s, i) => (
          <li key={i} className="flex items-start gap-3 bg-white rounded-xl border border-slate-200 p-4">
            <s.icon className="w-5 h-5 text-primary-700 shrink-0 mt-0.5" />
            <span className="text-sm text-slate-700">{bn ? s.bn : s.en}</span>
          </li>
        ))}
      </ol>
      <p className="text-xs text-slate-500 text-center">
        {bn ? 'বিঃদ্রঃ এটি একটি কোর্স প্রকল্পের প্রোটোটাইপ; ডেমো তথ্য মাঝে মাঝে মুছে যেতে পারে।' : 'Note: this is a course-project prototype. Demo data may be reset from time to time.'}
      </p>
    </div>
  );
};

export default InstallAppPage;
