import React from 'react';
import MetricWidget from '../widgets/MetricWidget.jsx';
import AreaChart from '../charts/AreaChart.jsx';
import BarChart from '../charts/BarChart.jsx';
import Badge from '../ui/Badge.jsx';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card.jsx';
import { DollarSign, ShoppingCart, Percent, ShieldCheck, AlertTriangle } from 'lucide-react';

const RetailerOverview = () => {
  // Mock data for graphs
  const revenueData = [
    { name: 'Jan', value: 12000 },
    { name: 'Feb', value: 19000 },
    { name: 'Mar', value: 15000 },
    { name: 'Apr', value: 27000 },
    { name: 'May', value: 34000 },
    { name: 'Jun', value: 41000 },
  ];

  const salesData = [
    { name: 'Electronics', value: 24000 },
    { name: 'Fashion', value: 18000 },
    { name: 'Beauty', value: 9500 },
    { name: 'Home', value: 14000 },
  ];

  const recentOrders = [
    { id: 'ORD-8942', customer: 'Liam Neeson', date: 'June 20, 2026', total: 299.99, status: 'Shipped' },
    { id: 'ORD-8941', customer: 'Emma Watson', date: 'June 19, 2026', total: 89.50, status: 'Pending' },
    { id: 'ORD-8940', customer: 'John Doe', date: 'June 18, 2026', total: 1120.00, status: 'Completed' },
    { id: 'ORD-8939', customer: 'Sophia Loren', date: 'June 17, 2026', total: 45.00, status: 'Cancelled' },
  ];

  const lowStockProducts = [
    { name: 'Wireless Noise-Cancelling Headphones', sku: 'WNC-HD-09', stock: 3 },
    { name: 'Premium Leather Smart Wallet', sku: 'PLSW-WT-45', stock: 1 },
    { name: 'Ergonomic Standing Office Desk', sku: 'ESOD-DK-12', stock: 5 },
  ];

  return (
    <div className="space-y-6">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricWidget
          title="Total Revenue"
          value="$41,200"
          change={12.5}
          isPositive={true}
          icon={DollarSign}
        />
        <MetricWidget
          title="Orders Completed"
          value="1,248"
          change={8.3}
          isPositive={true}
          icon={ShoppingCart}
        />
        <MetricWidget
          title="Conversion Rate"
          value="3.24%"
          change={-1.2}
          isPositive={false}
          icon={Percent}
        />
        <MetricWidget
          title="Active Customers"
          value="982"
          change={18.4}
          isPositive={true}
          icon={ShieldCheck}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Revenue Analytics</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <AreaChart data={revenueData} height={230} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sales by Category</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <BarChart data={salesData} height={230} />
          </CardContent>
        </Card>
      </div>

      {/* Bottom Info Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Customer Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-neutral-100 dark:border-zinc-800 text-neutral-450 dark:text-neutral-400 font-medium">
                    <th className="pb-3">Order ID</th>
                    <th className="pb-3">Customer</th>
                    <th className="pb-3">Total</th>
                    <th className="pb-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100/50 dark:divide-zinc-800/50">
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="text-neutral-850 dark:text-neutral-200">
                      <td className="py-3 font-semibold text-purple-650 dark:text-purple-400">{order.id}</td>
                      <td className="py-3">{order.customer}</td>
                      <td className="py-3 font-semibold">${order.total.toFixed(2)}</td>
                      <td className="py-3">
                        <Badge
                          variant={
                            order.status === 'Completed' || order.status === 'Shipped'
                              ? 'success'
                              : order.status === 'Pending'
                              ? 'warning'
                              : 'danger'
                          }
                        >
                          {order.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Low Stock Alerts */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle>Critical Stock Alerts</CardTitle>
            <AlertTriangle className="w-5 h-5 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {lowStockProducts.map((prod, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3.5 bg-amber-50/50 dark:bg-amber-950/10 border border-amber-200/50 dark:border-amber-900/20 rounded-xl"
                >
                  <div className="space-y-0.5">
                    <h4 className="font-semibold text-neutral-850 dark:text-neutral-200 text-sm line-clamp-1">
                      {prod.name}
                    </h4>
                    <p className="text-xs text-neutral-450 dark:text-neutral-400 font-medium">
                      SKU: {prod.sku}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-red-650 dark:text-red-400">
                      {prod.stock} left
                    </span>
                    <p className="text-[10px] text-neutral-450 dark:text-neutral-400">Low stock indicator</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RetailerOverview;
