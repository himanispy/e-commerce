import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart, applyCoupon } from '../redux/slices/cartSlice.js';
import axios from 'axios';
import { Trash2, ArrowRight, Tag, Percent, ShoppingBag, Plus, Minus } from 'lucide-react';
import Button from '../components/ui/Button.jsx';
import { Card, CardContent } from '../components/ui/Card.jsx';

export const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { cartItems, coupon, itemsPrice, shippingPrice, taxPrice, totalPrice } = useSelector(
    (state) => state.cart
  );
  
  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');

  const handleQtyChange = (item, qty) => {
    if (qty < 1) return;
    dispatch(addToCart({ ...item, quantity: Number(qty) }));
  };

  const handleRemove = (item) => {
    dispatch(removeFromCart({ product: item.product, variant: item.variant }));
  };

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    setCouponError('');
    if (!couponCode.trim()) return;

    try {
      const response = await axios.post('/api/coupons/validate', { code: couponCode });
      if (response.data?.success) {
        dispatch(applyCoupon(response.data.data));
      }
    } catch (err) {
      setCouponError(err.response?.data?.message || 'Invalid coupon code');
    }
  };

  const handleApplySuggestion = (code) => {
    setCouponCode(code);
    // Submit coupon validation
    axios.post('/api/coupons/validate', { code }).then(response => {
      if (response.data?.success) {
        dispatch(applyCoupon(response.data.data));
      }
    }).catch(err => {
      setCouponError('Coupon currently unavailable');
    });
  };

  // Free shipping threshold (e.g. $100)
  const shippingThreshold = 100;
  const progressToFreeShipping = Math.min((itemsPrice / shippingThreshold) * 100, 100);
  const remainingForFreeShipping = shippingThreshold - itemsPrice;

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center space-y-6 flex flex-col items-center">
        <div className="p-4 bg-purple-550/10 text-purple-650 rounded-full">
          <ShoppingBag className="w-12 h-12" />
        </div>
        <h2 className="text-2xl font-extrabold tracking-tight text-neutral-850 dark:text-neutral-50">Your Cart is Empty</h2>
        <p className="text-neutral-500 text-sm max-w-xs">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/products">
          <Button variant="primary" size="md">
            Start Shopping
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Title */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-50">
          Shopping Cart
        </h1>
        <p className="text-xs text-neutral-450 dark:text-neutral-400 font-medium">
          Confirm details before proceeding to multi-step checkout
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Items Grid */}
        <div className="lg:col-span-2 space-y-4">
          
          {/* Shipping Progress Indicator */}
          <div className="bg-white dark:bg-zinc-900 border border-neutral-250 dark:border-zinc-850 p-4.5 rounded-2xl space-y-2">
            <div className="flex justify-between items-center text-xs font-semibold">
              <span className="text-neutral-600 dark:text-neutral-300">
                {progressToFreeShipping >= 100 
                  ? '🎉 Congratulations! You unlocked Free Shipping!' 
                  : `Spend $${remainingForFreeShipping.toFixed(2)} more to unlock FREE SHIPPING`}
              </span>
              <span className="text-purple-600 dark:text-purple-400 font-bold">{Math.round(progressToFreeShipping)}%</span>
            </div>
            <div className="w-full bg-neutral-100 dark:bg-zinc-800 h-2.5 rounded-full overflow-hidden">
              <div 
                className="bg-purple-600 h-full rounded-full transition-all duration-500" 
                style={{ width: `${progressToFreeShipping}%` }}
              />
            </div>
          </div>

          {/* Cart Products List */}
          <div className="space-y-3">
            {cartItems.map((item, idx) => (
              <div 
                key={idx}
                className="bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-850 p-4.5 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-colors shadow-xs"
              >
                <div className="flex items-center space-x-4">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-xl bg-neutral-50 border border-neutral-200 dark:border-zinc-800"
                  />
                  <div>
                    <h3 className="font-semibold text-neutral-850 dark:text-neutral-200 line-clamp-1 text-sm sm:text-base">{item.title}</h3>
                    {item.variant && (item.variant.size || item.variant.color) && (
                      <p className="text-[10px] text-neutral-450 font-bold uppercase tracking-wider mt-0.5">
                        Size: {item.variant.size || '—'} / Color: {item.variant.color || '—'}
                      </p>
                    )}
                    <span className="font-bold text-sm text-neutral-900 dark:text-neutral-100 mt-1 inline-block">${item.price}</span>
                  </div>
                </div>

                {/* Quantity Controls & Delete */}
                <div className="flex items-center justify-between w-full sm:w-auto space-x-6 border-t sm:border-t-0 pt-3 sm:pt-0 border-neutral-100 dark:border-zinc-850">
                  <div className="flex items-center border border-neutral-200 dark:border-zinc-800 rounded-xl overflow-hidden">
                    <button 
                      onClick={() => handleQtyChange(item, item.quantity - 1)}
                      className="p-1.5 px-3.5 bg-neutral-50 dark:bg-zinc-950 hover:bg-neutral-100 dark:hover:bg-zinc-850 text-neutral-600 transition-colors font-bold text-xs"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-4 font-bold text-xs text-neutral-850 dark:text-neutral-100">{item.quantity}</span>
                    <button 
                      onClick={() => handleQtyChange(item, item.quantity + 1)}
                      className="p-1.5 px-3.5 bg-neutral-50 dark:bg-zinc-950 hover:bg-neutral-100 dark:hover:bg-zinc-850 text-neutral-600 transition-colors font-bold text-xs"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  
                  <button 
                    onClick={() => handleRemove(item)}
                    className="text-red-500 hover:text-red-650 p-2 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-full transition-colors shrink-0"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Summary Sidebar */}
        <aside className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-neutral-200 dark:border-zinc-850 space-y-6 h-fit shadow-xs">
          <h3 className="font-bold text-base border-b border-neutral-200 dark:border-zinc-800 pb-3">Order Summary</h3>
          
          <div className="space-y-3 text-xs font-semibold">
            <div className="flex justify-between text-neutral-500">
              <span>Subtotal</span>
              <span className="text-neutral-850 dark:text-neutral-200">${itemsPrice}</span>
            </div>
            <div className="flex justify-between text-neutral-500">
              <span>Estimated Shipping</span>
              <span className="text-neutral-850 dark:text-neutral-200">{shippingPrice === 0 ? 'FREE' : `$${shippingPrice}`}</span>
            </div>
            <div className="flex justify-between text-neutral-500">
              <span>Calculated Tax</span>
              <span className="text-neutral-850 dark:text-neutral-200">${taxPrice}</span>
            </div>
            {coupon && (
              <div className="flex justify-between text-green-600 font-bold">
                <span>Discount Coupon ({coupon.discountPercent}%)</span>
                <span>-${((coupon.discountPercent / 100) * itemsPrice).toFixed(2)}</span>
              </div>
            )}
            <div className="border-t border-neutral-200 dark:border-zinc-800 pt-3 flex justify-between font-bold text-base text-neutral-900 dark:text-neutral-50">
              <span>Grand Total</span>
              <span>${totalPrice}</span>
            </div>
          </div>

          {/* Coupon Input & suggestions */}
          <div className="space-y-3 pt-4 border-t border-neutral-200 dark:border-zinc-800">
            <label className="text-[10px] font-bold text-neutral-450 uppercase tracking-wider block">Apply Promo Coupon</label>
            <form onSubmit={handleApplyCoupon} className="flex space-x-2">
              <input
                type="text"
                placeholder="Enter coupon code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="w-full bg-neutral-50 dark:bg-zinc-950 text-neutral-850 dark:text-neutral-150 border border-neutral-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none"
              />
              <button 
                type="submit"
                className="bg-neutral-100 hover:bg-neutral-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 p-2.5 rounded-xl text-neutral-700 dark:text-neutral-300 transition-colors shrink-0"
              >
                <Tag className="w-4 h-4" />
              </button>
            </form>
            {couponError && <p className="text-[10px] text-red-500 font-bold">{couponError}</p>}
            {coupon && <p className="text-[10px] text-green-600 font-bold">Promo code "{coupon.code}" active!</p>}
            
            {/* Quick Coupons suggestions */}
            {!coupon && (
              <div className="space-y-1.5">
                <span className="text-[10px] text-neutral-400 font-semibold block">Available offers:</span>
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleApplySuggestion('WELCOME10')} 
                    className="text-[10px] font-bold border border-dashed border-purple-300 text-purple-650 hover:bg-purple-50 dark:border-purple-900/50 dark:hover:bg-purple-950/20 px-2.5 py-1 rounded-lg"
                  >
                    WELCOME10 (10% Off)
                  </button>
                  <button 
                    onClick={() => handleApplySuggestion('FREESHIP')} 
                    className="text-[10px] font-bold border border-dashed border-purple-300 text-purple-650 hover:bg-purple-50 dark:border-purple-900/50 dark:hover:bg-purple-950/20 px-2.5 py-1 rounded-lg"
                  >
                    FREESHIP (100% Free)
                  </button>
                </div>
              </div>
            )}
          </div>

          <Link to="/checkout" className="block pt-2">
            <Button variant="primary" size="md" className="w-full flex items-center justify-center space-x-1.5 shadow-md">
              <span>Checkout Order</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </aside>

      </div>
    </div>
  );
};

export default Cart;
