import mongoose from 'mongoose';

const CouponSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true, index: true },
  discountPercent: { type: Number, required: true, min: 0, max: 100 },
  expirationDate: { type: Date, required: true },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

const Coupon = mongoose.model('Coupon', CouponSchema);
export default Coupon;
