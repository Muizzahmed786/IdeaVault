import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const Navbar = ({ activeTab, setActiveTab, dueCount = 0, onOpenRemindersModal }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 bg-[#FAF8F2] dark:bg-[#161925] border-b-4 border-[#050505] shadow-[0_4px_0_#050505] px-4 sm:px-6 py-3 transition-all">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Brand Logo & Top Controls Row */}
        <div className="flex items-center justify-between">
          <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => setActiveTab && setActiveTab(isAuthenticated ? 'overview' : 'landing')}
          >
            <div className="w-10 h-10 bg-[#FFD43B] border-3 border-[#050505] shadow-[3px_3px_0_#050505] flex items-center justify-center font-extrabold text-[#050505] group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:shadow-[1px_1px_0_#050505] transition-all">
              <svg className="w-6 h-6 stroke-[#050505]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight text-[#050505] dark:text-[#F3F4F6] uppercase">
                Idea<span className="bg-[#050505] text-[#FFD43B] px-1.5 py-0.5 ml-0.5 border border-[#050505]">Vault</span>
              </h1>
              <p className="text-[10px] text-[#050505] dark:text-[#F3F4F6]/80 font-black tracking-widest uppercase">Capture & Elevate</p>
            </div>
          </div>

          {/* Mobile Right Quick Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 bg-[#FFD43B] dark:bg-[#2878FF] border-3 border-[#050505] shadow-[2px_2px_0_#050505] text-[#050505] dark:text-white font-black transition-all cursor-pointer"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? '☀️' : '🌙'}
            </button>
            {isAuthenticated && (
              <button
                onClick={onOpenRemindersModal}
                className="relative p-2 bg-[#FFD43B] border-3 border-[#050505] shadow-[2px_2px_0_#050505] text-[#050505] font-extrabold cursor-pointer"
              >
                🔔
                {dueCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 border border-[#050505] bg-[#FF5A4F] text-white font-black text-[9px] flex items-center justify-center">
                    {dueCount}
                  </span>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Modular Navigation Bar (Logged-In Workspaces vs Public Links) */}
        {isAuthenticated ? (
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto py-1 scrollbar-none">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-3 py-1.5 text-xs font-black border-3 border-[#050505] transition-all cursor-pointer uppercase whitespace-nowrap ${
                activeTab === 'overview'
                  ? 'bg-[#FFD43B] text-[#050505] shadow-[3px_3px_0_#050505]'
                  : 'bg-white dark:bg-[#1F2436] text-[#050505] dark:text-[#F3F4F6] hover:bg-[#FAF8F2] shadow-[2px_2px_0_#050505]'
              }`}
            >
              Overview
            </button>

            <button
              onClick={() => setActiveTab('ideas')}
              className={`px-3 py-1.5 text-xs font-black border-3 border-[#050505] transition-all cursor-pointer uppercase whitespace-nowrap ${
                activeTab === 'ideas'
                  ? 'bg-[#2878FF] text-white shadow-[3px_3px_0_#050505]'
                  : 'bg-white dark:bg-[#1F2436] text-[#050505] dark:text-[#F3F4F6] hover:bg-[#FAF8F2] shadow-[2px_2px_0_#050505]'
              }`}
            >
              Ideas
            </button>

            <button
              onClick={() => setActiveTab('create')}
              className={`px-3 py-1.5 text-xs font-black border-3 border-[#050505] transition-all cursor-pointer uppercase whitespace-nowrap ${
                activeTab === 'create'
                  ? 'bg-[#00A86B] text-white shadow-[3px_3px_0_#050505]'
                  : 'bg-[#00A86B]/90 text-white hover:bg-[#00A86B] shadow-[2px_2px_0_#050505]'
              }`}
            >
              + Create
            </button>

            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-3 py-1.5 text-xs font-black border-3 border-[#050505] transition-all cursor-pointer uppercase whitespace-nowrap ${
                activeTab === 'analytics'
                  ? 'bg-[#9333EA] text-white shadow-[3px_3px_0_#050505]'
                  : 'bg-white dark:bg-[#1F2436] text-[#050505] dark:text-[#F3F4F6] hover:bg-[#FAF8F2] shadow-[2px_2px_0_#050505]'
              }`}
            >
              Analytics
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`px-3 py-1.5 text-xs font-black border-3 border-[#050505] transition-all cursor-pointer uppercase whitespace-nowrap ${
                activeTab === 'settings'
                  ? 'bg-[#FF5A4F] text-white shadow-[3px_3px_0_#050505]'
                  : 'bg-white dark:bg-[#1F2436] text-[#050505] dark:text-[#F3F4F6] hover:bg-[#FAF8F2] shadow-[2px_2px_0_#050505]'
              }`}
            >
              Settings
            </button>
          </div>
        ) : null}

        {/* Right Desktop Action Menu */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          {/* Dark Mode Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2 bg-[#FFD43B] dark:bg-[#2878FF] border-3 border-[#050505] shadow-[3px_3px_0_#050505] text-[#050505] dark:text-white font-black hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_#050505] transition-all cursor-pointer"
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle Dark Mode"
          >
            {isDark ? (
              <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4.22 2.78a1 1 0 011.415 0l.707.707a1 1 0 01-1.414 1.414l-.708-.707a1 1 0 010-1.414zm3.78 6.22a1 1 0 010 1.414l-.707.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM10 15a5 5 0 100-10 5 5 0 000 10zm-7-5a1 1 0 011-1h1a1 1 0 110 2H4a1 1 0 01-1-1zm2.78 4.22a1 1 0 011.414 0l.707.707a1 1 0 01-1.414 1.414l-.707-.707a1 1 0 010-1.414zM10 18a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1z" />
              </svg>
            ) : (
              <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
              </svg>
            )}
          </button>

          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              {/* Reminders Bell Button */}
              <button
                onClick={onOpenRemindersModal}
                className="relative p-2 bg-[#FFD43B] border-3 border-[#050505] shadow-[3px_3px_0_#050505] text-[#050505] font-extrabold hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_#050505] transition-all cursor-pointer"
                title="View Reminders"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                  />
                </svg>

                {dueCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-5 h-5 border-2 border-[#050505] bg-[#FF5A4F] text-white font-black text-[10px] flex items-center justify-center animate-bounce shadow-[1px_1px_0_#050505]">
                    {dueCount}
                  </span>
                )}
              </button>

              {/* User Pill */}
              <div className="hidden sm:flex items-center gap-2 bg-white dark:bg-[#1F2436] px-3 py-1.5 border-3 border-[#050505] shadow-[3px_3px_0_#050505]">
                <div className="w-6 h-6 bg-[#2878FF] border border-[#050505] flex items-center justify-center text-xs font-black text-white uppercase">
                  {user?.name ? user.name.charAt(0) : 'U'}
                </div>
                <span className="font-extrabold text-[#050505] dark:text-[#F3F4F6] text-xs truncate max-w-[100px]">
                  {user?.name}
                </span>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab && setActiveTab('landing')}
                className={`px-3.5 py-1.5 text-xs font-black border-3 border-[#050505] transition-all cursor-pointer uppercase tracking-wider ${activeTab === 'landing'
                    ? 'bg-[#FFD43B] text-[#050505] shadow-[3px_3px_0_#050505]'
                    : 'bg-white dark:bg-[#1F2436] text-[#050505] dark:text-[#F3F4F6] hover:bg-[#FAF8F2] shadow-[2px_2px_0_#050505]'
                  }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab && setActiveTab('login')}
                className={`px-3.5 py-1.5 text-xs font-black border-3 border-[#050505] transition-all cursor-pointer uppercase tracking-wider ${activeTab === 'login'
                    ? 'bg-[#2878FF] text-white shadow-[3px_3px_0_#050505]'
                    : 'bg-white dark:bg-[#1F2436] text-[#050505] dark:text-[#F3F4F6] hover:bg-[#FAF8F2] shadow-[2px_2px_0_#050505]'
                  }`}
              >
                Sign In
              </button>
              <button
                onClick={() => setActiveTab && setActiveTab('register')}
                className={`px-3.5 py-1.5 text-xs font-black border-3 border-[#050505] transition-all cursor-pointer uppercase tracking-wider ${activeTab === 'register'
                    ? 'bg-[#00A86B] text-white shadow-[3px_3px_0_#050505]'
                    : 'bg-[#00A86B] text-white hover:bg-[#00935d] shadow-[3px_3px_0_#050505] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_#050505]'
                  }`}
              >
                Get Started
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
