import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import ConfirmationModal from '../../components/ConfirmationModal';
import { useToast } from '../../context/ToastContext';

const SettingsModule = ({ stats = {} }) => {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { showToast } = useToast();

  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  const handleConfirmLogout = () => {
    logout();
    setIsLogoutModalOpen(false);
    showToast('Logged out successfully.', 'info');
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 animate-fade-in py-2">
      {/* Header */}
      <div className="brutalist-card-lg brutalist-card-white p-6">
        <span className="brutalist-badge brutalist-badge-yellow mb-2 inline-block">Account & Preferences</span>
        <h2 className="text-2xl sm:text-3xl font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-tight">
          Application Settings
        </h2>
        <p className="text-xs sm:text-sm font-bold text-[#050505]/70 dark:text-[#F3F4F6]/70 mt-1">
          Manage your account profile, visual theme, and system preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Profile Card */}
        <div className="brutalist-card brutalist-card-white p-6 space-y-4">
          <h3 className="text-lg font-black uppercase border-b-3 border-[#050505] pb-2 text-[#050505] dark:text-[#F3F4F6]">
            User Profile
          </h3>

          <div className="flex items-center gap-4 pt-2">
            <div className="w-14 h-14 bg-[#2878FF] border-3 border-[#050505] shadow-[3px_3px_0_#050505] text-white text-2xl font-black flex items-center justify-center uppercase shrink-0">
              {user?.name ? user.name.charAt(0) : 'U'}
            </div>
            <div className="space-y-0.5 min-w-0">
              <h4 className="text-base font-black text-[#050505] dark:text-[#F3F4F6] truncate">
                {user?.name || 'Idea Creator'}
              </h4>
              <p className="text-xs font-semibold text-[#050505]/70 dark:text-[#F3F4F6]/70 truncate">
                {user?.email || 'user@example.com'}
              </p>
              <span className="brutalist-badge brutalist-badge-green inline-block text-[10px] mt-1">
                Verified Creator Account
              </span>
            </div>
          </div>

          <div className="pt-4 border-t-2 border-[#050505] space-y-2 text-xs font-semibold">
            <div className="flex items-center justify-between">
              <span className="opacity-70 uppercase">Ideas Stored:</span>
              <span className="font-mono font-black">{stats.total || 0}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="opacity-70 uppercase">Completed Concepts:</span>
              <span className="font-mono font-black">{stats.completed || 0}</span>
            </div>
          </div>
        </div>

        {/* Appearance & Theme Card */}
        <div className="brutalist-card brutalist-card-white p-6 space-y-4">
          <h3 className="text-lg font-black uppercase border-b-3 border-[#050505] pb-2 text-[#050505] dark:text-[#F3F4F6]">
            Appearance & Theme
          </h3>

          <p className="text-xs font-semibold text-[#050505]/80 dark:text-[#F3F4F6]/80 leading-relaxed">
            Switch between high-contrast Neo-Brutalist Light Mode (`#F7F4EA`) and Matte Dark Mode (`#0D0F17`).
          </p>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              onClick={() => {
                if (isDark) toggleTheme();
              }}
              className={`p-4 brutalist-card text-left transition-all uppercase flex flex-col justify-between h-28 ${
                !isDark
                  ? 'bg-[#FFD43B] text-[#050505] border-3 border-[#050505] shadow-[4px_4px_0_#050505]'
                  : 'bg-white text-[#050505] hover:bg-[#FAF8F2]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-lg">☀️</span>
                {!isDark && <span className="brutalist-badge brutalist-badge-green text-[9px]">Active</span>}
              </div>
              <div>
                <p className="font-black text-xs">Light Mode</p>
                <p className="text-[10px] font-bold opacity-80">Warm Canvas Grid</p>
              </div>
            </button>

            <button
              onClick={() => {
                if (!isDark) toggleTheme();
              }}
              className={`p-4 brutalist-card text-left transition-all uppercase flex flex-col justify-between h-28 ${
                isDark
                  ? 'bg-[#2878FF] text-white border-3 border-[#050505] shadow-[4px_4px_0_#050505]'
                  : 'bg-[#1F2436] text-[#F3F4F6] hover:bg-[#282F45]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-lg">🌙</span>
                {isDark && <span className="brutalist-badge brutalist-badge-yellow text-[9px]">Active</span>}
              </div>
              <div>
                <p className="font-black text-xs">Dark Mode</p>
                <p className="text-[10px] font-bold opacity-80">Matte Dark Canvas</p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Account Security & Actions */}
      <div className="brutalist-card brutalist-card-white p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-black text-[#050505] dark:text-[#F3F4F6] uppercase">Account Security</h3>
          <p className="text-xs font-bold opacity-75">Sign out of your active session on this device.</p>
        </div>

        <button
          onClick={() => setIsLogoutModalOpen(true)}
          className="brutalist-btn brutalist-btn-red px-5 py-2.5 text-white font-black text-xs uppercase tracking-wider flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          <span>Sign Out</span>
        </button>
      </div>

      {/* Confirmation Modal */}
      <ConfirmationModal
        isOpen={isLogoutModalOpen}
        title="Sign Out of IdeaVault?"
        message="Are you sure you want to log out of your session?"
        confirmText="Sign Out"
        cancelText="Stay Logged In"
        variant="danger"
        onConfirm={handleConfirmLogout}
        onCancel={() => setIsLogoutModalOpen(false)}
      />
    </div>
  );
};

export default SettingsModule;
