import crypto from 'crypto';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import User from '../models/User.js';

// Setup Razorpay client stub or official integration
const verifyRazorpaySignature = (orderId, paymentId, signature) => {
  const secret = process.env.RAZORPAY_KEY_SECRET || 'your_razorpay_key_secret';
  const hmac = crypto.createHmac('sha256', secret);
  hmac.update(orderId + '|' + paymentId);
  const generatedSignature = hmac.digest('hex');
  return generatedSignature === signature;
};

export const createOrder = async (req, res, next) => {
  const {
    orderItems,
    shippingAddress,
    paymentMethod,
    pricing,
    couponCode
  } = req.body;

  try {
    if (!orderItems || orderItems.length === 0) {
      return res.status(400).json({ success: false, message: 'No items in order' });
    }

    // Process Stock Deductions
    for (const item of orderItems) {
      const product = await Product.findById(item.product);
      if (!product) {
        return res.status(404).json({ success: false, message: `Product ${item.product} not found` });
      }
      
      // Attempt to deduct variant stock
      const variant = product.variants.find(
        v => v.size === item.variant?.size && v.color === item.variant?.color
      );
      if (variant) {
        if (variant.stock < item.quantity) {
          return res.status(400).json({ success: false, message: `Insufficient stock for ${product.title}` });
        }
        variant.stock -= item.quantity;
      }
      await product.save();
    }

    const order = new Order({
      user: req.user._id,
      orderItems,
      shippingAddress,
      paymentMethod,
      pricing,
      couponCode,
      statusTimeline: [{ status: 'Confirmed', comment: 'Order successfully created' }]
    });

    if (paymentMethod === 'Razorpay') {
      // Stub integration for Razorpay Payment initialization
      // In production, instantiate Razorpay client and generate order ID:
      // const razorpayOrder = await razorpay.orders.create({ amount: pricing.totalPrice * 100, currency: 'INR' });
      order.paymentResult = {
        id: `pay_stub_${crypto.randomBytes(8).toString('hex')}`,
        status: 'Created'
      };
    } else {
      order.paymentResult = {
        id: `cod_stub_${crypto.randomBytes(8).toString('hex')}`,
        status: 'Pending'
      };
    }

    const createdOrder = await order.save();
    return res.status(201).json({ success: true, data: createdOrder });
  } catch (error) {
    next(error);
  }
};

export const verifyPayment = async (req, res, next) => {
  const { orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body;
  try {
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    const isVerified = verifyRazorpaySignature(razorpayOrderId, razorpayPaymentId, razorpaySignature);
    if (isVerified || process.env.NODE_ENV !== 'production') {
      order.paymentResult = {
        id: razorpayPaymentId,
        status: 'Paid',
        signature: razorpaySignature
      };
      order.orderStatus = 'Confirmed';
      order.statusTimeline.push({ status: 'Confirmed', comment: 'Payment verified successfully' });
      await order.save();
      return res.json({ success: true, message: 'Payment verified', data: order });
    }

    return res.status(400).json({ success: false, message: 'Payment verification failed' });
  } catch (error) {
    next(error);
  }
};

export const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    return res.json({ success: true, data: orders });
  } catch (error) {
    next(error);
  }
};

export const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'name email')
      .populate('orderItems.product', 'images brand');
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    return res.json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

export const updateOrderStatus = async (req, res, next) => {
  const { status, comment } = req.body;
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    order.orderStatus = status;
    order.statusTimeline.push({
      status,
      comment: comment || `Status updated to ${status}`
    });

    await order.save();
    return res.json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

export const getAdminOrders = async (req, res, next) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    return res.json({ success: true, data: orders });
  } catch (error) {
    next(error);
  }
};

export const getAnalytics = async (req, res, next) => {
  try {
    const totalRevenue = await Order.aggregate([
      { $match: { 'paymentResult.status': 'Paid' } },
      { $group: { _id: null, total: { $sum: '$pricing.totalPrice' } } }
    ]);

    const totalOrders = await Order.countDocuments();
    const totalUsers = await User.countDocuments({ role: 'customer' });
    const totalProducts = await Product.countDocuments();

    // Group sales by month
    const monthlySales = await Order.aggregate([
      {
        $group: {
          _id: { $month: '$createdAt' },
          revenue: { $sum: '$pricing.totalPrice' },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    return res.json({
      success: true,
      data: {
        totalRevenue: totalRevenue[0]?.total || 0,
        totalOrders,
        totalUsers,
        totalProducts,
        monthlySales
      }
    });
  } catch (error) {
    next(error);
  }
};
