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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050505]/70">
      <div className="brutalist-card-lg brutalist-card-white w-full max-w-lg relative overflow-hidden">
        {/* Header Strip */}
        <div className="bg-[#FFD43B] border-b-3 border-[#050505] p-5 flex items-center justify-between text-[#050505]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white border-2 border-[#050505] shadow-[2px_2px_0_#050505] flex items-center justify-center text-[#050505]">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-black uppercase tracking-tight">Schedule Reminder</h2>
              <p className="text-xs font-extrabold text-[#050505]/80 truncate max-w-[280px]">
                Idea: <span className="underline font-black">{idea.title}</span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 bg-white border-2 border-[#050505] shadow-[2px_2px_0_#050505] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none text-[#050505] font-black flex items-center justify-center transition-all cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3.5 bg-[#FF5A4F] text-white border-3 border-[#050505] shadow-[3px_3px_0_#050505] text-xs font-extrabold flex items-center gap-2">
              <svg className="w-4 h-4 shrink-0 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          {/* Quick Presets */}
          <div>
            <label className="block text-xs font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-wider mb-2">
              Quick Presets
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handlePresetSelect(1)}
                className="brutalist-btn brutalist-btn-white py-2 text-xs font-black uppercase"
              >
                Tomorrow
              </button>
              <button
                type="button"
                onClick={() => handlePresetSelect(3)}
                className="brutalist-btn brutalist-btn-white py-2 text-xs font-black uppercase"
              >
                In 3 Days
              </button>
              <button
                type="button"
                onClick={() => handlePresetSelect(7)}
                className="brutalist-btn brutalist-btn-white py-2 text-xs font-black uppercase"
              >
                In 1 Week
              </button>
            </div>
          </div>

          {/* Custom Date Time */}
          <div>
            <label className="block text-xs font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-wider mb-1">
              Date & Time <span className="text-[#FF5A4F]">*</span>
            </label>
            <input
              type="datetime-local"
              value={remindAt}
              onChange={(e) => setRemindAt(e.target.value)}
              className="brutalist-input w-full px-3.5 py-2.5 text-sm font-black"
              required
            />
          </div>

          {/* Optional Note */}
          <div>
            <label className="block text-xs font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-wider mb-1">
              Reminder Note <span className="text-[#050505]/60 dark:text-[#F3F4F6]/60 font-semibold">(Optional)</span>
            </label>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Check competitor features or start drafting design mocks..."
              className="brutalist-input w-full px-3.5 py-2.5 text-sm resize-none"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t-3 border-[#050505]">
            <button
              type="button"
              onClick={onClose}
              className="brutalist-btn brutalist-btn-white px-4 py-2 text-xs uppercase font-black"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="brutalist-btn brutalist-btn-green px-5 py-2 text-xs uppercase font-black flex items-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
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
