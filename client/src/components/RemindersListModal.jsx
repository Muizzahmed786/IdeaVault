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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="glass-panel w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl border border-slate-700 relative">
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
              <h2 className="text-lg font-bold text-slate-100">All Scheduled Reminders</h2>
              <p className="text-xs text-slate-400">Manage and revisit your idea notifications</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Filter Bar */}
        <div className="px-6 py-3 bg-slate-900/60 border-b border-slate-800 flex items-center gap-2 overflow-x-auto text-xs">
          {['All', 'Pending', 'Triggered', 'Snoozed', 'Completed'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors whitespace-nowrap ${
                filterStatus === st
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {/* List Content */}
        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-3">
          {loading ? (
            <div className="py-12 flex flex-col items-center justify-center gap-2">
              <div className="w-8 h-8 border-3 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
              <p className="text-xs text-slate-400">Loading reminders...</p>
            </div>
          ) : error ? (
            <p className="text-xs text-rose-400 text-center py-6">{error}</p>
          ) : reminders.length === 0 ? (
            <div className="text-center py-12 text-slate-400 space-y-2">
              <p className="text-sm font-semibold text-slate-300">No reminders found</p>
              <p className="text-xs text-slate-500">You have no reminders matching this filter.</p>
            </div>
          ) : (
            reminders.map((rem) => (
              <div
                key={rem._id}
                className="bg-slate-900/80 p-4 rounded-xl border border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-950/60 text-indigo-300 border border-indigo-500/20">
                      {rem.idea?.title || 'Idea'}
                    </span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                        rem.status === 'Completed'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : rem.status === 'Triggered'
                          ? 'bg-amber-500/10 text-amber-400 border-amber-500/20 animate-pulse'
                          : rem.status === 'Snoozed'
                          ? 'bg-purple-500/10 text-purple-400 border-purple-500/20'
                          : 'bg-slate-800 text-slate-400 border-slate-700'
                      }`}
                    >
                      {rem.status}
                    </span>
                  </div>

                  {rem.note && <p className="text-xs text-slate-300 italic">"{rem.note}"</p>}

                  <p className="text-[11px] text-slate-500">
                    Scheduled for: {new Date(rem.remindAt).toLocaleString()}
                    {rem.snoozedUntil && ` (Snoozed until ${new Date(rem.snoozedUntil).toLocaleTimeString()})`}
                  </p>
                </div>

                <div className="flex items-center justify-end gap-2 shrink-0 border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-800">
                  {rem.status !== 'Completed' && (
                    <>
                      <button
                        onClick={() => handleSnooze(rem._id, 60)}
                        className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium"
                        title="Snooze 1 Hour"
                      >
                        Snooze 1h
                      </button>
                      <button
                        onClick={() => handleComplete(rem._id)}
                        className="px-2.5 py-1 rounded-lg bg-emerald-600/80 hover:bg-emerald-600 text-white text-xs font-semibold"
                      >
                        Complete
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => handleDelete(rem._id)}
                    className="p-1 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-800"
                    title="Delete Reminder"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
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
