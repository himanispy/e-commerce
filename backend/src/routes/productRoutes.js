import express from 'express';
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getRelatedProducts,
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  createProductReview,
  getProductReviews
} from '../controllers/productController.js';
import { protect, admin, adminOrRetailer } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getProducts)
  .post(protect, adminOrRetailer, createProduct);

router.route('/categories')
  .get(getCategories)
  .post(protect, adminOrRetailer, createCategory);

router.route('/categories/:id')
  .put(protect, adminOrRetailer, updateCategory)
  .delete(protect, adminOrRetailer, deleteCategory);

router.route('/:id')
  .get(getProductById)
  .put(protect, adminOrRetailer, updateProduct)
  .delete(protect, adminOrRetailer, deleteProduct);

router.route('/:id/related')
  .get(getRelatedProducts);

router.route('/:id/reviews')
  .get(getProductReviews)
  .post(protect, createProductReview);

export default router;
