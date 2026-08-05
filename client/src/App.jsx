import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import IdeasDashboard from './pages/IdeasDashboard';
import ReminderNotificationBanner from './components/ReminderNotificationBanner';
import RemindersListModal from './components/RemindersListModal';

const MainContent = () => {
  const { user, isAuthenticated, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('login');
  const [dueCount, setDueCount] = useState(0);
  const [isRemindersModalOpen, setIsRemindersModalOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-3">
        <div className="w-10 h-10 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
        <p className="text-xs text-slate-400 font-medium">Verifying Session...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col relative z-10">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        dueCount={dueCount}
        onOpenRemindersModal={() => setIsRemindersModalOpen(true)}
      />

      {isAuthenticated && (
        <>
          <ReminderNotificationBanner onRefreshCount={(count) => setDueCount(count)} />
          <RemindersListModal
            isOpen={isRemindersModalOpen}
            onClose={() => setIsRemindersModalOpen(false)}
            onRefreshCount={(count) => setDueCount(count)}
          />
        </>
      )}

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col">
        {isAuthenticated ? (
          <IdeasDashboard />
        ) : (
          <div className="w-full">
            {activeTab === 'login' ? (
              <Login switchToRegister={() => setActiveTab('register')} />
            ) : (
              <Register switchToLogin={() => setActiveTab('login')} />
            )}
          </div>
        )}
      </main>
    </div>
  );
};

const App = () => {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <ToastProvider>
          <div className="relative min-h-screen bg-[#0b0f19]">
            {/* Glow Background Orbs */}
            <div className="glow-background">
              <div className="glow-orb-1"></div>
              <div className="glow-orb-2"></div>
            </div>

            <MainContent />
          </div>
        </ToastProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
};

export default App;