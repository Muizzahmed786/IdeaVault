import React, { useState, useEffect } from 'react';
import { getRemindersApi, completeReminderApi, snoozeReminderApi } from '../services/reminderService';

const ReminderNotificationBanner = ({ onRefreshCount }) => {
  const [dueReminders, setDueReminders] = useState([]);
  const [activeReminder, setActiveReminder] = useState(null);

  const fetchDue = async () => {
    try {
      const data = await getRemindersApi({ dueOnly: 'true' });
      const dueList = data.reminders || [];
      setDueReminders(dueList);
      if (onRefreshCount) {
        onRefreshCount(dueList.length);
      }
      if (dueList.length > 0 && !activeReminder) {
        setActiveReminder(dueList[0]);
      }
    } catch (err) {
      // Silent error during background poll
    }
  };

  useEffect(() => {
    fetchDue();
    const interval = setInterval(fetchDue, 15000);
    return () => clearInterval(interval);
  }, []);

  const handleComplete = async (id) => {
    try {
      await completeReminderApi(id);
      dismissActive(id);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSnooze = async (id, minutes) => {
    try {
      await snoozeReminderApi(id, { minutes });
      dismissActive(id);
    } catch (err) {
      console.error(err);
    }
  };

  const dismissActive = (id) => {
    const remaining = dueReminders.filter((r) => r._id !== id);
    setDueReminders(remaining);
    if (onRefreshCount) {
      onRefreshCount(remaining.length);
    }
    setActiveReminder(remaining.length > 0 ? remaining[0] : null);
  };

  if (!activeReminder) return null;

  return (
    <div className="fixed top-20 right-6 z-50 max-w-md w-full animate-bounceIn">
      <div className="glass-panel p-5 rounded-2xl border border-indigo-500/40 shadow-2xl relative overflow-hidden">
        {/* Glow accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-purple-500 to-indigo-500"></div>

        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 mt-0.5 animate-pulse">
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
              <span className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                Reminder Alert
              </span>
              <h4 className="text-sm font-bold text-slate-100 mt-1">
                {activeReminder.idea?.title || 'Idea Reminder'}
              </h4>
              {activeReminder.note && (
                <p className="text-xs text-slate-300 mt-1 line-clamp-2 italic">
                  "{activeReminder.note}"
                </p>
              )}
            </div>
          </div>

          <button
            onClick={() => dismissActive(activeReminder._id)}
            className="text-slate-500 hover:text-slate-300 text-xs p-1"
            title="Dismiss notification"
          >
            &times;
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-2 pt-4 mt-3 border-t border-slate-800/80">
          <button
            onClick={() => handleSnooze(activeReminder._id, 60)}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors"
          >
            Snooze 1h
          </button>
          <button
            onClick={() => handleSnooze(activeReminder._id, 1440)}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors"
          >
            Snooze 1 Day
          </button>
          <button
            onClick={() => handleComplete(activeReminder._id)}
            className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md transition-colors"
          >
            Mark Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReminderNotificationBanner;
