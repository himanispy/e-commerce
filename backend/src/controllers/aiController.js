import { getRecommendations, answerShoppingQuery } from '../utils/aiHelper.js';
import User from '../models/User.js';

export const getAIRecommendations = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const recommendations = await getRecommendations(user.viewedProducts);
    return res.json({ success: true, data: recommendations });
  } catch (error) {
    next(error);
  }
};

export const chatAssistant = async (req, res, next) => {
  const { query, chatHistory } = req.body;
  try {
    if (!query) {
      return res.status(400).json({ success: false, message: 'Query string is required' });
    }
    const reply = await answerShoppingQuery(query, chatHistory);
    return res.json({ success: true, data: reply });
  } catch (error) {
    next(error);
  }
};

export const registerProductView = async (req, res, next) => {
  const { productId } = req.params;
  try {
    if (req.user) {
      const user = await User.findById(req.user._id);
      if (user) {
        // Keep only unique views, limit to most recent 10 items
        user.viewedProducts = [
          productId,
          ...user.viewedProducts.filter(id => id.toString() !== productId)
        ].slice(0, 10);
        await user.save();
      }
    }
    return res.json({ success: true, message: 'View registered' });
  } catch (error) {
    next(error);
  }
};
