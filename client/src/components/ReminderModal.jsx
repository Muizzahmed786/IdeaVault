import React, { useState, useEffect } from 'react';
import { createReminderApi } from '../services/reminderService';

const ReminderModal = ({ isOpen, onClose, idea, onSuccess }) => {
  const [remindAt, setRemindAt] = useState('');
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setRemindAt('');
      setNote('');
      setError('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen && !loading) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, loading, onClose]);

  if (!isOpen || !idea) return null;

  const handlePresetSelect = (presetDays, defaultHour = 9) => {
    const target = new Date();
    target.setDate(target.getDate() + presetDays);
    target.setHours(defaultHour, 0, 0, 0);
    // Format to datetime-local input string YYYY-MM-DDTHH:mm
    const localIso = new Date(target.getTime() - target.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 16);
    setRemindAt(localIso);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!remindAt) {
      setError('Please select a reminder date and time.');
      return;
    }

    const selectedTime = new Date(remindAt).getTime();
    if (isNaN(selectedTime)) {
      setError('Please enter a valid date and time.');
      return;
    }

    if (selectedTime <= Date.now()) {
      setError('Reminder date & time must be in the future.');
      return;
    }

    try {
      setLoading(true);
      await createReminderApi({
        ideaId: idea._id,
        remindAt: new Date(remindAt).toISOString(),
        note: note.trim(),
      });

      onSuccess(`Reminder scheduled for "${idea.title}"!`);
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to schedule reminder');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="glass-panel w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl border border-slate-700 relative animate-slide-in">
        {/* Top Header Bar */}
        <div className="h-1.5 gradient-btn w-full"></div>

        {/* Modal Header */}
        <div className="p-6 pb-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100">Schedule Reminder</h2>
              <p className="text-xs text-slate-400 truncate max-w-[280px]">
                Idea: <span className="text-indigo-300 font-medium">{idea.title}</span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
              <svg className="w-4 h-4 shrink-0 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          {/* Quick Presets */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">
              Quick Presets
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handlePresetSelect(1)}
                className="px-3 py-2 rounded-xl bg-slate-900/80 hover:bg-indigo-950/60 border border-slate-800 hover:border-indigo-500/30 text-xs font-medium text-slate-300 hover:text-indigo-300 transition-all text-center"
              >
                Tomorrow
              </button>
              <button
                type="button"
                onClick={() => handlePresetSelect(3)}
                className="px-3 py-2 rounded-xl bg-slate-900/80 hover:bg-indigo-950/60 border border-slate-800 hover:border-indigo-500/30 text-xs font-medium text-slate-300 hover:text-indigo-300 transition-all text-center"
              >
                In 3 Days
              </button>
              <button
                type="button"
                onClick={() => handlePresetSelect(7)}
                className="px-3 py-2 rounded-xl bg-slate-900/80 hover:bg-indigo-950/60 border border-slate-800 hover:border-indigo-500/30 text-xs font-medium text-slate-300 hover:text-indigo-300 transition-all text-center"
              >
                In 1 Week
              </button>
            </div>
          </div>

          {/* Custom Date Time */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Date & Time <span className="text-rose-400">*</span>
            </label>
            <input
              type="datetime-local"
              value={remindAt}
              onChange={(e) => {
                setRemindAt(e.target.value);
                setError('');
              }}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-indigo-500 transition-all"
              required
            />
          </div>

          {/* Optional Note */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Reminder Note <span className="text-slate-500 font-normal">(Optional)</span>
            </label>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Check competitor features or start drafting design mocks..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-indigo-500 placeholder:text-slate-600 transition-all resize-none"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 text-xs font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="gradient-btn px-5 py-2 rounded-xl text-white text-xs font-semibold shadow-lg shadow-indigo-500/20 disabled:opacity-50 flex items-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                  <span>Saving...</span>
                </>
              ) : (
                <span>Set Reminder</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReminderModal;
