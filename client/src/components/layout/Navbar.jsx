import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useFamily } from '../../context/FamilyContext';
import {
  PhoneCall,
  Globe,
  User,
  Users,
  LogOut,
  Settings,
  ChevronDown,
  Menu,
  ShieldAlert,
} from 'lucide-react';

export const Navbar = ({ onToggleSidebar }) => {
  const { user, logout, isAuthenticated } = useAuth();
  const { language, toggleLanguage, t } = useLanguage();
  const { members, activeMember, setActiveMember } = useFamily();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [memberMenuOpen, setMemberMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
      <div className="px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Mobile Menu Trigger + Logo */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          {isAuthenticated && (
            <button
              onClick={onToggleSidebar}
              className="lg:hidden p-1.5 sm:p-2 -ml-1 sm:ml-0 rounded-lg text-slate-600 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}

          <Link to={isAuthenticated ? '/dashboard' : '/'} className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            <div className="shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-primary-800 to-cyanAccent-500 flex items-center justify-center shadow-sm">
              <svg className="w-5 h-5 text-white" viewBox="0 0 100 100" fill="none">
                <path
                  d="M42 22C42 19.8 43.8 18 46 18H54C56.2 18 58 19.8 58 22V42H78C80.2 42 82 43.8 82 46V54C82 56.2 80.2 58 78 58H58V78C58 80.2 56.2 82 54 82H46C43.8 82 42 80.2 42 78V58H22C19.8 58 18 56.2 18 54V46C18 43.8 19.8 42 22 42H42V22Z"
                  fill="white"
                />
                <path
                  d="M22 50C36 50 44 42 50 26C56 42 64 50 78 50C64 50 56 58 50 74C44 58 36 50 22 50Z"
                  fill="#67e8f9"
                  opacity="0.9"
                />
              </svg>
            </div>
            <div className="flex flex-col min-w-0 overflow-hidden">
              <span className="font-extrabold text-[0.8125rem] min-[360px]:text-sm sm:text-base tracking-tight text-primary-900 leading-tight whitespace-nowrap truncate">
                ShusthoShathi<span className="hidden min-[400px]:inline text-cyanAccent-600"> AI</span>
              </span>
              <span className="hidden sm:block text-[0.75rem] text-slate-500 font-medium tracking-wide whitespace-nowrap">
                {language === 'bn' ? 'স্মার্ট ফ্যামিলি হেলথকেয়ার' : 'Family Healthcare'}
              </span>
            </div>
          </Link>
        </div>

        {/* Center / Right Controls */}
        <div className="flex items-center gap-1 min-[360px]:gap-1.5 sm:gap-4 shrink-0">
          {/* Caregiver Profile Switcher (Only if authenticated and has family members) */}
          {isAuthenticated && members.length > 0 && (
            <div className="relative">
              <button
                onClick={() => {
                  setMemberMenuOpen(!memberMenuOpen);
                  setUserMenuOpen(false);
                }}
                className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50/70 hover:bg-slate-100 text-xs font-medium text-slate-700"
                title={t('switchMember')}
              >
                <Users className="w-3.5 h-3.5 text-primary-600" />
                <span className="max-w-[120px] truncate">
                  {activeMember ? activeMember.name : t('allMembers')}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {memberMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-slate-200 py-1.5 z-50">
                  <div className="px-3 py-1.5 border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    {t('switchMember')}
                  </div>
                  <button
                    onClick={() => {
                      setActiveMember(null);
                      setMemberMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs font-medium flex items-center justify-between hover:bg-slate-50 ${
                      activeMember === null ? 'bg-primary-50 text-primary-700 font-bold' : 'text-slate-700'
                    }`}
                  >
                    <span>{t('allMembers')}</span>
                    {activeMember === null && <span className="w-1.5 h-1.5 rounded-full bg-primary-600" />}
                  </button>
                  {members.map((m) => (
                    <button
                      key={m._id}
                      onClick={() => {
                        setActiveMember(m);
                        setMemberMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs font-medium flex items-center justify-between hover:bg-slate-50 ${
                        activeMember?._id === m._id ? 'bg-primary-50 text-primary-700 font-bold' : 'text-slate-700'
                      }`}
                    >
                      <div className="flex flex-col">
                        <span>{m.name}</span>
                        <span className="text-[0.75rem] text-slate-400">{m.relationship}</span>
                      </div>
                      {activeMember?._id === m._id && <span className="w-1.5 h-1.5 rounded-full bg-primary-600" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Bangladesh Emergency Quick-Dial Pill */}
          <Link
            to="/emergency"
            aria-label="Emergency 999 / 16263"
            className="flex items-center gap-1.5 p-1.5 min-[360px]:p-2 md:px-2.5 md:py-1.5 rounded-lg bg-red-50 text-red-700 hover:bg-red-100 border border-red-200/80 text-xs font-bold transition-colors"
            title="Bangladesh Emergency Helplines (999, 16263)"
          >
            <ShieldAlert className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-red-600" />
            <span className="hidden md:inline font-bold">SOS</span>
            <span className="hidden md:inline text-xs font-semibold whitespace-nowrap">16263 | 999</span>
          </Link>

          {/* Bilingual Language Switcher */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1 sm:gap-1.5 px-1.5 min-[360px]:px-2 sm:px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 shadow-2xs"
            title={language === 'bn' ? 'Switch to English' : 'বাংলায় পরিবর্তন করুন'}
          >
            <Globe className="hidden sm:block w-3.5 h-3.5 text-cyanAccent-600" />
            <span className="font-bold whitespace-nowrap"><span className="sm:hidden">{language === 'bn' ? 'EN' : 'বাং'}</span><span className="hidden sm:inline">{language === 'bn' ? 'English' : 'বাংলা'}</span></span>
          </button>

          {/* User Account Menu / Auth Links */}
          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => {
                  setUserMenuOpen(!userMenuOpen);
                  setMemberMenuOpen(false);
                }}
                className="flex items-center gap-2 p-0.5 sm:p-1.5 rounded-lg hover:bg-slate-100"
              >
                <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-800 font-bold flex items-center justify-center text-xs border border-primary-200">
                  {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-lg border border-slate-200 py-1.5 z-50">
                  <div className="px-3.5 py-2 border-b border-slate-100">
                    <p className="text-xs font-bold text-slate-900 truncate">{user?.name}</p>
                    <p className="text-xs text-slate-400 truncate">{user?.email}</p>
                  </div>
                  <Link
                    to="/profile"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3.5 py-2 text-xs text-slate-700 hover:bg-slate-50"
                  >
                    <User className="w-3.5 h-3.5 text-slate-500" />
                    <span>{t('navProfile')}</span>
                  </Link>
                  <Link
                    to="/settings"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3.5 py-2 text-xs text-slate-700 hover:bg-slate-50"
                  >
                    <Settings className="w-3.5 h-3.5 text-slate-500" />
                    <span>{t('navSettings')}</span>
                  </Link>
                  <div className="border-t border-slate-100 my-1" />
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-red-600 hover:bg-red-50 text-left font-medium"
                  >
                    <LogOut className="w-3.5 h-3.5 text-red-500" />
                    <span>{t('navLogout')}</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-1 sm:gap-2">
              <Link
                to="/login"
                className="text-xs font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap text-white bg-primary-800 sm:bg-transparent sm:text-primary-800 hover:bg-primary-50 hover:text-primary-800"
              >
                {t('navLogin')}
              </Link>
              <Link
                to="/register"
                className="hidden sm:inline-block text-xs font-semibold px-3 py-1.5 rounded-lg bg-primary-800 text-white hover:bg-primary-900 shadow-sm"
              >
                {t('navRegister')}
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

