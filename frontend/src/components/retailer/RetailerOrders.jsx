import React, { useState } from 'react';
import Badge from '../ui/Badge.jsx';
import Button from '../ui/Button.jsx';
import { Search, Eye, X, Calendar, User, MapPin, DollarSign, Clock } from 'lucide-react';

const RetailerOrders = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orders, setOrders] = useState([
    {
      _id: 'ORD-8942',
      customerName: 'Liam Neeson',
      email: 'liam@neeson.com',
      createdAt: '2026-06-20',
      totalPrice: 299.99,
      isPaid: true,
      isDelivered: false,
      status: 'Shipped',
      shippingAddress: '123 Action Way, Hollywood, CA 90210',
      items: [
        { title: 'Wireless Noise-Cancelling Headphones', quantity: 1, price: 299.99 }
      ]
    },
    {
      _id: 'ORD-8941',
      customerName: 'Emma Watson',
      email: 'emma@watson.co.uk',
      createdAt: '2026-06-19',
      totalPrice: 89.50,
      isPaid: true,
      isDelivered: false,
      status: 'Pending',
      shippingAddress: '45 Library Lane, Oxford, UK',
      items: [
        { title: 'Premium Leather Smart Wallet', quantity: 1, price: 89.50 }
      ]
    },
    {
      _id: 'ORD-8940',
      customerName: 'John Doe',
      email: 'john.doe@gmail.com',
      createdAt: '2026-06-18',
      totalPrice: 1120.00,
      isPaid: true,
      isDelivered: true,
      status: 'Completed',
      shippingAddress: '789 Main St, New York, NY 10001',
      items: [
        { title: 'Ergonomic Standing Office Desk', quantity: 2, price: 560.00 }
      ]
    },
    {
      _id: 'ORD-8939',
      customerName: 'Sophia Loren',
      email: 'sophia@loren.it',
      createdAt: '2026-06-17',
      totalPrice: 45.00,
      isPaid: false,
      isDelivered: false,
      status: 'Cancelled',
      shippingAddress: '12 Via Roma, Rome, Italy',
      items: [
        { title: 'Matte Liquid Lipstick Set', quantity: 1, price: 45.00 }
      ]
    }
  ]);

  const handleUpdateStatus = (orderId, newStatus) => {
    setOrders(orders.map(o => o._id === orderId ? { ...o, status: newStatus } : o));
    if (selectedOrder && selectedOrder._id === orderId) {
      setSelectedOrder({ ...selectedOrder, status: newStatus });
    }
  };

  const filteredOrders = orders.filter(o =>
    o._id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    o.customerName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 relative">
      {/* Search Header */}
      <div className="flex items-center space-x-3 max-w-md">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            placeholder="Search orders by ID or customer..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white dark:bg-zinc-900 text-neutral-850 dark:text-neutral-100 placeholder-neutral-400 rounded-full py-2 pl-10 pr-4 text-sm border border-neutral-250 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
          />
        </div>
      </div>

      {/* Orders Grid/Table Layout */}
      <div className="bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-850 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-neutral-50 dark:bg-zinc-950/50 text-neutral-450 dark:text-neutral-400 font-semibold border-b border-neutral-200 dark:border-zinc-850">
              <tr>
                <th className="py-4 px-5">Order ID</th>
                <th className="py-4 px-4">Date</th>
                <th className="py-4 px-4">Customer</th>
                <th className="py-4 px-4">Total</th>
                <th className="py-4 px-4">Payment</th>
                <th className="py-4 px-4">Status</th>
                <th className="py-4 px-4 text-right font-semibold">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-zinc-850/50">
              {filteredOrders.map(order => (
                <tr key={order._id} className="hover:bg-neutral-50/50 dark:hover:bg-zinc-850/20 transition-colors">
                  <td className="py-4 px-5 font-bold text-purple-650 dark:text-purple-400">{order._id}</td>
                  <td className="py-4 px-4 text-neutral-600 dark:text-neutral-350">{order.createdAt}</td>
                  <td className="py-4 px-4">
                    <div className="font-semibold text-neutral-800 dark:text-neutral-150">{order.customerName}</div>
                    <div className="text-xs text-neutral-400">{order.email}</div>
                  </td>
                  <td className="py-4 px-4 font-bold text-neutral-900 dark:text-neutral-50">${order.totalPrice.toFixed(2)}</td>
                  <td className="py-4 px-4">
                    <Badge variant={order.isPaid ? 'success' : 'danger'}>
                      {order.isPaid ? 'Paid' : 'Unpaid'}
                    </Badge>
                  </td>
                  <td className="py-4 px-4">
                    <Badge variant={order.status === 'Completed' ? 'success' : order.status === 'Pending' ? 'warning' : order.status === 'Shipped' ? 'info' : 'danger'}>
                      {order.status}
                    </Badge>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <Button variant="outline" size="sm" onClick={() => setSelectedOrder(order)} className="p-1 px-3.5 text-xs font-semibold">
                      <Eye className="w-3.5 h-3.5 inline mr-1" /> View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Details Side-Drawer Dialog */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex justify-end transition-all duration-300">
          <div className="w-full max-w-md bg-white dark:bg-zinc-900 h-full p-6 shadow-2xl overflow-y-auto flex flex-col justify-between border-l border-neutral-200 dark:border-zinc-800 animate-slide-left">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-neutral-200 dark:border-zinc-800">
                <div>
                  <h3 className="text-lg font-bold text-neutral-850 dark:text-neutral-100">Order Details</h3>
                  <span className="text-sm font-bold text-purple-600">{selectedOrder._id}</span>
                </div>
                <button onClick={() => setSelectedOrder(null)} className="p-1.5 hover:bg-neutral-100 dark:hover:bg-zinc-800 rounded-full">
                  <X className="w-5 h-5 text-neutral-400" />
                </button>
              </div>

              {/* Order Info */}
              <div className="mt-6 space-y-5">
                {/* Details Section */}
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-neutral-600 dark:text-neutral-350 space-x-2">
                    <Calendar className="w-4 h-4 text-neutral-400" />
                    <span>Ordered on {selectedOrder.createdAt}</span>
                  </div>
                  <div className="flex items-center text-sm text-neutral-600 dark:text-neutral-350 space-x-2">
                    <User className="w-4 h-4 text-neutral-400" />
                    <span>Customer: {selectedOrder.customerName} ({selectedOrder.email})</span>
                  </div>
                  <div className="flex items-center text-sm text-neutral-600 dark:text-neutral-350 space-x-2">
                    <MapPin className="w-4 h-4 text-neutral-400" />
                    <span>Ship to: {selectedOrder.shippingAddress}</span>
                  </div>
                </div>

                <hr className="border-neutral-200 dark:border-zinc-800" />

                {/* Items List */}
                <div className="space-y-3">
                  <h4 className="font-bold text-sm text-neutral-800 dark:text-neutral-200">Products Ordered</h4>
                  {selectedOrder.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center bg-neutral-50 dark:bg-zinc-850/50 p-3 rounded-xl">
                      <div>
                        <div className="font-semibold text-xs text-neutral-800 dark:text-neutral-200">{item.title}</div>
                        <div className="text-[10px] text-neutral-400">Qty: {item.quantity} @ ${item.price}</div>
                      </div>
                      <span className="font-bold text-xs">${(item.quantity * item.price).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <hr className="border-neutral-200 dark:border-zinc-800" />

                {/* Pricing / Payments */}
                <div className="flex justify-between items-center text-sm">
                  <span className="font-medium text-neutral-500">Grand Total:</span>
                  <span className="font-bold text-lg text-neutral-900 dark:text-neutral-55">${selectedOrder.totalPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Actions Footer */}
            <div className="mt-8 pt-4 border-t border-neutral-200 dark:border-zinc-800 space-y-3">
              <h4 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Update Order Status</h4>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant={selectedOrder.status === 'Pending' ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => handleUpdateStatus(selectedOrder._id, 'Pending')}
                  className="py-1 text-xs"
                >
                  Pending
                </Button>
                <Button
                  variant={selectedOrder.status === 'Shipped' ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => handleUpdateStatus(selectedOrder._id, 'Shipped')}
                  className="py-1 text-xs"
                >
                  Shipped
                </Button>
                <Button
                  variant={selectedOrder.status === 'Completed' ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => handleUpdateStatus(selectedOrder._id, 'Completed')}
                  className="py-1 text-xs"
                >
                  Complete
                </Button>
                <Button
                  variant={selectedOrder.status === 'Cancelled' ? 'danger' : 'outline'}
                  size="sm"
                  onClick={() => handleUpdateStatus(selectedOrder._id, 'Cancelled')}
                  className="py-1 text-xs"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RetailerOrders;
