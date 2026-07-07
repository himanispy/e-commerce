import React, { useState } from 'react';
import Button from '../ui/Button.jsx';
import { Bell, ShoppingBag, Package, DollarSign, Check } from 'lucide-react';

const RetailerNotifications = () => {
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'New order received', description: 'Order ORD-8942 placed by Liam Neeson ($299.99)', type: 'order', time: '10 mins ago', read: false },
    { id: 2, title: 'Critical Stock Level Warning', description: 'Premium Leather Smart Wallet is down to 1 item left in stock.', type: 'stock', time: '2 hours ago', read: false },
    { id: 3, title: 'Payout successfully processed', description: 'Weekly payout of $14,230.00 transfer completed.', type: 'payment', time: '1 day ago', read: true },
    { id: 4, title: 'Product review submitted', description: 'User Jane Doe gave 5 stars on Ergonomic Standing Office Desk.', type: 'feedback', time: '3 days ago', read: true }
  ]);

  const handleMarkAsRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const getIcon = (type) => {
    switch (type) {
      case 'order':
        return <ShoppingBag className="w-5 h-5 text-purple-600" />;
      case 'stock':
        return <Package className="w-5 h-5 text-amber-500" />;
      case 'payment':
        return <DollarSign className="w-5 h-5 text-emerald-600" />;
      default:
        return <Bell className="w-5 h-5 text-blue-500" />;
    }
  };

  const getBgColor = (type) => {
    switch (type) {
      case 'order':
        return 'bg-purple-50 dark:bg-purple-950/20';
      case 'stock':
        return 'bg-amber-50 dark:bg-amber-950/20';
      case 'payment':
        return 'bg-emerald-50 dark:bg-emerald-950/20';
      default:
        return 'bg-blue-50 dark:bg-blue-950/20';
    }
  };

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Actions Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-neutral-850 dark:text-neutral-100 text-lg">Notifications History</h3>
        {notifications.some(n => !n.read) && (
          <Button variant="secondary" size="sm" onClick={handleMarkAllAsRead} className="text-xs font-semibold py-1.5 flex items-center space-x-1">
            <Check className="w-3.5 h-3.5" />
            <span>Mark all as read</span>
          </Button>
        )}
      </div>

      {/* Notifications List */}
      <div className="space-y-4">
        {notifications.map(item => (
          <div
            key={item.id}
            className={`p-4 border rounded-2xl flex items-start justify-between transition-all duration-300 ${
              item.read 
                ? 'bg-white dark:bg-zinc-900 border-neutral-200 dark:border-zinc-850 opacity-75' 
                : 'bg-white dark:bg-zinc-900/80 border-purple-200 dark:border-purple-900/30 ring-1 ring-purple-100 dark:ring-purple-950/20'
            }`}
          >
            <div className="flex items-start space-x-4">
              <div className={`p-3 rounded-2xl ${getBgColor(item.type)}`}>
                {getIcon(item.type)}
              </div>
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <h4 className="font-semibold text-neutral-850 dark:text-neutral-105 text-sm">{item.title}</h4>
                  {!item.read && <span className="w-2 h-2 rounded-full bg-purple-600 animate-pulse" />}
                </div>
                <p className="text-xs text-neutral-450 dark:text-neutral-400">{item.description}</p>
                <span className="text-[10px] text-neutral-400 font-medium inline-block">{item.time}</span>
              </div>
            </div>
            
            {!item.read && (
              <button
                onClick={() => handleMarkAsRead(item.id)}
                className="text-xs font-bold text-purple-650 hover:text-purple-700 bg-purple-50 dark:bg-purple-950/30 p-1.5 rounded-full"
                title="Mark as read"
              >
                <Check className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default RetailerNotifications;
