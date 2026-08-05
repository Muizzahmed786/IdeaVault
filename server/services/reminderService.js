import Reminder from '../models/reminderModel.js';

let intervalId = null;

export const processDueReminders = async () => {
  try {
    const now = new Date();

    // Find all reminders that are Pending or Snoozed where remindAt/snoozedUntil is <= now
    const dueReminders = await Reminder.find({
      $or: [
        { status: 'Pending', remindAt: { $lte: now } },
        { status: 'Snoozed', snoozedUntil: { $lte: now } },
      ],
    });

    if (dueReminders.length > 0) {
      console.log(`[Reminder Service] Processing ${dueReminders.length} due reminders...`);
      for (const reminder of dueReminders) {
        reminder.status = 'Triggered';
        await reminder.save();
      }
    }
  } catch (error) {
    console.error('[Reminder Service] Error processing reminders:', error.message);
  }
};

export const startReminderService = (checkIntervalMs = 30000) => {
  if (intervalId) return;

  console.log(`[Reminder Service] Background reminder worker started (checking every ${checkIntervalMs / 1000}s)`);
  
  // Run an initial check immediately
  processDueReminders();

  intervalId = setInterval(() => {
    processDueReminders();
  }, checkIntervalMs);
};

export const stopReminderService = () => {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
    console.log('[Reminder Service] Background reminder worker stopped');
  }
};
