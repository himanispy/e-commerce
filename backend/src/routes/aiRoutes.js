import express from 'express';
import {
  getAIRecommendations,
  chatAssistant,
  registerProductView
} from '../controllers/aiController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/chat', chatAssistant);
router.get('/recommendations', protect, getAIRecommendations);
router.post('/view/:productId', protect, registerProductView);

export default router;
