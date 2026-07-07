import React, { useState } from 'react';
import Button from '../ui/Button.jsx';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card.jsx';
import { Settings, Save, ShieldAlert, Building, BellRing } from 'lucide-react';

const RetailerSettings = () => {
  const [storeName, setStoreName] = useState('ShopSphere Partner Hub');
  const [contactEmail, setContactEmail] = useState('partner@shopsphere.com');
  const [currency, setCurrency] = useState('USD');
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    alert('Settings successfully updated! (Simulated)');
  };

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-2xl">
      <Card>
        <CardHeader className="flex flex-row items-center space-x-2.5 space-y-0">
          <Building className="w-5 h-5 text-purple-600" />
          <CardTitle>Business Identity Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-neutral-450 dark:text-neutral-400">Merchant Store Name</label>
            <input
              type="text"
              value={storeName}
              onChange={(e) => setStoreName(e.target.value)}
              className="w-full bg-neutral-50 dark:bg-zinc-850 text-neutral-850 dark:text-neutral-100 placeholder-neutral-400 rounded-xl py-2 px-4 text-sm border border-neutral-250 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-neutral-450 dark:text-neutral-400">Contact Email Address</label>
            <input
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              className="w-full bg-neutral-50 dark:bg-zinc-850 text-neutral-850 dark:text-neutral-100 placeholder-neutral-400 rounded-xl py-2 px-4 text-sm border border-neutral-250 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-neutral-450 dark:text-neutral-400">Preferred Payout Currency</label>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full bg-neutral-50 dark:bg-zinc-850 text-neutral-850 dark:text-neutral-100 placeholder-neutral-400 rounded-xl py-2 px-4 text-sm border border-neutral-250 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
            >
              <option value="USD">US Dollar ($)</option>
              <option value="EUR">Euro (€)</option>
              <option value="GBP">British Pound (£)</option>
              <option value="INR">Indian Rupee (₹)</option>
            </select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center space-x-2.5 space-y-0">
          <BellRing className="w-5 h-5 text-purple-600" />
          <CardTitle>Notification Preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <h4 className="text-sm font-semibold text-neutral-800 dark:text-neutral-100">Send Email Notifications</h4>
              <p className="text-xs text-neutral-400">Receive summaries on stock updates and transactions.</p>
            </div>
            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={(e) => setEmailAlerts(e.target.checked)}
              className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500 border-neutral-300 dark:border-zinc-800 bg-neutral-100 dark:bg-zinc-850"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <h4 className="text-sm font-semibold text-neutral-800 dark:text-neutral-100">Send SMS Security Alerts</h4>
              <p className="text-xs text-neutral-400">Receive texts on critical security status alerts.</p>
            </div>
            <input
              type="checkbox"
              checked={smsAlerts}
              onChange={(e) => setSmsAlerts(e.target.checked)}
              className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500 border-neutral-300 dark:border-zinc-800 bg-neutral-100 dark:bg-zinc-850"
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button variant="primary" size="md" className="flex items-center space-x-1.5 shadow-lg">
          <Save className="w-4 h-4" />
          <span>Save Preferences</span>
        </Button>
      </div>
    </form>
  );
};

export default RetailerSettings;
