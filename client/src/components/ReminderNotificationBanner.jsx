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
    <div className="fixed top-20 right-6 z-50 max-w-md w-full animate-bounce">
      <div className="brutalist-card-lg p-5 bg-[#FFD43B] text-[#050505] relative overflow-hidden">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-white border-2 border-[#050505] shadow-[2px_2px_0_#050505] flex items-center justify-center shrink-0 mt-0.5">
              <svg className="w-5 h-5 stroke-[#050505]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
            </div>
            <div>
              <span className="brutalist-badge brutalist-badge-red">
                Reminder Alert
              </span>
              <h4 className="text-sm font-black text-[#050505] mt-1.5 uppercase">
                {activeReminder.idea?.title || 'Idea Reminder'}
              </h4>
              {activeReminder.note && (
                <p className="text-xs font-extrabold text-[#050505]/80 mt-1 line-clamp-2 italic">
                  "{activeReminder.note}"
                </p>
              )}
            </div>
          </div>

          <button
            onClick={() => dismissActive(activeReminder._id)}
            className="w-6 h-6 bg-white border-2 border-[#050505] text-[#050505] font-black text-xs flex items-center justify-center hover:bg-[#FF5A4F] hover:text-white transition-colors cursor-pointer"
            title="Dismiss notification"
          >
            &times;
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-2 pt-3 mt-3 border-t-3 border-[#050505]">
          <button
            onClick={() => handleSnooze(activeReminder._id, 60)}
            className="brutalist-btn brutalist-btn-white px-3 py-1 text-xs font-black uppercase"
          >
            Snooze 1h
          </button>
          <button
            onClick={() => handleSnooze(activeReminder._id, 1440)}
            className="brutalist-btn brutalist-btn-white px-3 py-1 text-xs font-black uppercase"
          >
            Snooze 1d
          </button>
          <button
            onClick={() => handleComplete(activeReminder._id)}
            className="brutalist-btn brutalist-btn-green px-3.5 py-1 text-xs font-black uppercase"
          >
            Mark Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReminderNotificationBanner;
