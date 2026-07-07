import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import axios from 'axios';
import { updateProfileSuccess } from '../redux/slices/authSlice.js';
import OrderTimeline from '../components/dashboard/OrderTimeline.jsx';
import { User, ShieldAlert, ShoppingBag, Settings, ChevronDown, ChevronUp, MapPin, Check, Plus, Trash2 } from 'lucide-react';
import Button from '../components/ui/Button.jsx';
import Badge from '../components/ui/Badge.jsx';
import { Card, CardContent } from '../components/ui/Card.jsx';

export const UserProfile = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.auth);

  const [activeTab, setActiveTab] = useState('orders');
  const [orders, setOrders] = useState([]);
  const [expandedOrder, setExpandedOrder] = useState(null);
  
  // Addresses state
  const [addresses, setAddresses] = useState(userInfo?.addresses || []);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [country, setCountry] = useState('');

  // Settings profile form
  const [name, setName] = useState(userInfo?.name || '');
  const [password, setPassword] = useState('');
  const [updateMsg, setUpdateMsg] = useState('');

  useEffect(() => {
    if (!userInfo) {
      navigate('/login');
    }
  }, [userInfo, navigate]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get('/api/orders/my-orders');
        if (response.data?.success) setOrders(response.data.data);
      } catch (err) {
        console.error('Error fetching user orders:', err);
      }
    };
    if (userInfo) {
      fetchOrders();
      setAddresses(userInfo.addresses || []);
    }
  }, [userInfo]);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setUpdateMsg('');
    try {
      const response = await axios.put('/api/auth/profile', { name, password });
      if (response.data?.success) {
        dispatch(updateProfileSuccess(response.data.data));
        setUpdateMsg('Profile settings updated successfully!');
        setPassword('');
      }
    } catch (err) {
      setUpdateMsg('Error updating profile settings.');
    }
  };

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

  const handleDeleteAddress = async (addressId) => {
    try {
      const response = await axios.delete(`/api/auth/address/${addressId}`);
      if (response.data?.success) {
        setAddresses(response.data.data);
      }
    } catch (err) {
      alert('Error removing address');
    }
  };

  const toggleExpandOrder = (id) => {
    setExpandedOrder(expandedOrder === id ? null : id);
  };

  // Profile completion scoring calculation (Name, Email, Addresses count > 0)
  const calculateCompletion = () => {
    let score = 20; // default for having account
    if (userInfo?.name) score += 30;
    if (userInfo?.email) score += 30;
    if (addresses.length > 0) score += 20;
    return score;
  };

  const completionPercent = calculateCompletion();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Profile Header Dashboard Banner */}
      <div className="bg-white dark:bg-zinc-900 border border-neutral-250 dark:border-zinc-850 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 rounded-full bg-purple-550/20 text-purple-650 flex items-center justify-center font-bold text-xl select-none">
            {userInfo?.name?.[0].toUpperCase() || 'U'}
          </div>
          <div>
            <h1 className="text-xl font-bold text-neutral-850 dark:text-neutral-100">{userInfo?.name}</h1>
            <p className="text-xs text-neutral-450">{userInfo?.email}</p>
          </div>
        </div>

        {/* Profile Completion Indicator */}
        <div className="flex items-center space-x-3.5 bg-purple-50/50 dark:bg-purple-950/10 border border-purple-100 dark:border-purple-900/20 rounded-2xl p-3 px-4.5">
          <div className="relative w-10 h-10 flex items-center justify-center font-bold text-xs text-purple-750 dark:text-purple-300">
            <svg className="absolute w-full h-full transform -rotate-90">
              <circle cx="20" cy="20" r="16" stroke="rgba(168, 85, 247, 0.15)" strokeWidth="3" fill="transparent" />
              <circle 
                cx="20" 
                cy="20" 
                r="16" 
                stroke="rgb(147, 51, 234)" 
                strokeWidth="3.5" 
                fill="transparent" 
                strokeDasharray={`${2 * Math.PI * 16}`}
                strokeDashoffset={`${2 * Math.PI * 16 * (1 - completionPercent / 100)}`}
                strokeLinecap="round"
              />
            </svg>
            <span>{completionPercent}%</span>
          </div>
          <div className="space-y-0.5">
            <h4 className="text-xs font-bold text-neutral-800 dark:text-neutral-200">Profile Completion</h4>
            <p className="text-[10px] text-neutral-450 font-medium">Add address to reach 100%</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Navigation Tabs Bar */}
        <aside className="w-full lg:w-64 bg-white dark:bg-zinc-900 border border-neutral-250 dark:border-zinc-850 p-6 rounded-2xl h-fit space-y-2 shrink-0">
          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-2 transition-colors ${
              activeTab === 'orders' 
                ? 'bg-purple-650 text-white' 
                : 'text-neutral-500 hover:bg-neutral-105 dark:hover:bg-zinc-850'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Order History</span>
          </button>

          <button
            onClick={() => setActiveTab('addresses')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-2 transition-colors ${
              activeTab === 'addresses' 
                ? 'bg-purple-655 text-white' 
                : 'text-neutral-500 hover:bg-neutral-105 dark:hover:bg-zinc-850'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>Addresses Manager</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-2 transition-colors ${
              activeTab === 'settings' 
                ? 'bg-purple-655 text-white' 
                : 'text-neutral-500 hover:bg-neutral-105 dark:hover:bg-zinc-850'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Account Settings</span>
          </button>
        </aside>

        {/* Content Area */}
        <main className="flex-1 bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-850 p-6 rounded-2xl min-h-[400px] shadow-xs">
          
          {/* Order history */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h2 className="text-lg font-bold text-neutral-850 dark:text-neutral-100">Order History</h2>
              
              {orders.length > 0 ? (
                <div className="space-y-4">
                  {orders.map(order => (
                    <div 
                      key={order._id}
                      className="border border-neutral-200 dark:border-zinc-850 rounded-2xl overflow-hidden shadow-xs"
                    >
                      <div 
                        onClick={() => toggleExpandOrder(order._id)}
                        className="bg-neutral-50 dark:bg-zinc-950 p-4.5 flex justify-between items-center cursor-pointer hover:bg-neutral-100/50 dark:hover:bg-zinc-850/50 transition-colors"
                      >
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-semibold">
                          <div>
                            <p className="text-neutral-450 uppercase text-[10px] tracking-wider">Order ID</p>
                            <span className="font-bold text-purple-605">#{order._id.slice(-6).toUpperCase()}</span>
                          </div>
                          <div>
                            <p className="text-neutral-450 uppercase text-[10px] tracking-wider">Date</p>
                            <span className="text-neutral-700 dark:text-neutral-300">{new Date(order.createdAt).toLocaleDateString()}</span>
                          </div>
                          <div>
                            <p className="text-neutral-455 uppercase text-[10px] tracking-wider">Total Price</p>
                            <span className="font-bold text-neutral-900 dark:text-neutral-100">${order.pricing?.totalPrice ?? order.totalPrice}</span>
                          </div>
                          <div>
                            <p className="text-neutral-455 uppercase text-[10px] tracking-wider">Status</p>
                            <Badge variant={order.orderStatus === 'Delivered' ? 'success' : 'primary'}>
                              {order.orderStatus}
                            </Badge>
                          </div>
                        </div>
                        {expandedOrder === order._id ? <ChevronUp className="w-4 h-4 text-neutral-450" /> : <ChevronDown className="w-4 h-4 text-neutral-450" />}
                      </div>

                      {expandedOrder === order._id && (
                        <div className="p-6 border-t border-neutral-200 dark:border-zinc-850 space-y-6">
                          <OrderTimeline currentStatus={order.orderStatus} timeline={order.statusTimeline} />
                          
                          <div className="border-t border-neutral-150 dark:border-zinc-800 pt-4 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-semibold">
                            <div className="space-y-2">
                              <p className="text-[10px] font-bold text-neutral-450 uppercase tracking-wider">Items Ordered</p>
                              {order.orderItems.map((item, idx) => (
                                <div key={idx} className="flex justify-between items-center py-1">
                                  <span className="text-neutral-600 dark:text-neutral-300">{item.title} (x{item.quantity})</span>
                                  <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                              ))}
                            </div>
                            
                            <div className="space-y-2">
                              <p className="text-[10px] font-bold text-neutral-450 uppercase tracking-wider">Delivery Destination</p>
                              <p className="text-neutral-600 dark:text-neutral-350 font-medium leading-relaxed">
                                {order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.zipCode}, {order.shippingAddress.country}
                              </p>
                              <p className="text-[10px] text-neutral-450 mt-2 font-bold">Payment Method: {order.paymentMethod}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 text-neutral-400 italic text-sm">
                  You haven't placed any orders yet.
                </div>
              )}
            </div>
          )}

          {/* Addresses tab */}
          {activeTab === 'addresses' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-neutral-850 dark:text-neutral-100">Saved Addresses</h2>
                {!showAddressForm && (
                  <Button variant="secondary" size="sm" onClick={() => setShowAddressForm(true)} className="flex items-center space-x-1 text-xs">
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Address</span>
                  </Button>
                )}
              </div>

              {showAddressForm && (
                <form onSubmit={handleAddAddress} className="bg-neutral-50 dark:bg-zinc-950 p-5 rounded-2xl border border-neutral-200 dark:border-zinc-850 grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Street Address"
                    required
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    className="col-span-2 bg-white dark:bg-zinc-900 text-neutral-855 border border-neutral-200 dark:border-zinc-800 rounded-xl p-2.5 text-xs font-semibold focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="City"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="bg-white dark:bg-zinc-900 text-neutral-855 border border-neutral-200 dark:border-zinc-800 rounded-xl p-2.5 text-xs font-semibold focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="State"
                    required
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="bg-white dark:bg-zinc-900 text-neutral-855 border border-neutral-200 dark:border-zinc-800 rounded-xl p-2.5 text-xs font-semibold focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="ZIP Code"
                    required
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    className="bg-white dark:bg-zinc-900 text-neutral-855 border border-neutral-200 dark:border-zinc-800 rounded-xl p-2.5 text-xs font-semibold focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Country"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="bg-white dark:bg-zinc-900 text-neutral-855 border border-neutral-200 dark:border-zinc-800 rounded-xl p-2.5 text-xs font-semibold focus:outline-none"
                  />
                  <div className="col-span-2 flex space-x-2 pt-2">
                    <Button type="submit" variant="primary" size="sm">Save Address</Button>
                    <Button type="button" variant="secondary" size="sm" onClick={() => setShowAddressForm(false)}>Cancel</Button>
                  </div>
                </form>
              )}

              {addresses.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {addresses.map(addr => (
                    <Card key={addr._id}>
                      <CardContent className="p-5 flex justify-between items-start">
                        <div className="space-y-2">
                          <Badge variant="primary">Default Address Slot</Badge>
                          <p className="text-xs text-neutral-550 dark:text-neutral-300 font-semibold leading-relaxed">
                            {addr.street}, {addr.city}, {addr.state} - {addr.zipCode}, {addr.country}
                          </p>
                        </div>
                        <button 
                          onClick={() => handleDeleteAddress(addr._id)}
                          className="text-red-500 hover:text-red-650 p-2 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-full transition-colors shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-neutral-450 italic">No saved delivery addresses found.</p>
              )}
            </div>
          )}

          {/* Settings tab */}
          {activeTab === 'settings' && (
            <div className="space-y-6 max-w-md">
              <h2 className="text-lg font-bold text-neutral-850 dark:text-neutral-100">Account Settings</h2>
              
              {updateMsg && (
                <div className="bg-purple-50 dark:bg-purple-950/20 text-purple-650 p-3 px-4.5 rounded-xl text-xs border border-purple-200 dark:border-purple-900 font-bold">
                  {updateMsg}
                </div>
              )}

              <form onSubmit={handleProfileUpdate} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-neutral-450 uppercase tracking-wider">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-neutral-50 dark:bg-zinc-950 text-neutral-855 dark:text-neutral-100 border border-neutral-200 dark:border-zinc-800 rounded-xl py-2.5 px-4 text-xs font-semibold focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-neutral-455 uppercase tracking-wider">Update Password (optional)</label>
                  <input
                    type="password"
                    placeholder="Enter new password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-neutral-50 dark:bg-zinc-955 text-neutral-855 dark:text-neutral-100 border border-neutral-200 dark:border-zinc-800 rounded-xl py-2.5 px-4 text-xs font-semibold focus:outline-none"
                  />
                </div>

                <Button type="submit" variant="primary" size="md">
                  Save settings
                </Button>
              </form>
            </div>
          )}

        </main>
      </div>
    </div>
  );
};

export default UserProfile;
