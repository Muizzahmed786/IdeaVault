import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const Login = ({ switchToRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState('');

  const { login, error, clearError } = useAuth();
  const { showToast } = useToast();

  const validateEmail = (val) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    clearError();

    if (!email.trim() || !password) {
      setLocalError('Please fill in all required fields.');
      return;
    }

    if (!validateEmail(email.trim())) {
      setLocalError('Please enter a valid email address.');
      return;
    }

    try {
      setLoading(true);
      await login(email.trim(), password);
      showToast('Welcome back! Successfully logged in.', 'success');
    } catch (err) {
      const msg = err.message || 'Failed to sign in. Please check your credentials.';
      setLocalError(msg);
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto py-4">
      <div className="brutalist-card-lg brutalist-card-white p-8 relative overflow-hidden">
        {/* Header Strip */}
        <div className="bg-[#FFD43B] border-b-3 border-[#050505] -mx-8 -mt-8 p-5 mb-6 text-center">
          <h2 className="text-2xl font-black text-[#050505] uppercase tracking-tight">Welcome Back</h2>
          <p className="text-xs font-extrabold text-[#050505]/80 mt-1 uppercase">Access your saved ideas and vault</p>
        </div>

        {(localError || error) && (
          <div className="mb-6 p-3.5 bg-[#FF5A4F] text-white border-3 border-[#050505] shadow-[3px_3px_0_#050505] text-xs font-extrabold flex items-start gap-2.5">
            <svg className="w-4 h-4 text-white shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{localError || error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-wider mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              required
              className="brutalist-input w-full px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-wider mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="brutalist-input w-full px-4 py-3 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 brutalist-btn brutalist-btn-green text-white font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed mt-2"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Signing In...</span>
              </>
            ) : (
              <span>Sign In</span>
            )}
          </button>
        </form>

        <div className="mt-8 text-center pt-5 border-t-3 border-[#050505]">
          <p className="text-xs font-bold text-[#050505]/80 dark:text-[#F3F4F6]/80">
            Don't have an account?{' '}
            <button
              type="button"
              onClick={switchToRegister}
              className="text-[#2878FF] font-black cursor-pointer underline hover:no-underline ml-1 uppercase"
            >
              Create Account
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
