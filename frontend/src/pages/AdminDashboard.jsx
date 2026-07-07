
import { LayoutDashboard, ShoppingBag, ClipboardList, TrendingUp, DollarSign, Package, Users, Trash2 } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
// import { LayoutDashboard, ShoppingBag, ClipboardList, TrendingUp, DollarSign, Package, Users } from 'lucide-react';

export const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('analytics');
  const [analytics, setAnalytics] = useState(null);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  // Product Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('');
  const [imageLink, setImageLink] = useState('');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const stats = await axios.get('/api/orders/analytics');
        const prods = await axios.get('/api/products?limit=100');
        const ords = await axios.get('/api/orders/admin-orders');
        const cats = await axios.get('/api/products/categories');

        if (stats.data?.success) setAnalytics(stats.data.data);
        if (prods.data?.success) setProducts(prods.data.data);
        if (ords.data?.success) setOrders(ords.data.data);
        if (cats.data?.success) setCategories(cats.data.data);
      } catch (err) {
        console.error('Error fetching admin details:', err);
      }
    };
    fetchAnalytics();
  }, [activeTab]);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        title,
        description,
        price: Number(price),
        brand,
        category,
        images: [imageLink || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff'],
        variants: [{ size: 'M', color: 'Black', sku: `${brand.toUpperCase()}-BLK-M`, stock: 50 }]
      };
      const response = await axios.post('/api/products', payload);
      if (response.data?.success) {
        setProducts(prev => [response.data.data, ...prev]);
        setTitle('');
        setDescription('');
        setPrice('');
        setBrand('');
        setCategory('');
        setImageLink('');
        alert('Product added successfully!');
      }
    } catch (err) {
      alert('Error creating product');
    }
  };

  const handleDeleteProduct = async (productId) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this product?'
    );

    if (!confirmDelete) return;

    try {
      const response = await axios.delete(`/api/products/${productId}`);

      if (response.data?.success) {
        setProducts(prev =>
          prev.filter(product => product._id !== productId)
        );

        alert('Product deleted successfully');
      }
    } catch (error) {
      console.error(error);
      alert('Failed to delete product');
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const response = await axios.put(`/api/orders/${orderId}/status`, { status: newStatus });
      if (response.data?.success) {
        setOrders(prev => prev.map(o => o._id === orderId ? { ...o, orderStatus: newStatus } : o));
        alert(`Order status updated to ${newStatus}`);
      }
    } catch (err) {
      alert('Error modifying order status');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col md:flex-row gap-8">

        {/* Navigation Sidebar */}
        <aside className="w-full md:w-64 bg-white dark:bg-zinc-900 border border-neutral-250 dark:border-zinc-850 p-6 rounded-3xl h-fit space-y-3 transition-colors shadow-sm">
          <h3 className="font-bold text-base text-neutral-800 dark:text-neutral-200 border-b border-neutral-200 dark:border-zinc-800 pb-3 flex items-center space-x-2">
            <LayoutDashboard className="w-5 h-5 text-purple-655" />
            <span>Admin Control Panel</span>
          </h3>

          <button
            onClick={() => setActiveTab('analytics')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center space-x-2 transition-colors ${activeTab === 'analytics' ? 'bg-purple-600 text-white' : 'text-neutral-500 hover:bg-neutral-100 dark:hover:bg-zinc-800'
              }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Sales Analytics</span>
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center space-x-2 transition-colors ${activeTab === 'products' ? 'bg-purple-600 text-white' : 'text-neutral-500 hover:bg-neutral-100 dark:hover:bg-zinc-800'
              }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Products Management</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center space-x-2 transition-colors ${activeTab === 'orders' ? 'bg-purple-600 text-white' : 'text-neutral-500 hover:bg-neutral-100 dark:hover:bg-zinc-800'
              }`}
          >
            <ClipboardList className="w-4 h-4" />
            <span>Orders Management</span>
          </button>
        </aside>

        {/* Content Area */}
        <main className="flex-1 bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-850 p-6 rounded-3xl transition-colors">

          {/* Analytics View */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-neutral-850 dark:text-neutral-200">Analytics Overview</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                <div className="p-5 bg-purple-50/50 dark:bg-purple-950/20 border border-purple-100/80 dark:border-purple-900/40 rounded-2xl hover-lift shadow-card">
                  <div className="p-2.5 bg-purple-650 text-white w-fit rounded-xl mb-3 shadow-md shadow-purple-500/10">
                    <DollarSign className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] text-neutral-450 uppercase font-extrabold tracking-wider">Total Revenue</span>
                  <p className="text-2xl font-black mt-1 text-neutral-800 dark:text-neutral-100">${analytics?.totalRevenue || 0}</p>
                </div>

                <div className="p-5 bg-pink-50/50 dark:bg-pink-955/20 border border-pink-100/80 dark:border-pink-900/40 rounded-2xl hover-lift shadow-card">
                  <div className="p-2.5 bg-pink-600 text-white w-fit rounded-xl mb-3 shadow-md shadow-pink-500/10">
                    <ClipboardList className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] text-neutral-455 uppercase font-extrabold tracking-wider">Total Orders</span>
                  <p className="text-2xl font-black mt-1 text-neutral-850 dark:text-neutral-100">{analytics?.totalOrders || 0}</p>
                </div>

                <div className="p-5 bg-teal-50/50 dark:bg-teal-955/20 border border-teal-100/80 dark:border-teal-900/40 rounded-2xl hover-lift shadow-card">
                  <div className="p-2.5 bg-teal-650 text-white w-fit rounded-xl mb-3 shadow-md shadow-teal-500/10">
                    <Users className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] text-neutral-455 uppercase font-extrabold tracking-wider">Total Users</span>
                  <p className="text-2xl font-black mt-1 text-neutral-850 dark:text-neutral-100">{analytics?.totalUsers || 0}</p>
                </div>

                <div className="p-5 bg-orange-50/50 dark:bg-orange-955/20 border border-orange-100/80 dark:border-orange-900/40 rounded-2xl hover-lift shadow-card">
                  <div className="p-2.5 bg-orange-600 text-white w-fit rounded-xl mb-3 shadow-md shadow-orange-500/10">
                    <Package className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] text-neutral-455 uppercase font-extrabold tracking-wider">Total Products</span>
                  <p className="text-2xl font-black mt-1 text-neutral-855 dark:text-neutral-100">{analytics?.totalProducts || 0}</p>
                </div>

              </div>
            </div>
          )}

          {/* Products View */}
          {activeTab === 'products' && (
            <div className="space-y-8">
              <div className="space-y-4 max-w-lg bg-neutral-50 dark:bg-zinc-950 p-6 rounded-2xl border border-neutral-200 dark:border-zinc-800">
                <h3 className="font-bold text-sm">Add New Product</h3>
                <form onSubmit={handleAddProduct} className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Product Title"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="col-span-2 bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 text-xs rounded-xl p-2.5"
                  />
                  <textarea
                    placeholder="Product Description"
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="col-span-2 bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 text-xs rounded-xl p-2.5"
                  ></textarea>
                  <input
                    type="number"
                    placeholder="Price ($)"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 text-xs rounded-xl p-2.5"
                  />
                  <input
                    type="text"
                    placeholder="Brand"
                    required
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 text-xs rounded-xl p-2.5"
                  />
                  <select
                    value={category}
                    required
                    onChange={(e) => setCategory(e.target.value)}
                    className="bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 text-xs rounded-xl p-2.5 text-neutral-500"
                  >
                    <option value="">Select Category</option>
                    {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                  </select>
                  <input
                    type="text"
                    placeholder="Image URL Link"
                    value={imageLink}
                    onChange={(e) => setImageLink(e.target.value)}
                    className="bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 text-xs rounded-xl p-2.5"
                  />
                  <button
                    type="submit"
                    className="col-span-2 bg-purple-600 text-white rounded-xl py-2 text-xs font-semibold"
                  >
                    Create Product
                  </button>
                </form>
              </div>

              {/* Product list catalog */}
              <div className="space-y-4">
                <h3 className="font-bold text-sm">Product Catalogue ({products.length})</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-neutral-200 dark:border-zinc-800 text-neutral-450 uppercase font-semibold">
                        <th className="py-2">Item</th>
                        <th className="py-2">Brand</th>
                        <th className="py-2">Price</th>
                        <th className="py-2">Stock</th>
                        <th className="py-2">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map(p => (
                        <tr key={p._id} className="border-b border-neutral-150 dark:border-zinc-800/50">

                          <td className="py-3 font-semibold">
                            {p.title}
                          </td>

                          <td className="py-3 text-neutral-500">
                            {p.brand}
                          </td>

                          <td className="py-3 font-bold">
                            ${p.price}
                          </td>

                          <td className="py-3 text-neutral-500">
                            {p.variants?.reduce((sum, v) => sum + v.stock, 0) || 0} left
                          </td>

                          <td className="py-3">
                            <button
                              onClick={() => handleDeleteProduct(p._id)}
                              className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg flex items-center gap-2"
                            >
                              <Trash2 size={14} />
                              Delete
                            </button>
                          </td>

                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Orders View */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-neutral-850 dark:text-neutral-200">Manage Shipments</h2>
              <div className="space-y-4">
                {orders.map(order => (
                  <div key={order._id} className="bg-neutral-50 dark:bg-zinc-950 p-4 rounded-2xl border border-neutral-205 dark:border-zinc-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="text-xs space-y-1">
                      <p className="font-bold text-neutral-800 dark:text-neutral-200">Order #{order._id.slice(-6)}</p>
                      <p className="text-neutral-400">User: {order.user?.name} ({order.user?.email})</p>
                      <p className="text-neutral-500 font-medium">Pricing Total: ${order.pricing.totalPrice}</p>
                    </div>

                    <div className="flex items-center space-x-3 text-xs">
                      <span className="font-semibold text-neutral-400">Status:</span>
                      <select
                        value={order.orderStatus}
                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                        className="bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 rounded-lg py-1 px-2.5 font-bold text-purple-650"
                      >
                        <option value="Confirmed">Confirmed</option>
                        <option value="Packed">Packed</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Out for Delivery">Out for Delivery</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
