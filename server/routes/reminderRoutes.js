import express from 'express';
import {
  createReminder,
  getReminders,
  snoozeReminder,
  completeReminder,
  deleteReminder,
} from '../controllers/reminderController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Protect all reminder routes
router.use(protect);

router.route('/')
  .post(createReminder)
  .get(getReminders);

router.put('/:id/snooze', snoozeReminder);
router.put('/:id/complete', completeReminder);
router.delete('/:id', deleteReminder);

export default router;
