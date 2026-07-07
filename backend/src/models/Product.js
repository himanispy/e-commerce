import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
  title: { type: String, required: true, index: true },
  description: { type: String, required: true },
  price: { type: Number, required: true, index: true },
  discountPrice: { type: Number, default: 0 },
  images: [{ type: String, required: true }],
  category: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Category', 
    required: true, 
    index: true 
  },
  brand: { type: String, required: true, index: true },
  variants: [{
    size: String,
    color: String,
    sku: String,
    stock: { type: Number, default: 0 }
  }],
  specifications: [{
    key: String,
    value: String
  }],
  ratings: { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 },
  isBestSeller: { type: Boolean, default: false },
  isNewArrival: { type: Boolean, default: true }
}, { timestamps: true });

const Product = mongoose.model('Product', ProductSchema);
export default Product;
