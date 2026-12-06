import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useMedicineReminders } from '../../hooks/useMedicineReminders';
import { api } from '../../services/api';
import { NotificationPrompt } from '../common/NotificationPrompt';

export const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const { language } = useLanguage();
  const { due, dismiss } = useMedicineReminders(isAuthenticated, language);

  const markDose = async (slot, status) => {
    try {
      await api.medicines.logAdherence(slot.medicineId, status, slot.dateTime, slot.scheduledTime);
    } catch { /* keep banner closed even if offline */ }
    dismiss(slot.id);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <NotificationPrompt />
      <Navbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex-1 flex">
        {isAuthenticated && (
          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        )}

        <main
          className={`flex-1 min-w-0 w-full transition-all duration-200 ${
            isAuthenticated ? 'lg:pl-64' : ''
          }`}
        >
          <div className="w-full max-w-[100rem] mx-auto px-4 py-5 sm:px-6 sm:py-6 lg:px-10 lg:py-8">
          {due.length > 0 && (
            <div className="fixed bottom-4 right-4 z-50 space-y-2 max-w-sm" role="alert" aria-live="assertive">
              {due.map((slot) => (
                <div key={slot.id} className="bg-white border border-emerald-300 shadow-lg rounded-2xl p-4 space-y-2">
                  <div className="text-xs font-bold text-emerald-800">
                    {language === 'bn' ? '⏰ ওষুধের সময় হয়েছে' : '⏰ Time for a medicine'}
                  </div>
                  <div className="text-sm text-slate-800">
                    <span className="font-semibold">{slot.scheduledTime}</span> · {slot.medicineName} {slot.dosage}
                    {slot.familyMember?.name ? ` (${slot.familyMember.name})` : ''}
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => markDose(slot, 'taken')} className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-semibold">
                      {language === 'bn' ? 'নেওয়া হয়েছে' : 'Mark taken'}
                    </button>
                    <button onClick={() => markDose(slot, 'missed')} className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold">
                      {language === 'bn' ? 'বাদ পড়েছে' : 'Missed'}
                    </button>
                    <button onClick={() => dismiss(slot.id)} className="px-3 py-1 rounded-lg text-slate-500 text-xs">
                      {language === 'bn' ? 'পরে' : 'Later'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
          <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

