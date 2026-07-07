import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-neutral-900 text-neutral-300 dark:bg-zinc-950 border-t border-neutral-800 transition-colors mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              ShopSphere
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
              Your premium destination for fashion apparel, high fidelity electronics, and modern smart lifestyle gadgets. Optimized with interactive AI recommendations.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">
              Stay Connected
            </h4>
            <p className="text-xs text-neutral-400">
              Get the latest drop alerts, brand showcases, and exclusive newsletter vouchers.
            </p>
            <form className="flex max-w-sm" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Drop your email..."
                className="bg-neutral-800 text-white placeholder-neutral-500 rounded-l-xl px-4 py-2 text-xs focus:outline-none w-full border border-neutral-700"
              />
              <button className="bg-purple-650 hover:bg-purple-750 text-white rounded-r-xl px-4 text-xs font-bold transition-colors">
                Subscribe
              </button>
            </form>
          </div>
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">
              Developer & Partners
            </h4>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li><Link to="/retailer" className="hover:underline hover:text-purple-400">Retailer Hub Portal</Link></li>
              <li><a href="#" className="hover:underline">Privacy Policy</a></li>
              <li><a href="#" className="hover:underline">Terms of Service</a></li>
              <li><a href="#" className="hover:underline">Contact Center</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-neutral-800 pt-6 text-center text-[10px] text-neutral-500 font-medium">
          &copy; {new Date().getFullYear()} ShopSphere Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
