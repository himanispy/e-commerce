import React, { useState } from 'react';
import Badge from '../ui/Badge.jsx';
import { Search, Mail, Phone, Calendar } from 'lucide-react';

const RetailerCustomers = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  const customers = [
    { id: '1', name: 'Liam Neeson', email: 'liam@neeson.com', phone: '+1 555-0199', ordersCount: 12, totalSpent: 2450.00, joined: 'Jan 15, 2025', status: 'Active' },
    { id: '2', name: 'Emma Watson', email: 'emma@watson.co.uk', phone: '+44 20 7946 0958', ordersCount: 8, totalSpent: 1280.50, joined: 'Feb 20, 2025', status: 'Active' },
    { id: '3', name: 'John Doe', email: 'john.doe@gmail.com', phone: '+1 555-0143', ordersCount: 22, totalSpent: 6490.00, joined: 'Oct 02, 2024', status: 'Active' },
    { id: '4', name: 'Sophia Loren', email: 'sophia@loren.it', phone: '+39 06 6982', ordersCount: 3, totalSpent: 350.00, joined: 'May 12, 2026', status: 'Inactive' },
    { id: '5', name: 'Al Pacino', email: 'al@pacino.com', phone: '+1 555-0182', ordersCount: 15, totalSpent: 4120.00, joined: 'Aug 14, 2024', status: 'Active' },
  ];

  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <div className="flex items-center space-x-3 max-w-md">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            placeholder="Search customers by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white dark:bg-zinc-900 text-neutral-850 dark:text-neutral-100 placeholder-neutral-400 rounded-full py-2 pl-10 pr-4 text-sm border border-neutral-250 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
          />
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-850 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-neutral-50 dark:bg-zinc-950/50 text-neutral-450 dark:text-neutral-400 font-semibold border-b border-neutral-200 dark:border-zinc-850">
              <tr>
                <th className="py-4 px-5">Customer Name</th>
                <th className="py-4 px-4">Contact Info</th>
                <th className="py-4 px-4">Joined Date</th>
                <th className="py-4 px-4">Orders Placed</th>
                <th className="py-4 px-4">Total Spent</th>
                <th className="py-4 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-zinc-850/50">
              {filteredCustomers.map(customer => (
                <tr key={customer.id} className="hover:bg-neutral-50/50 dark:hover:bg-zinc-850/20 transition-colors">
                  <td className="py-4 px-5">
                    <div className="font-semibold text-neutral-800 dark:text-neutral-100">{customer.name}</div>
                  </td>
                  <td className="py-4 px-4 space-y-0.5">
                    <div className="flex items-center text-xs text-neutral-600 dark:text-neutral-355 space-x-1.5">
                      <Mail className="w-3.5 h-3.5 text-neutral-400" />
                      <span>{customer.email}</span>
                    </div>
                    <div className="flex items-center text-xs text-neutral-600 dark:text-neutral-355 space-x-1.5">
                      <Phone className="w-3.5 h-3.5 text-neutral-400" />
                      <span>{customer.phone}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-neutral-600 dark:text-neutral-350">
                    <div className="flex items-center space-x-1 text-xs">
                      <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                      <span>{customer.joined}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-bold text-neutral-800 dark:text-neutral-200">{customer.ordersCount} orders</td>
                  <td className="py-4 px-4 font-bold text-purple-650 dark:text-purple-400">${customer.totalSpent.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                  <td className="py-4 px-4">
                    <Badge variant={customer.status === 'Active' ? 'success' : 'default'}>
                      {customer.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RetailerCustomers;
