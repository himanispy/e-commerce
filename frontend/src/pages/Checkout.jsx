import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart } from '../redux/slices/cartSlice.js';
import axios from 'axios';
import { CreditCard, Truck, CheckCircle2, ShieldCheck, ArrowRight, ArrowLeft, MapPin } from 'lucide-react';
import Button from '../components/ui/Button.jsx';
import Badge from '../components/ui/Badge.jsx';

export const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { userInfo } = useSelector((state) => state.auth);
  const { cartItems, coupon, itemsPrice, shippingPrice, taxPrice, totalPrice } = useSelector(
    (state) => state.cart
  );

  const [addresses, setAddresses] = useState(userInfo?.addresses || []);
  const [selectedAddress, setSelectedAddress] = useState(null);
  
  // New address form fields
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [country, setCountry] = useState('');
  const [showAddressForm, setShowAddressForm] = useState(false);
  
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [orderLoading, setOrderLoading] = useState(false);

  // Stepper state
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Review

  // Card details state for visualization
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  useEffect(() => {
    if (!userInfo) {
      navigate('/login');
    }
  }, [userInfo, navigate]);

  useEffect(() => {
    const defaultAddr = addresses.find(addr => addr.isDefault) || addresses[0];
    if (defaultAddr) setSelectedAddress(defaultAddr);
  }, [addresses]);

  const handleAddAddress = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('/api/auth/address', { street, city, state, zipCode, country });
      if (response.data?.success) {
        setAddresses(response.data.data);
        setShowAddressForm(false);
        setStreet('');
        setCity('');
        setState('');
        setZipCode('');
        setCountry('');
      }
    } catch (err) {
      alert('Error saving address');
    }
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      alert('Please select or add a shipping address');
      return;
    }

    setOrderLoading(true);
    try {
      const orderPayload = {
        orderItems: cartItems.map(item => ({
          product: item.product,
          title: item.title,
          quantity: item.quantity,
          price: item.price,
          variant: item.variant
        })),
        shippingAddress: {
          street: selectedAddress.street,
          city: selectedAddress.city,
          state: selectedAddress.state,
          zipCode: selectedAddress.zipCode,
          country: selectedAddress.country
        },
        paymentMethod,
        pricing: {
          itemsPrice,
          shippingPrice,
          taxPrice,
          discountPrice: coupon ? (coupon.discountPercent / 100) * itemsPrice : 0,
          totalPrice
        },
        couponCode: coupon?.code
      };

      const response = await axios.post('/api/orders', orderPayload);
      if (response.data?.success) {
        const order = response.data.data;
        
        if (paymentMethod === 'Razorpay') {
          // Simulate payment verification process
          setTimeout(async () => {
            try {
              const randomArray = new Uint8Array(8);
              crypto.getRandomValues(randomArray);
              const randomHex = Array.from(randomArray).map(b => b.toString(16).padStart(2, '0')).join('');
              await axios.post('/api/orders/verify-payment', {
                orderId: order._id,
                razorpayOrderId: order.paymentResult.id,
                razorpayPaymentId: `pay_verification_${randomHex}`,
                razorpaySignature: 'dummy_signature'
              });
              dispatch(clearCart());
              navigate('/profile');
            } catch (err) {
              console.error(err);
            }
          }, 1500);
        } else {
          dispatch(clearCart());
          navigate('/profile');
        }
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Error placing order');
    } finally {
      setOrderLoading(false);
    }
  };

  const stepsList = [
    { num: 1, name: 'Shipping Address' },
    { num: 2, name: 'Payment Details' },
    { num: 3, name: 'Review Items' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Checkout Stepper Header */}
      <div className="flex flex-col items-center space-y-4">
        <h1 className="text-2xl font-extrabold text-neutral-900 dark:text-neutral-50 tracking-tight">Checkout Order</h1>
        <div className="flex items-center space-x-4 w-full max-w-lg justify-between relative">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-neutral-200 dark:bg-zinc-800 -z-10" />
          {stepsList.map(s => (
            <div key={s.num} className="flex flex-col items-center bg-neutral-50 dark:bg-zinc-950 px-2">
              <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                step >= s.num 
                  ? 'bg-purple-600 text-white shadow-sm' 
                  : 'bg-neutral-200 dark:bg-zinc-800 text-neutral-500'
              }`}>
                {s.num}
              </span>
              <span className="text-[10px] font-bold text-neutral-450 dark:text-neutral-400 mt-1 uppercase tracking-wider">{s.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main interactive form */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Step 1: Shipping Addresses */}
          {step === 1 && (
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-neutral-200 dark:border-zinc-850 space-y-4">
              <h3 className="font-bold text-base text-neutral-850 dark:text-neutral-100 flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-purple-605" />
                <span>Shipping Address</span>
              </h3>
              
              {addresses.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {addresses.map(addr => (
                    <div 
                      key={addr._id}
                      onClick={() => setSelectedAddress(addr)}
                      className={`p-4.5 rounded-2xl border-2 cursor-pointer transition-all ${
                        selectedAddress?._id === addr._id
                          ? 'border-purple-600 bg-purple-50/20 dark:bg-purple-950/10'
                          : 'border-neutral-200 dark:border-zinc-800 hover:border-neutral-300'
                      }`}
                    >
                      <span className="text-[10px] uppercase font-bold text-purple-650 bg-purple-100 dark:bg-purple-950 px-2 py-0.5 rounded">Saved Slot</span>
                      <p className="text-xs font-semibold text-neutral-600 dark:text-neutral-300 mt-2">
                        {addr.street}, {addr.city}, {addr.state} - {addr.zipCode}, {addr.country}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-neutral-450 italic">No saved addresses found. Add a address slot below.</p>
              )}

              {!showAddressForm ? (
                <button 
                  onClick={() => setShowAddressForm(true)}
                  className="text-xs font-bold text-purple-600 hover:underline"
                >
                  + Add New Delivery Address
                </button>
              ) : (
                <form onSubmit={handleAddAddress} className="grid grid-cols-2 gap-4 pt-4 border-t border-neutral-200 dark:border-zinc-800">
                  <input
                    type="text"
                    placeholder="Street Address"
                    required
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    className="col-span-2 bg-neutral-50 dark:bg-zinc-950 text-neutral-855 dark:text-neutral-100 border border-neutral-200 dark:border-zinc-800 rounded-xl p-2.5 text-xs font-semibold focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="City"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="bg-neutral-50 dark:bg-zinc-950 text-neutral-855 dark:text-neutral-105 border border-neutral-200 dark:border-zinc-800 rounded-xl p-2.5 text-xs font-semibold focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="State"
                    required
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="bg-neutral-50 dark:bg-zinc-955 text-neutral-855 dark:text-neutral-105 border border-neutral-200 dark:border-zinc-800 rounded-xl p-2.5 text-xs font-semibold focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="ZIP / Postal Code"
                    required
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    className="bg-neutral-50 dark:bg-zinc-955 text-neutral-855 dark:text-neutral-105 border border-neutral-200 dark:border-zinc-800 rounded-xl p-2.5 text-xs font-semibold focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Country"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="bg-neutral-50 dark:bg-zinc-955 text-neutral-855 dark:text-neutral-105 border border-neutral-200 dark:border-zinc-800 rounded-xl p-2.5 text-xs font-semibold focus:outline-none"
                  />
                  <div className="col-span-2 flex space-x-2 pt-2">
                    <Button type="submit" variant="primary" size="sm">
                      Save Slot
                    </Button>
                    <Button type="button" variant="secondary" size="sm" onClick={() => setShowAddressForm(false)}>
                      Cancel
                    </Button>
                  </div>
                </form>
              )}

              <div className="pt-4 flex justify-end">
                <Button 
                  variant="primary" 
                  size="sm" 
                  disabled={!selectedAddress}
                  onClick={() => setStep(2)}
                  className="flex items-center space-x-1"
                >
                  <span>Continue to Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Payment Details */}
          {step === 2 && (
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-neutral-250 dark:border-zinc-850 space-y-6">
              <h3 className="font-bold text-base text-neutral-850 dark:text-neutral-100 flex items-center space-x-2">
                <CreditCard className="w-5 h-5 text-purple-605" />
                <span>Select Payment Method</span>
              </h3>
              
              <div className="space-y-3">
                <label className="flex items-center space-x-4 p-4.5 rounded-2xl border border-neutral-200 dark:border-zinc-800 cursor-pointer hover:bg-neutral-50/50 dark:hover:bg-zinc-850/10">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'COD'}
                    onChange={() => setPaymentMethod('COD')}
                    className="text-purple-600 focus:ring-purple-500"
                  />
                  <Truck className="w-5 h-5 text-neutral-500" />
                  <div>
                    <p className="text-sm font-bold text-neutral-800 dark:text-neutral-100">Cash on Delivery (COD)</p>
                    <p className="text-xs text-neutral-450">Pay cash upon delivery at your door step</p>
                  </div>
                </label>

                <label className="flex items-center space-x-4 p-4.5 rounded-2xl border border-neutral-200 dark:border-zinc-800 cursor-pointer hover:bg-neutral-50/50 dark:hover:bg-zinc-850/10">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'Razorpay'}
                    onChange={() => setPaymentMethod('Razorpay')}
                    className="text-purple-600 focus:ring-purple-500"
                  />
                  <CreditCard className="w-5 h-5 text-neutral-500" />
                  <div>
                    <p className="text-sm font-bold text-neutral-800 dark:text-neutral-100">Razorpay Online Payment</p>
                    <p className="text-xs text-neutral-450">Pay using credit/debit card, UPI or NetBanking</p>
                  </div>
                </label>
              </div>

              {/* Card visual mockup if Razorpay chosen */}
              {paymentMethod === 'Razorpay' && (
                <div className="space-y-6 pt-4 border-t border-neutral-200 dark:border-zinc-800">
                  {/* High Fidelity Credit Card visualization */}
                  <div className="w-full max-w-sm mx-auto h-48 bg-gradient-to-r from-purple-700 via-purple-600 to-indigo-700 rounded-3xl p-6 text-white flex flex-col justify-between shadow-lg relative overflow-hidden select-none">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500 rounded-full blur-3xl opacity-30 -z-10" />
                    <div className="flex justify-between items-start">
                      <span className="text-xs font-bold tracking-widest uppercase opacity-75">Debit/Credit Card</span>
                      <CreditCard className="w-6 h-6 text-white/80" />
                    </div>
                    
                    <div className="text-xl font-bold tracking-widest font-mono py-2">
                      {cardNumber || '•••• •••• •••• ••••'}
                    </div>

                    <div className="flex justify-between items-end">
                      <div className="space-y-0.5">
                        <span className="text-[8px] font-bold uppercase tracking-wider opacity-60">Card Holder</span>
                        <div className="text-xs font-bold uppercase truncate max-w-[180px]">{cardHolder || 'Full Name'}</div>
                      </div>
                      <div className="space-y-0.5 text-right">
                        <span className="text-[8px] font-bold uppercase tracking-wider opacity-60">Expires</span>
                        <div className="text-xs font-bold">{cardExpiry || 'MM/YY'}</div>
                      </div>
                    </div>
                  </div>

                  {/* Card input mockup fields */}
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Card Number"
                      maxLength="19"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="col-span-2 bg-neutral-50 dark:bg-zinc-950 text-neutral-855 border border-neutral-205 dark:border-zinc-800 rounded-xl p-2.5 text-xs font-semibold focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Holder Name"
                      value={cardHolder}
                      onChange={(e) => setCardHolder(e.target.value)}
                      className="bg-neutral-50 dark:bg-zinc-955 text-neutral-855 border border-neutral-205 dark:border-zinc-800 rounded-xl p-2.5 text-xs font-semibold focus:outline-none"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="MM/YY"
                        maxLength="5"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="bg-neutral-50 dark:bg-zinc-955 text-neutral-855 border border-neutral-205 dark:border-zinc-800 rounded-xl p-2.5 text-xs font-semibold focus:outline-none"
                      />
                      <input
                        type="password"
                        placeholder="CVV"
                        maxLength="3"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="bg-neutral-50 dark:bg-zinc-955 text-neutral-855 border border-neutral-205 dark:border-zinc-800 rounded-xl p-2.5 text-xs font-semibold focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-between items-center pt-4">
                <Button variant="outline" size="sm" onClick={() => setStep(1)} className="flex items-center space-x-1">
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </Button>
                <Button variant="primary" size="sm" onClick={() => setStep(3)} className="flex items-center space-x-1">
                  <span>Review Items</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Review Items */}
          {step === 3 && (
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-neutral-200 dark:border-zinc-850 space-y-6">
              <h3 className="font-bold text-base text-neutral-855 dark:text-neutral-100 flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-purple-605" />
                <span>Confirm Order Details</span>
              </h3>
              
              <div className="p-4 bg-purple-50/20 dark:bg-zinc-850/50 rounded-2xl text-xs space-y-2">
                <p className="font-semibold text-neutral-800 dark:text-neutral-200">
                  Shipping Destination:
                </p>
                <p className="text-neutral-500 font-medium">
                  {selectedAddress.street}, {selectedAddress.city}, {selectedAddress.state} - {selectedAddress.zipCode}, {selectedAddress.country}
                </p>
                <p className="font-semibold text-neutral-800 dark:text-neutral-205 mt-2">
                  Payment Method: <span className="text-purple-650 font-bold">{paymentMethod}</span>
                </p>
              </div>

              {/* Items checklist */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-neutral-450 uppercase tracking-wider">Line Items</h4>
                {cartItems.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center bg-neutral-50 dark:bg-zinc-950 p-3.5 rounded-xl text-xs border border-neutral-200 dark:border-zinc-850">
                    <div>
                      <p className="font-bold text-neutral-850 dark:text-neutral-200 line-clamp-1">{item.title}</p>
                      <p className="text-[10px] text-neutral-450 mt-0.5">Quantity: {item.quantity} @ ${item.price}</p>
                    </div>
                    <span className="font-bold text-neutral-900 dark:text-neutral-100">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center pt-4">
                <Button variant="outline" size="sm" onClick={() => setStep(2)} className="flex items-center space-x-1">
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </Button>
                <Button 
                  variant="primary" 
                  size="sm" 
                  onClick={handlePlaceOrder}
                  disabled={orderLoading}
                  className="flex items-center space-x-1.5 shadow-md"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>{orderLoading ? 'Processing...' : 'Confirm Order'}</span>
                </Button>
              </div>
            </div>
          )}

        </div>

        {/* Sidebar Order Summary */}
        <aside className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-neutral-200 dark:border-zinc-850 space-y-6 h-fit shadow-xs">
          <h3 className="font-bold text-base border-b border-neutral-200 dark:border-zinc-800 pb-3">Checkout Details</h3>
          
          <div className="space-y-4 max-h-48 overflow-y-auto pr-2">
            {cartItems.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center text-xs">
                <div>
                  <p className="font-semibold text-neutral-800 dark:text-neutral-250 line-clamp-1">{item.title}</p>
                  <span className="text-[10px] text-neutral-450">Qty: {item.quantity}</span>
                </div>
                <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-neutral-250 dark:border-zinc-800 pt-4 space-y-2.5 text-xs text-neutral-500 font-semibold">
            <div className="flex justify-between">
              <span>Items Total</span>
              <span className="text-neutral-800 dark:text-neutral-200">${itemsPrice}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="text-neutral-800 dark:text-neutral-200">${shippingPrice}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (GST)</span>
              <span className="text-neutral-800 dark:text-neutral-200">${taxPrice}</span>
            </div>
            {coupon && (
              <div className="flex justify-between text-green-650 font-bold">
                <span>Promo Discount</span>
                <span>-${((coupon.discountPercent / 100) * itemsPrice).toFixed(2)}</span>
              </div>
            )}
            <div className="border-t border-neutral-200 dark:border-zinc-855 pt-3.5 flex justify-between font-bold text-base text-neutral-900 dark:text-neutral-50">
              <span>Grand Total</span>
              <span>${totalPrice}</span>
            </div>
          </div>
        </aside>

      </div>
    </div>
  );
};

export default Checkout;
