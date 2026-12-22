import React from 'react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import {
  LayoutDashboard,
  Bot,
  Pill,
  CalendarCheck,
  Users,
  ShieldAlert,
  User,
  Settings,
  X,
  Info,
} from 'lucide-react';

export const Sidebar = ({ isOpen, onClose }) => {
  const { t, language } = useLanguage();

  const navItems = [
    { to: '/dashboard', label: t('navDashboard'), icon: LayoutDashboard },
    { to: '/ai-assistant', label: t('navAiAssistant'), icon: Bot, badge: 'AI' },
    { to: '/medicines', label: t('navMedicines'), icon: Pill },
    { to: '/appointments', label: t('navAppointments'), icon: CalendarCheck },
    { to: '/family', label: t('navFamily'), icon: Users },
    { to: '/emergency', label: t('navEmergency'), icon: ShieldAlert, alert: true },
    { to: '/profile', label: t('navProfile'), icon: User },
    { to: '/settings', label: t('navSettings'), icon: Settings },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-16 bottom-0 left-0 z-40 w-64 bg-white border-r border-slate-200/80 flex flex-col justify-between transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-4 flex-1 overflow-y-auto">
          {/* Mobile close button */}
          <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-100 lg:hidden">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              {language === 'bn' ? 'মেনু' : 'Menu'}
            </span>
            <button
              onClick={onClose}
              className="p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-primary-50 text-primary-800 font-bold shadow-2xs border-l-4 border-primary-700'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`
                  }
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={`w-4 h-4 ${
                        item.alert ? 'text-red-500' : 'text-slate-500'
                      }`}
                    />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="px-1.5 py-0.5 text-[0.75rem] font-extrabold rounded-md bg-cyanAccent-100 text-cyanAccent-800 border border-cyanAccent-200">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Safety Boundary Notice Box */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/60 m-3 rounded-xl border">
          <div className="flex items-start gap-2">
            <Info className="w-4 h-4 text-primary-700 shrink-0 mt-0.5" />
            <div className="text-xs leading-relaxed text-slate-500">
              <span className="font-semibold text-slate-700 block mb-0.5">
                {language === 'bn' ? 'চিকিৎসা নীতিমালা' : 'Clinical Guardrails'}
              </span>
              {language === 'bn'
                ? 'সাধারণ স্বাস্থ্য তথ্যমূলক সেবা। কোনো প্রেসক্রিপশন বা রোগ নির্ণয় নয়।'
                : 'Informational health guidance only. No clinical diagnosis or prescription.'}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

