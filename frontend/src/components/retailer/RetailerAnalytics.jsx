import React from 'react';
import AreaChart from '../charts/AreaChart.jsx';
import BarChart from '../charts/BarChart.jsx';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card.jsx';
import { TrendingUp, Users, ArrowUpRight, DollarSign } from 'lucide-react';

const RetailerAnalytics = () => {
  const monthlyRevenue = [
    { name: 'Jan', value: 12000 },
    { name: 'Feb', value: 19000 },
    { name: 'Mar', value: 15000 },
    { name: 'Apr', value: 27000 },
    { name: 'May', value: 34000 },
    { name: 'Jun', value: 41200 },
  ];

  const salesByCategory = [
    { name: 'Electronics', value: 24000 },
    { name: 'Fashion', value: 18000 },
    { name: 'Beauty', value: 9500 },
    { name: 'Home', value: 14000 },
  ];

  const customerGrowth = [
    { name: 'Week 1', value: 420 },
    { name: 'Week 2', value: 580 },
    { name: 'Week 3', value: 710 },
    { name: 'Week 4', value: 982 },
  ];

  return (
    <div className="space-y-6">
      {/* Overview stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-neutral-450 dark:text-neutral-400 uppercase tracking-wider">Gross Sales</span>
              <h3 className="text-2xl font-bold">$65,500</h3>
            </div>
            <div className="p-3 bg-purple-550/10 text-purple-650 dark:text-purple-400 rounded-xl">
              <DollarSign className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-neutral-450 dark:text-neutral-400 uppercase tracking-wider">Customer Growth</span>
              <h3 className="text-2xl font-bold">+18.4%</h3>
            </div>
            <div className="p-3 bg-emerald-550/10 text-emerald-600 dark:text-emerald-400 rounded-xl">
              <Users className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-neutral-450 dark:text-neutral-400 uppercase tracking-wider">Avg Order Value</span>
              <h3 className="text-2xl font-bold">$78.50</h3>
            </div>
            <div className="p-3 bg-blue-550/10 text-blue-600 dark:text-blue-400 rounded-xl">
              <TrendingUp className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Sales Trend (H1 2026)</CardTitle>
          </CardHeader>
          <CardContent>
            <AreaChart data={monthlyRevenue} height={250} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sales by Department</CardTitle>
          </CardHeader>
          <CardContent>
            <BarChart data={salesByCategory} height={250} />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Customer Growth Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <AreaChart data={customerGrowth} height={250} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RetailerAnalytics;
