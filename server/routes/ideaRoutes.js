import express from 'express';
import {
  createIdea,
  getIdeas,
  getIdeaById,
  updateIdea,
  deleteIdea,
} from '../controllers/ideaController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Apply protect middleware to all idea routes
router.use(protect);

router.route('/')
  .post(createIdea)
  .get(getIdeas);

router.route('/:id')
  .get(getIdeaById)
  .put(updateIdea)
  .delete(deleteIdea);

export default router;
