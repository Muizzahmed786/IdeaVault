import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import IdeasDashboard from './pages/IdeasDashboard';

const MainContent = () => {
  const { user, isAuthenticated, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('login');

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
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-8 flex flex-col">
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
    <AuthProvider>
      <div className="relative min-h-screen bg-[#0b0f19]">
        {/* Glow Background Orbs */}
        <div className="glow-background">
          <div className="glow-orb-1"></div>
          <div className="glow-orb-2"></div>
        </div>

        <MainContent />
      </div>
    </AuthProvider>
  );
};

export default App;