import mongoose from 'mongoose';

const reminderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User reference is required'],
      index: true,
    },
    idea: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Idea',
      required: [true, 'Idea reference is required'],
      index: true,
    },
    remindAt: {
      type: Date,
      required: [true, 'Reminder date and time is required'],
    },
    note: {
      type: String,
      trim: true,
      default: '',
    },
    status: {
      type: String,
      enum: ['Pending', 'Triggered', 'Completed', 'Snoozed'],
      default: 'Pending',
      index: true,
    },
    snoozedUntil: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

const Reminder = mongoose.model('Reminder', reminderSchema);

export default Reminder;
