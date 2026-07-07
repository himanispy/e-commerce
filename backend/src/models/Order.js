import mongoose from 'mongoose';

const OrderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  orderItems: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    title: String,
    quantity: { type: Number, required: true },
    price: { type: Number, required: true },
    variant: { size: String, color: String }
  }],
  shippingAddress: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  paymentMethod: { type: String, enum: ['COD', 'Razorpay'], required: true },
  paymentResult: {
    id: String,
    status: String,
    email_address: String,
    signature: String
  },
  pricing: {
    itemsPrice: { type: Number, required: true },
    taxPrice: { type: Number, required: true },
    shippingPrice: { type: Number, required: true },
    discountPrice: { type: Number, default: 0 },
    totalPrice: { type: Number, required: true }
  },
  couponCode: String,
  orderStatus: {
    type: String,
    enum: ['Confirmed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled'],
    default: 'Confirmed'
  },
  statusTimeline: [{
    status: { type: String, required: true },
    updatedAt: { type: Date, default: Date.now },
    comment: String
  }]
}, { timestamps: true });

const Order = mongoose.model('Order', OrderSchema);
export default Order;
