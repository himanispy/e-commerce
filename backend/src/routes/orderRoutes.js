import express from 'express';
import {
  createOrder,
  verifyPayment,
  getMyOrders,
  getOrderById,
  updateOrderStatus,
  getAdminOrders,
  getAnalytics
} from '../controllers/orderController.js';
import { protect, admin, adminOrRetailer } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .post(protect, createOrder);

router.route('/verify-payment')
  .post(protect, verifyPayment);

router.route('/my-orders')
  .get(protect, getMyOrders);

router.route('/admin-orders')
  .get(protect, adminOrRetailer, getAdminOrders);

router.route('/analytics')
  .get(protect, adminOrRetailer, getAnalytics);

router.route('/:id')
  .get(protect, getOrderById);

router.route('/:id/status')
  .put(protect, adminOrRetailer, updateOrderStatus);

export default router;
