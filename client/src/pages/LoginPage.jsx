import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { LogIn, Sparkles, AlertCircle, ArrowRight } from 'lucide-react';

export const LoginPage = () => {
  const { login } = useAuth();
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const from = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDemoFill = async () => {
    setEmail('demo@shusthoShathi.ai');
    setPassword('DemoUser123!');
    setError('');
    setSubmitting(true);
    try {
      await login('demo@shusthoShathi.ai', 'DemoUser123!');
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-8 sm:py-12">
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-card p-6 sm:p-8 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-primary-50 border border-primary-200 text-primary-800 flex items-center justify-center mx-auto shadow-2xs">
            <LogIn className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">
            {language === 'bn' ? 'শুস্থসাথী অ্যাকাউন্টে লগইন' : 'Log in to ShusthoShathi AI'}
          </h2>
          <p className="text-xs text-slate-500">
            {language === 'bn'
              ? 'আপনার পারিবারিক স্বাস্থ্য ড্যাশবোর্ডে প্রবেশ করুন'
              : 'Access your family healthcare dashboard and records'}
          </p>
        </div>

        {/* 1-Click Demo Login Pill */}
        <div className="bg-primary-50/80 border border-primary-200/80 rounded-xl p-3 text-center space-y-2">
          <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-primary-900">
            <Sparkles className="w-4 h-4 text-cyanAccent-600" />
            <span>{language === 'bn' ? 'বিশ্ববিদ্যালয় মূল্যায়ন ও ডেমো' : 'University Evaluation & Demo'}</span>
          </div>
          <p className="text-xs text-slate-600">
            {language === 'bn'
              ? 'তৈরি করা ডেমো ফ্যামিলি ডেটায় এক ক্লিকে প্রবেশ করুন'
              : 'Instant access with preloaded family profiles and schedules'}
          </p>
          <button
            type="button"
            onClick={handleDemoFill}
            disabled={submitting}
            className="w-full py-2 px-3 rounded-lg bg-primary-800 hover:bg-primary-900 text-white font-bold text-xs shadow-xs transition-colors"
          >
            {t('demoLoginBtn')} (Miftahul Islam Tashfin)
          </button>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 block">
              {t('emailAddress')}
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. user@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-600"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 block">
              {t('password')}
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-600"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 px-4 rounded-xl bg-primary-800 hover:bg-primary-900 text-white font-bold text-xs shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {submitting ? (
              <span>{t('loading')}</span>
            ) : (
              <>
                <span>{t('navLogin')}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Bottom Link */}
        <div className="text-center pt-2 border-t border-slate-100 text-xs text-slate-500">
          <span>{t('dontHaveAccount')} </span>
          <Link to="/register" className="font-bold text-primary-800 hover:underline">
            {t('navRegister')}
          </Link>
        </div>
      </div>
    </div>
  );
};

