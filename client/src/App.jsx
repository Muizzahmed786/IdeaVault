import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import IdeasDashboard from './pages/IdeasDashboard';
import ReminderNotificationBanner from './components/ReminderNotificationBanner';
import RemindersListModal from './components/RemindersListModal';

const MainContent = () => {
  const { user, isAuthenticated, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('landing');
  const [dueCount, setDueCount] = useState(0);
  const [isRemindersModalOpen, setIsRemindersModalOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4">
        <div className="brutalist-card p-6 flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-[#050505] border-t-[#00A86B] rounded-full animate-spin"></div>
          <p className="text-xs font-black text-[#050505] uppercase tracking-wider">Verifying Session...</p>
        </div>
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
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col">
          {isAuthenticated ? (
            <IdeasDashboard />
          ) : (
            <div className="w-full">
              {activeTab === 'landing' && (
                <LandingPage
                  switchToRegister={() => setActiveTab('register')}
                  switchToLogin={() => setActiveTab('login')}
                />
              )}
              {activeTab === 'login' && (
                <Login switchToRegister={() => setActiveTab('register')} />
              )}
              {activeTab === 'register' && (
                <Register switchToLogin={() => setActiveTab('login')} />
              )}
            </div>
          )}
        </main>
      </main>
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <div className="relative min-h-screen brutalist-grid-bg text-[#050505] selection:bg-[#FFD43B] selection:text-[#050505]">
        <MainContent />
      </div>
    </AuthProvider>
  );
};

export default App;