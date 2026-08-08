import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const Register = ({ switchToLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState('');

  const { register, error, clearError } = useAuth();
  const { showToast } = useToast();

  const validateEmail = (val) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    clearError();

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setLocalError('Please fill in all required fields.');
      return;
    }

    if (!validateEmail(email.trim())) {
      setLocalError('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setLocalError('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setLocalError('Passwords do not match.');
      return;
    }

    try {
      setLoading(true);
      await register(name.trim(), email.trim(), password);
      showToast('Account created successfully! Welcome to IdeaVault.', 'success');
    } catch (err) {
      const msg = err.message || 'Registration failed. Please try again.';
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
        <div className="bg-[#2878FF] border-b-3 border-[#050505] -mx-8 -mt-8 p-5 mb-6 text-center text-white">
          <h2 className="text-2xl font-black uppercase tracking-tight">Create Account</h2>
          <p className="text-xs font-extrabold text-white/90 mt-1 uppercase">Start cataloging your ideas securely</p>
        </div>

        {(localError || error) && (
          <div className="mb-6 p-3.5 bg-[#FF5A4F] text-white border-3 border-[#050505] shadow-[3px_3px_0_#050505] text-xs font-extrabold flex items-start gap-2.5">
            <svg className="w-4 h-4 text-white shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{localError || error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-wider mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              required
              className="brutalist-input w-full px-4 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-wider mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              required
              className="brutalist-input w-full px-4 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-wider mb-1.5">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min. 6 characters"
              required
              className="brutalist-input w-full px-4 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-wider mb-1.5">
              Confirm Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter password"
              required
              className="brutalist-input w-full px-4 py-2.5 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 brutalist-btn brutalist-btn-green text-white font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed mt-3"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Creating Account...</span>
              </>
            ) : (
              <span>Create Account</span>
            )}
          </button>
        </form>

        <div className="mt-6 text-center pt-5 border-t-3 border-[#050505]">
          <p className="text-xs font-bold text-[#050505]/80 dark:text-[#F3F4F6]/80">
            Already have an account?{' '}
            <button
              type="button"
              onClick={switchToLogin}
              className="text-[#2878FF] font-black cursor-pointer underline hover:no-underline ml-1 uppercase"
            >
              Sign In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
