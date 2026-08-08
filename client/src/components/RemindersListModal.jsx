import React, { useState, useEffect } from 'react';
import {
  getRemindersApi,
  snoozeReminderApi,
  completeReminderApi,
  deleteReminderApi,
} from '../services/reminderService';

const RemindersListModal = ({ isOpen, onClose, onRefreshCount }) => {
  const [reminders, setReminders] = useState([]);
  const [filterStatus, setFilterStatus] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchReminders = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getRemindersApi({ status: filterStatus });
      setReminders(data.reminders || []);
      if (data.stats && onRefreshCount) {
        onRefreshCount(data.stats.triggered);
      }
    } catch (err) {
      setError(err.message || 'Failed to load reminders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchReminders();
    }
  }, [isOpen, filterStatus]);

  if (!isOpen) return null;

  const handleComplete = async (id) => {
    try {
      await completeReminderApi(id);
      fetchReminders();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSnooze = async (id, minutes = 60) => {
    try {
      await snoozeReminderApi(id, { minutes });
      fetchReminders();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteReminderApi(id);
      fetchReminders();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050505]/70">
      <div className="brutalist-card-lg brutalist-card-white w-full max-w-2xl relative overflow-hidden">
        {/* Modal Header */}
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
              <h2 className="text-lg font-black uppercase tracking-tight">All Scheduled Reminders</h2>
              <p className="text-xs font-extrabold text-[#050505]/80 uppercase">Manage and revisit your idea notifications</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 bg-white border-2 border-[#050505] shadow-[2px_2px_0_#050505] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none text-[#050505] font-black flex items-center justify-center transition-all cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Filter Bar */}
        <div className="px-6 py-3 bg-[#FAF8F2] dark:bg-[#1F2436] border-b-3 border-[#050505] flex items-center gap-2 overflow-x-auto text-xs">
          {['All', 'Pending', 'Triggered', 'Snoozed', 'Completed'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 font-black border-2 border-[#050505] transition-all cursor-pointer uppercase whitespace-nowrap ${
                filterStatus === st
                  ? 'bg-[#2878FF] text-white shadow-[2px_2px_0_#050505]'
                  : 'bg-white dark:bg-[#161925] text-[#050505] dark:text-[#F3F4F6] hover:bg-[#FFD43B] dark:hover:bg-[#FFD43B] dark:hover:text-[#050505]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {/* List Content */}
        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-3">
          {loading ? (
            <div className="py-12 flex flex-col items-center justify-center gap-3">
              <div className="w-8 h-8 border-4 border-[#050505] border-t-[#00A86B] rounded-full animate-spin"></div>
              <p className="text-xs font-black text-[#050505] dark:text-[#F3F4F6] uppercase">Loading reminders...</p>
            </div>
          ) : error ? (
            <p className="text-xs font-black text-[#FF5A4F] text-center py-6">{error}</p>
          ) : reminders.length === 0 ? (
            <div className="text-center py-12 space-y-2 brutalist-card brutalist-card-offwhite p-6">
              <p className="text-sm font-black uppercase">No reminders found</p>
              <p className="text-xs font-bold opacity-75">You have no reminders matching this filter.</p>
            </div>
          ) : (
            reminders.map((rem) => (
              <div
                key={rem._id}
                className="brutalist-card brutalist-card-offwhite p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="brutalist-badge brutalist-badge-yellow">
                      {rem.idea?.title || 'Idea'}
                    </span>
                    <span
                      className={`brutalist-badge ${
                        rem.status === 'Completed'
                          ? 'brutalist-badge-green'
                          : rem.status === 'Triggered'
                          ? 'brutalist-badge-red animate-pulse'
                          : rem.status === 'Snoozed'
                          ? 'brutalist-badge-blue'
                          : 'brutalist-badge-white'
                      }`}
                    >
                      {rem.status}
                    </span>
                  </div>

                  {rem.note && <p className="text-xs font-bold text-[#050505] italic">"{rem.note}"</p>}

                  <p className="text-[11px] font-extrabold font-mono text-[#050505]/70">
                    Scheduled for: {new Date(rem.remindAt).toLocaleString()}
                    {rem.snoozedUntil && ` (Snoozed until ${new Date(rem.snoozedUntil).toLocaleTimeString()})`}
                  </p>
                </div>

                <div className="flex items-center justify-end gap-2 shrink-0 border-t-2 sm:border-t-0 pt-2 sm:pt-0 border-[#050505]">
                  {rem.status !== 'Completed' && (
                    <>
                      <button
                        onClick={() => handleSnooze(rem._id, 60)}
                        className="brutalist-btn brutalist-btn-yellow px-2.5 py-1 text-xs font-black uppercase"
                        title="Snooze 1 Hour"
                      >
                        Snooze 1h
                      </button>
                      <button
                        onClick={() => handleComplete(rem._id)}
                        className="brutalist-btn brutalist-btn-green px-2.5 py-1 text-xs font-black uppercase"
                      >
                        Complete
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => handleDelete(rem._id)}
                    className="p-1.5 bg-[#FF5A4F] border-2 border-[#050505] shadow-[2px_2px_0_#050505] text-white hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none cursor-pointer"
                    title="Delete Reminder"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default RemindersListModal;
