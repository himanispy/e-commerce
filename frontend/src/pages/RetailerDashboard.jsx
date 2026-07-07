import React, { useState } from 'react';
import RetailerOverview from '../components/retailer/RetailerOverview.jsx';
import RetailerInventory from '../components/retailer/RetailerInventory.jsx';
import RetailerOrders from '../components/retailer/RetailerOrders.jsx';
import RetailerAnalytics from '../components/retailer/RetailerAnalytics.jsx';
import RetailerCustomers from '../components/retailer/RetailerCustomers.jsx';
import RetailerNotifications from '../components/retailer/RetailerNotifications.jsx';
import RetailerSettings from '../components/retailer/RetailerSettings.jsx';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  BarChart3, 
  Users, 
  Bell, 
  Settings,
  Menu,
  X
} from 'lucide-react';

const RetailerDashboard = () => {
  const [activeTab, setActiveTab] = useState('Overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const menuItems = [
    { name: 'Overview', icon: LayoutDashboard },
    { name: 'Inventory', icon: Package },
    { name: 'Orders', icon: ShoppingCart },
    { name: 'Analytics', icon: BarChart3 },
    { name: 'Customers', icon: Users },
    { name: 'Notifications', icon: Bell },
    { name: 'Settings', icon: Settings },
  ];

  const renderActiveSection = () => {
    switch (activeTab) {
      case 'Overview':
        return <RetailerOverview />;
      case 'Inventory':
        return <RetailerInventory />;
      case 'Orders':
        return <RetailerOrders />;
      case 'Analytics':
        return <RetailerAnalytics />;
      case 'Customers':
        return <RetailerCustomers />;
      case 'Notifications':
        return <RetailerNotifications />;
      case 'Settings':
        return <RetailerSettings />;
      default:
        return <RetailerOverview />;
    }
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-80px)] -mx-4 -my-6 bg-neutral-50 dark:bg-zinc-950 transition-colors">
      
      {/* Mobile Top bar */}
      <div className="lg:hidden flex items-center justify-between px-6 py-4 bg-white dark:bg-zinc-900 border-b border-neutral-200 dark:border-zinc-850">
        <div className="flex items-center space-x-2">
          <span className="font-bold text-lg bg-gradient-to-r from-purple-600 to-indigo-500 bg-clip-text text-transparent">Retailer Hub</span>
          <span className="text-[10px] bg-purple-100 dark:bg-purple-950 text-purple-750 dark:text-purple-300 font-bold px-2 py-0.5 rounded-full">Seller</span>
        </div>
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-1.5 hover:bg-neutral-100 dark:hover:bg-zinc-800 rounded-full text-neutral-600 dark:text-neutral-300"
        >
          {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-white dark:bg-zinc-900 border-r border-neutral-200 dark:border-zinc-850 p-6 flex flex-col justify-between transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:w-72 lg:h-auto
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="space-y-8">
          {/* Logo block */}
          <div className="hidden lg:flex items-center space-x-2">
            <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-indigo-500 bg-clip-text text-transparent tracking-tight">Retailer Portal</span>
            <span className="text-[9px] bg-purple-100 dark:bg-purple-950 text-purple-750 dark:text-purple-300 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Hub</span>
          </div>

          {/* Menu */}
          <nav className="space-y-1">
            {menuItems.map(item => {
              const IconComp = item.icon;
              const isActive = activeTab === item.name;
              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setActiveTab(item.name);
                    setIsSidebarOpen(false);
                  }}
                  className={`w-full flex items-center space-x-3.5 px-4.5 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                    isActive 
                      ? 'bg-purple-600 text-white shadow-md shadow-purple-500/25' 
                      : 'text-neutral-550 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-zinc-850 hover:text-neutral-900 dark:hover:text-neutral-50'
                  }`}
                >
                  <IconComp className="w-5 h-5" />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* User identity card */}
        <div className="pt-6 border-t border-neutral-100 dark:border-zinc-850 flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-purple-550/20 text-purple-650 flex items-center justify-center font-bold">
            RH
          </div>
          <div>
            <h4 className="text-xs font-bold text-neutral-850 dark:text-neutral-100">Retailer Hub</h4>
            <p className="text-[10px] text-neutral-450 dark:text-neutral-400">partner@shopsphere.com</p>
          </div>
        </div>
      </aside>

      {/* Background overlay for mobile menu drawer */}
      {isSidebarOpen && (
        <div 
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/35 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Main Content Area */}
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-neutral-200 dark:border-zinc-855">
          <div className="space-y-1">
            <h1 className="text-2xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-50">
              {activeTab} Dashboard
            </h1>
            <p className="text-xs text-neutral-450 dark:text-neutral-400 font-medium">
              Manage your inventory, inspect user orders, and analyze metrics.
            </p>
          </div>
          
          <span className="hidden sm:inline-block text-xs font-bold bg-neutral-200/50 dark:bg-zinc-850 text-neutral-600 dark:text-neutral-300 px-3 py-1.5 rounded-full">
            June 20, 2026
          </span>
        </div>

        {/* Dynamic section injection */}
        <div className="animate-fade-in">
          {renderActiveSection()}
        </div>
      </main>

    </div>
  );
};

export default RetailerDashboard;
