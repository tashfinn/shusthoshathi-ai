import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

export const Spinner = ({ size = 'w-8 h-8' }) => (
  <div className={`${size} border-[3px] border-primary-200 border-t-primary-800 rounded-full animate-spin`} role="status" aria-label="loading" />
);

export const Loader = ({ className = 'py-10', rows = 3 }) => {
  const { t } = useLanguage();
  return (
    <div className={`${className} flex flex-col items-center gap-3`}>
      <Spinner />
      <span className="text-xs font-semibold text-slate-400">{t('loading')}</span>
      <div className="w-full max-w-md space-y-2 px-4">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="h-10 rounded-xl bg-slate-100 animate-pulse" />
        ))}
      </div>
    </div>
  );
};
