import Reminder from '../models/reminderModel.js';
import Idea from '../models/ideaModel.js';

// @desc    Schedule a new reminder for an idea
// @route   POST /api/reminders
// @access  Private
export const createReminder = async (req, res) => {
  try {
    const { ideaId, remindAt, note } = req.body;

    if (!ideaId || !remindAt) {
      return res.status(400).json({ message: 'Idea ID and reminder date/time are required' });
    }

    // Verify idea exists & belongs to current user
    const idea = await Idea.findById(ideaId);
    if (!idea) {
      return res.status(404).json({ message: 'Associated idea not found' });
    }
    if (idea.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to set reminder for this idea' });
    }

    const scheduledDate = new Date(remindAt);
    if (isNaN(scheduledDate.getTime())) {
      return res.status(400).json({ message: 'Invalid reminder date format' });
    }

    const reminder = await Reminder.create({
      user: req.user._id,
      idea: ideaId,
      remindAt: scheduledDate,
      note: note ? note.trim() : '',
      status: 'Pending',
    });

    const populatedReminder = await Reminder.findById(reminder._id).populate('idea', 'title category priority status');

    return res.status(201).json({
      message: 'Reminder scheduled successfully',
      reminder: populatedReminder,
    });
  } catch (error) {
    console.error('Create Reminder Error:', error);
    return res.status(500).json({ message: 'Server error scheduling reminder', error: error.message });
  }
};

// @desc    Get user's reminders
// @route   GET /api/reminders
// @access  Private
export const getReminders = async (req, res) => {
  try {
    const { status, ideaId, dueOnly } = req.query;

    const query = { user: req.user._id };

    if (status && status !== 'All') {
      query.status = status;
    }

    if (ideaId) {
      query.idea = ideaId;
    }

    if (dueOnly === 'true') {
      // Due or triggered reminders
      const now = new Date();
      query.$or = [
        { status: 'Triggered' },
        { status: 'Pending', remindAt: { $lte: now } },
        { status: 'Snoozed', snoozedUntil: { $lte: now } },
      ];
    }

    const reminders = await Reminder.find(query)
      .sort({ remindAt: 1 })
      .populate('idea', 'title category priority status description tags');

    // Stats breakdown
    const allReminders = await Reminder.find({ user: req.user._id });
    const now = new Date();
    const stats = {
      total: allReminders.length,
      pending: allReminders.filter((r) => r.status === 'Pending').length,
      triggered: allReminders.filter((r) => r.status === 'Triggered' || (r.status === 'Pending' && r.remindAt <= now)).length,
      snoozed: allReminders.filter((r) => r.status === 'Snoozed').length,
      completed: allReminders.filter((r) => r.status === 'Completed').length,
    };

    return res.status(200).json({
      count: reminders.length,
      stats,
      reminders,
    });
  } catch (error) {
    console.error('Get Reminders Error:', error);
    return res.status(500).json({ message: 'Server error fetching reminders', error: error.message });
  }
};

// @desc    Snooze a reminder
// @route   PUT /api/reminders/:id/snooze
// @access  Private
export const snoozeReminder = async (req, res) => {
  try {
    const reminder = await Reminder.findById(req.params.id);

    if (!reminder) {
      return res.status(404).json({ message: 'Reminder not found' });
    }

    if (reminder.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to modify this reminder' });
    }

    const { minutes, snoozedUntil } = req.body;

    let nextRemindDate;
    if (snoozedUntil) {
      nextRemindDate = new Date(snoozedUntil);
    } else {
      const mins = Number(minutes) || 60; // default 1 hour
      nextRemindDate = new Date(Date.now() + mins * 60 * 1000);
    }

    reminder.status = 'Snoozed';
    reminder.snoozedUntil = nextRemindDate;

    await reminder.save();

    const updated = await Reminder.findById(reminder._id).populate('idea', 'title category priority status');

    return res.status(200).json({
      message: `Reminder snoozed until ${nextRemindDate.toLocaleTimeString()}`,
      reminder: updated,
    });
  } catch (error) {
    console.error('Snooze Reminder Error:', error);
    return res.status(500).json({ message: 'Server error snoozing reminder', error: error.message });
  }
};

// @desc    Mark reminder as completed
// @route   PUT /api/reminders/:id/complete
// @access  Private
export const completeReminder = async (req, res) => {
  try {
    const reminder = await Reminder.findById(req.params.id);

    if (!reminder) {
      return res.status(404).json({ message: 'Reminder not found' });
    }

    if (reminder.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to modify this reminder' });
    }

    reminder.status = 'Completed';
    await reminder.save();

    const updated = await Reminder.findById(reminder._id).populate('idea', 'title category priority status');

    return res.status(200).json({
      message: 'Reminder marked as completed',
      reminder: updated,
    });
  } catch (error) {
    console.error('Complete Reminder Error:', error);
    return res.status(500).json({ message: 'Server error completing reminder', error: error.message });
  }
};

// @desc    Delete a reminder
// @route   DELETE /api/reminders/:id
// @access  Private
export const deleteReminder = async (req, res) => {
  try {
    const reminder = await Reminder.findById(req.params.id);

    if (!reminder) {
      return res.status(404).json({ message: 'Reminder not found' });
    }

    if (reminder.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this reminder' });
    }

    await reminder.deleteOne();

    return res.status(200).json({
      message: 'Reminder deleted successfully',
      id: req.params.id,
    });
  } catch (error) {
    console.error('Delete Reminder Error:', error);
    return res.status(500).json({ message: 'Server error deleting reminder', error: error.message });
  }
};
