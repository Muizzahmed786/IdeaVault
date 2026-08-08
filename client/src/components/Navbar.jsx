import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import ConfirmationModal from './ConfirmationModal';
import { useToast } from '../context/ToastContext';

const Navbar = ({ activeTab, setActiveTab, dueCount = 0, onOpenRemindersModal }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const { showToast } = useToast();
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  const handleConfirmLogout = () => {
    logout();
    setIsLogoutModalOpen(false);
    showToast('Logged out successfully.', 'info');
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FAF8F2] border-b-4 border-[#050505] shadow-[0_4px_0_#050505] px-4 sm:px-6 py-3.5 transition-all">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <div
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => setActiveTab && setActiveTab(isAuthenticated ? 'dashboard' : 'landing')}
        >
          <div className="w-10 h-10 bg-[#FFD43B] border-3 border-[#050505] shadow-[3px_3px_0_#050505] flex items-center justify-center font-extrabold text-[#050505] group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:shadow-[1px_1px_0_#050505] transition-all">
            <svg className="w-6 h-6 stroke-[#050505]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight text-[#050505] uppercase">
              Idea<span className="bg-[#050505] text-[#FFD43B] px-1.5 py-0.5 ml-0.5 border border-[#050505]">Vault</span>
            </h1>
            <p className="text-[10px] text-[#050505] font-black tracking-widest uppercase">Capture & Elevate</p>
          </div>
        </div>

        {/* Right Action Menu */}
        <div className="flex items-center gap-3">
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

              <div className="hidden sm:flex items-center gap-2.5 bg-white px-3 py-1.5 border-3 border-[#050505] shadow-[3px_3px_0_#050505]">
                <div className="w-7 h-7 bg-[#2878FF] border-2 border-[#050505] flex items-center justify-center text-xs font-black text-white uppercase">
                  {user?.name ? user.name.charAt(0) : 'U'}
                </div>
                <div className="text-xs">
                  <p className="font-extrabold text-[#050505] leading-tight">{user?.name}</p>
                  <p className="text-[#050505]/70 text-[10px] font-semibold truncate max-w-[120px]">{user?.email}</p>
                </div>
              </div>

              <button
                onClick={logout}
                className="px-3.5 py-1.5 text-xs font-black text-white bg-[#FF5A4F] border-3 border-[#050505] shadow-[3px_3px_0_#050505] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_#050505] transition-all flex items-center gap-1.5 cursor-pointer uppercase tracking-wider"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab && setActiveTab('landing')}
                className={`px-3.5 py-1.5 text-xs font-black border-3 border-[#050505] transition-all cursor-pointer uppercase tracking-wider ${activeTab === 'landing'
                    ? 'bg-[#FFD43B] text-[#050505] shadow-[3px_3px_0_#050505]'
                    : 'bg-white text-[#050505] hover:bg-[#FAF8F2] shadow-[2px_2px_0_#050505]'
                  }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab && setActiveTab('login')}
                className={`px-3.5 py-1.5 text-xs font-black border-3 border-[#050505] transition-all cursor-pointer uppercase tracking-wider ${activeTab === 'login'
                    ? 'bg-[#2878FF] text-white shadow-[3px_3px_0_#050505]'
                    : 'bg-white text-[#050505] hover:bg-[#FAF8F2] shadow-[2px_2px_0_#050505]'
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
