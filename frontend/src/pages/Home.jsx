import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowRight, ShoppingCart, Star, Sparkles, ShieldCheck, Truck, Headphones, RotateCcw, MessageSquare, Quote, Heart, Award, Copy, Check } from 'lucide-react';
import SkeletonCard from '../components/common/SkeletonCard.jsx';
import Button from '../components/ui/Button.jsx';
import { Card, CardContent } from '../components/ui/Card.jsx';

export const Home = () => {
  const [newArrivals, setNewArrivals] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copiedCoupon, setCopiedCoupon] = useState(false);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const productRes = await axios.get('/api/products?limit=8');
        const categoryRes = await axios.get('/api/products/categories');

        if (productRes.data?.success) {
          const allProducts = productRes.data.data || [];
          setNewArrivals(allProducts.slice(0, 4));
          setBestSellers(allProducts.slice(4, 8));
        }

        if (categoryRes.data?.success) {
          setCategories(categoryRes.data.data);
        }
      } catch (err) {
        console.error('Error fetching home page data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchHomeData();
  }, []);

  const brands = [
    { name: 'Apple', logo: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=120&auto=format&fit=crop&q=60' },
    { name: 'Nike', logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=60' },
    { name: 'Sony', logo: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=120&auto=format&fit=crop&q=60' },
    { name: 'Samsung', logo: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=120&auto=format&fit=crop&q=60' },
  ];

  return (
    <div className="space-y-16 pb-16">
      
      {/* Premium Hero Section */}
      <section className="relative overflow-hidden bg-neutral-950 text-white rounded-3xl mx-2 sm:mx-4 my-6 py-16 lg:py-24 px-6 sm:px-12 min-h-[550px] flex items-center">
        {/* Dot pattern overlay */}
        <div className="absolute inset-0 opacity-[0.12] -z-10" style={{ backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.25) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        {/* Dynamic Gradient Backgrounds */}
        <div className="absolute inset-0 bg-gradient-to-tr from-purple-950/95 via-indigo-950/90 to-neutral-950 opacity-98 -z-20" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-650 rounded-full blur-[120px] opacity-25" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-pink-500 rounded-full blur-[120px] opacity-15" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full relative z-10">
          {/* Hero left text */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center space-x-2 bg-purple-500/10 text-purple-300 border border-purple-500/25 px-3.5 py-1 rounded-full text-xs font-semibold animate-pulse-glow">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>Modern Premium Shopping Hub</span>
            </div>
            
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.1]">
              Curated Products <br />
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
                Tailored For You
              </span>
            </h1>
            
            <p className="text-neutral-355 text-sm sm:text-base max-w-lg leading-relaxed font-medium">
              Discover cutting-edge gadgets, high-end fashion, and everyday essentials with our next-generation digital catalog.
            </p>
            
            <div className="pt-2 flex flex-wrap gap-3">
              <Link to="/products">
                <Button variant="primary" size="lg" className="flex items-center space-x-2 shadow-lg shadow-purple-500/20 hover-lift">
                  <span>Explore Catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/retailer">
                <Button variant="outline" size="lg" className="border-white/10 hover:border-white/20 text-white bg-white/5 hover:bg-white/10 backdrop-blur-md hover-lift">
                  <span>Seller Portal</span>
                </Button>
              </Link>
            </div>
          </div>

          {/* Hero right: Interactive SaaS dashboard preview */}
          <div className="lg:col-span-5 hidden lg:flex flex-col space-y-4 relative w-full items-center justify-center p-4">
            {/* Glow backing */}
            <div className="absolute inset-0 bg-purple-500/10 blur-[80px] rounded-full" />
            
            {/* Dashboard Mockup card */}
            <div className="glass bg-neutral-900/60 border border-white/10 p-5 rounded-2xl w-full max-w-[360px] shadow-2xl relative overflow-hidden backdrop-blur-xl animate-fade-in hover-lift">
              {/* Shine overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 via-transparent to-indigo-500/10 pointer-events-none" />
              
              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[9px] font-extrabold tracking-widest text-neutral-300 uppercase">Live Analytics</span>
                </div>
                <span className="text-[9px] bg-purple-550/30 text-purple-305 border border-purple-500/40 px-2 py-0.5 rounded-full font-bold">
                  v2.8
                </span>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="p-3 bg-white/5 border border-white/5 rounded-xl space-y-1">
                  <span className="text-[8px] text-neutral-450 font-bold uppercase tracking-wider block">Daily Revenue</span>
                  <span className="text-sm font-black text-white">$4,850.20</span>
                  <span className="text-[8px] text-emerald-450 font-bold block">+18.2% today</span>
                </div>
                <div className="p-3 bg-white/5 border border-white/5 rounded-xl space-y-1">
                  <span className="text-[8px] text-neutral-450 font-bold uppercase tracking-wider block">Active Users</span>
                  <span className="text-sm font-black text-white">1,248</span>
                  <span className="text-[8px] text-indigo-400 font-bold block">154 in cart</span>
                </div>
              </div>

              {/* Charts visual bar graph */}
              <div className="space-y-2 mb-4">
                <span className="text-[8px] text-neutral-450 uppercase font-bold tracking-wider block">Demographics Growth</span>
                <div className="h-14 flex items-end justify-between gap-1.5 pt-2">
                  {[35, 20, 50, 28, 70, 42, 90, 55, 78].map((val, idx) => (
                    <div 
                      key={idx} 
                      className="flex-1 bg-gradient-to-t from-purple-600 via-pink-505 to-indigo-500 rounded-xs" 
                      style={{ height: `${val}%` }} 
                    />
                  ))}
                </div>
              </div>

              {/* Activity listing */}
              <div className="space-y-2 text-[10px]">
                <div className="p-2.5 bg-neutral-950/80 border border-white/5 rounded-xl flex items-center justify-between">
                  <div className="flex items-center space-x-2 truncate">
                    <div className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-305 flex items-center justify-center font-bold text-[8px]">
                      AS
                    </div>
                    <span className="text-neutral-205 truncate font-semibold">SonicSphere Audio...</span>
                  </div>
                  <span className="text-purple-305 font-bold shrink-0">$120.00</span>
                </div>
              </div>
            </div>

            {/* Floating widget card */}
            <div className="absolute -bottom-4 -left-4 glass bg-neutral-900/60 border border-white/10 p-3 rounded-xl shadow-xl flex items-center space-x-3 max-w-[210px] animate-float">
              <div className="p-2.5 bg-pink-505/20 rounded-lg text-pink-400">
                <ShoppingCart className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[8px] text-neutral-400 uppercase tracking-widest block font-bold">Conversion Rate</span>
                <span className="text-xs font-black text-white">4.2% (+1.5%)</span>
              </div>
            </div>
            
            {/* AI badge */}
            <div className="absolute -top-2 -right-2 glass bg-neutral-900/60 border border-white/10 p-2.5 rounded-xl shadow-xl flex items-center space-x-2 animate-float stagger-2">
              <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
              <span className="text-[8px] font-extrabold text-neutral-250 uppercase tracking-widest">AI Catalog Engine</span>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Features Showcase */}
      <section className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { icon: Truck, title: 'Free Delivery', desc: 'On orders over $50' },
          { icon: RotateCcw, title: 'Easy Returns', desc: '30-day return policy' },
          { icon: ShieldCheck, title: 'Secure Payment', desc: 'Fully encrypted checkout' },
          { icon: Headphones, title: '24/7 Support', desc: 'Prompt customer assistance' },
        ].map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <div key={idx} className="flex flex-col items-center text-center p-5 bg-white dark:bg-zinc-900 border border-neutral-200/80 dark:border-zinc-850/80 rounded-2xl shadow-card hover-lift hover:shadow-premium transition-all duration-200">
              <div className="p-3 bg-purple-50 dark:bg-zinc-850 text-purple-655 dark:text-purple-450 rounded-full mb-3 shadow-xs">
                <Icon className="w-5 h-5" />
              </div>
              <h4 className="font-extrabold text-sm text-neutral-800 dark:text-neutral-100">{feat.title}</h4>
              <p className="text-xs text-neutral-450 dark:text-neutral-400 mt-1">{feat.desc}</p>
            </div>
          );
        })}
      </section>

      {/* Stats Counter Section */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="glass-card bg-neutral-900/50 border border-neutral-200 dark:border-zinc-850 p-8 rounded-3xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-indigo-500/5 pointer-events-none" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center relative z-10">
            {[
              { value: '99.9%', label: 'Delivery Accuracy', desc: 'Secure packaging & fast routes' },
              { value: '50k+', label: 'Happy Customers', desc: 'Five-star reviews worldwide' },
              { value: '15k+', label: 'AI Assist Inquiries', desc: 'Instant catalog translations' },
              { value: '120+', label: 'Partner Brands', desc: 'Premium verified providers' },
            ].map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <span className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-purple-500 via-pink-505 to-indigo-505 bg-clip-text text-transparent block">
                  {stat.value}
                </span>
                <h4 className="font-extrabold text-sm text-neutral-800 dark:text-neutral-200">{stat.label}</h4>
                <p className="text-[10px] text-neutral-450 dark:text-neutral-400">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 mb-6">
          Shop by Category
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {categories.length > 0 ? (
            categories.map(cat => (
              <Link
                to={`/products?category=${cat._id}`}
                key={cat._id}
                className="group relative overflow-hidden rounded-2xl h-36 bg-neutral-100 dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-850 flex items-center justify-center p-4 transition-all duration-300 hover-lift shadow-card"
              >
                {cat.image ? (
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-105 transition-all duration-350"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-700/20 to-indigo-800/20 group-hover:opacity-80 transition-opacity" />
                )}
                <div className="absolute inset-0 bg-neutral-955/40 group-hover:bg-neutral-950/50 transition-colors" />
                <span className="relative z-10 text-white font-bold text-base tracking-wide border-b border-transparent group-hover:border-white transition-all pb-0.5">
                  {cat.name}
                </span>
              </Link>
            ))
          ) : (
            ['Electronics', 'Fashion', 'Beauty', 'Home'].map(name => (
              <div
                key={name}
                className="h-36 bg-neutral-100 dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 rounded-2xl flex items-center justify-center font-bold text-neutral-450 hover-lift shadow-xs"
              >
                {name}
              </div>
            ))
          )}
        </div>
      </section>

      {/* Special Offer Banner */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="relative overflow-hidden bg-gradient-to-r from-purple-900 via-indigo-950 to-neutral-950 text-white rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl border border-white/5">
          <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.25) 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
          <div className="space-y-3 relative z-10 text-center md:text-left">
            <span className="bg-pink-500/20 text-pink-300 border border-pink-500/30 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider inline-block">
              Limited Season Deal
            </span>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
              SphereSummer Sale: <span className="bg-gradient-to-r from-pink-400 to-amber-400 bg-clip-text text-transparent">Get 25% Off Storewide</span>
            </h3>
            <p className="text-neutral-350 text-xs sm:text-sm max-w-xl font-medium">
              Elevate your workspace, upgrade your accessories, and refresh your wardrobe today. Use coupon code at checkout.
            </p>
          </div>
          
          <div className="flex flex-col items-center shrink-0 relative z-10 w-full md:w-auto">
            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center space-x-3 backdrop-blur-md w-full md:w-[260px] justify-between">
              <div>
                <span className="text-[8px] text-neutral-450 uppercase tracking-widest block font-bold">Promo Coupon</span>
                <span className="text-sm font-black text-white font-mono uppercase tracking-wider">SPHERE25</span>
              </div>
              <button
                onClick={() => {
                  navigator.clipboard.writeText('SPHERE25');
                  setCopiedCoupon(true);
                  setTimeout(() => setCopiedCoupon(false), 2000);
                }}
                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-xl transition-all active:scale-95 flex items-center space-x-1.5 text-xs font-bold shrink-0"
              >
                {copiedCoupon ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Products / New Arrivals */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-550">
            New Arrivals
          </h2>
          <Link to="/products" className="text-sm font-bold text-purple-650 hover:text-purple-750 flex items-center space-x-1">
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {newArrivals.map(prod => (
              <Card
                key={prod._id}
                className="group flex flex-col justify-between hover:shadow-md transition-shadow duration-300"
              >
                <Link to={`/products/${prod._id}`}>
                  <div className="h-56 overflow-hidden bg-neutral-50 dark:bg-zinc-850 relative">
                    <img
                      src={prod.images?.[0] || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80'}
                      alt={prod.title || 'Product'}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80'; }}
                    />
                    {prod.discountPrice > 0 && (
                      <span className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                        Sale
                      </span>
                    )}
                  </div>
                </Link>
                <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <h3 className="font-semibold text-neutral-805 dark:text-neutral-200 line-clamp-1 group-hover:text-purple-650 transition-colors">
                      {prod.title}
                    </h3>
                    <p className="text-xs text-neutral-450">{prod.brand}</p>
                    <div className="flex items-center space-x-1.5 text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span className="text-xs font-bold text-neutral-800 dark:text-neutral-200">{prod.ratings?.toFixed(1) ?? '0.0'}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-neutral-100 dark:border-zinc-850/50">
                    <span className="font-bold text-base text-neutral-900 dark:text-neutral-100">${prod.price}</span>
                    <Link
                      to={`/products/${prod._id}`}
                      className="bg-neutral-100 hover:bg-purple-605 hover:text-white dark:bg-zinc-850 text-neutral-700 dark:text-neutral-300 p-2 rounded-xl transition-all hover:scale-105"
                    >
                      <ShoppingCart className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Interactive AI Chat Assistant Showcase Banner */}
      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-6">
        <div className="lg:col-span-6 space-y-6 text-left">
          <div className="inline-flex items-center space-x-2 bg-purple-500/10 text-purple-650 dark:text-purple-305 border border-purple-250 dark:border-purple-900/30 px-3.5 py-1 rounded-full text-xs font-semibold animate-pulse-glow">
            <Sparkles className="w-3.5 h-3.5 text-purple-505" />
            <span>AI Guided Shopping Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-neutral-900 dark:text-neutral-50 tracking-tight leading-tight">
            Meet Your Dedicated <br />
            <span className="bg-gradient-to-r from-purple-600 via-pink-655 to-indigo-655 bg-clip-text text-transparent">AI Shopping Companion</span>
          </h2>
          <p className="text-neutral-605 dark:text-neutral-350 text-sm leading-relaxed font-medium">
            Forget scanning infinite rows of categories. Tap our floating assistant in the bottom corner of your screen to search our entire product database in plain, natural language.
          </p>
          <ul className="space-y-3 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
            <li className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-550 shrink-0" />
              <span>Grounded directly in our active inventory parameters</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-555 shrink-0" />
              <span>Gives immediate answers to pricing, colors, and stock</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-555 shrink-0" />
              <span>Powered by Google Gemini for accurate translations</span>
            </li>
          </ul>
        </div>
        
        {/* Mock chatbot conversation visualization */}
        <div className="lg:col-span-6 flex items-center justify-center p-2 relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-555/10 to-indigo-500/10 blur-[90px] rounded-full" />
          <div className="bg-white dark:bg-zinc-900 border border-neutral-250 dark:border-zinc-850 p-5 rounded-3xl shadow-xl w-full max-w-[460px] relative z-10 space-y-4">
            <div className="flex items-center space-x-2 border-b border-neutral-100 dark:border-zinc-800 pb-3">
              <div className="w-2.5 h-2.5 rounded-full bg-purple-605 animate-pulse" />
              <span className="text-[10px] font-black tracking-widest text-neutral-450 uppercase">ShopSphere AI Assistant</span>
            </div>
            
            {/* Messages feed */}
            <div className="space-y-3.5 text-xs font-semibold">
              <div className="flex items-start gap-2.5">
                <div className="w-6 h-6 rounded-full bg-indigo-550/20 text-indigo-400 flex items-center justify-center font-black text-[9px]">U</div>
                <div className="bg-neutral-100 dark:bg-zinc-950 p-3 rounded-2xl rounded-tl-none text-neutral-700 dark:text-neutral-300">
                  I need a pair of headphones for working from home. Under $150 and with noise-cancellation.
                </div>
              </div>
              
              <div className="flex items-start gap-2.5 flex-row-reverse">
                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 text-white flex items-center justify-center font-black text-[9px] animate-pulse-glow">AI</div>
                <div className="bg-purple-55 dark:bg-purple-955/20 border border-purple-100 dark:border-purple-900/30 p-3 rounded-2xl rounded-tr-none text-neutral-800 dark:text-neutral-200">
                  I recommend the <span className="font-extrabold text-purple-650">SonicSphere Headphones</span> ($120.00). They offer Active Noise Cancellation (ANC), 30 hours of battery life, and are in stock!
                </div>
              </div>
            </div>
            
            {/* Visual product response card in chat */}
            <div className="border border-neutral-200 dark:border-zinc-800/80 p-3 rounded-2xl bg-neutral-50 dark:bg-zinc-955 flex items-center space-x-4 shadow-sm hover-lift cursor-pointer">
              <div className="w-14 h-14 rounded-xl bg-white overflow-hidden shrink-0 border border-neutral-100 dark:border-zinc-800">
                <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&q=80" alt="" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[9px] text-purple-655 font-bold block uppercase tracking-wider">Recommended product</span>
                <h4 className="text-xs font-black text-neutral-805 dark:text-neutral-100 truncate">SonicSphere Headphones</h4>
                <div className="flex items-center space-x-2.5">
                  <span className="text-xs font-black text-neutral-900 dark:text-neutral-100">$120.00</span>
                  <span className="text-[10px] text-emerald-600 font-bold">In stock</span>
                </div>
              </div>
              <Link to="/products" className="bg-purple-600 hover:bg-purple-700 text-white p-2 rounded-xl transition-all">
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Showcase Banner */}
      <section className="max-w-7xl mx-auto px-4 py-10 border-y border-neutral-250/60 dark:border-zinc-855/60 text-center">
        <h3 className="text-[10px] font-black uppercase tracking-widest text-neutral-450 dark:text-neutral-450 mb-6">Partner Brands</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
          {brands.map((brand, idx) => (
            <div key={idx} className="flex justify-center items-center h-16 bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-850 rounded-2xl p-4 grayscale hover:grayscale-0 hover-lift hover:shadow-premium transition-all duration-300">
              <img src={brand.logo} alt={brand.name} className="max-h-8 max-w-full object-contain rounded-md filter dark:invert-0 dark:brightness-110" />
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-[10px] font-black uppercase tracking-widest text-purple-650 dark:text-purple-400">Reviews</span>
          <h2 className="text-3xl font-black text-neutral-905 dark:text-neutral-105">Loved By Techies & Creators</h2>
          <p className="text-xs text-neutral-450 dark:text-neutral-400 leading-relaxed font-medium">
            Hear from our global collective of designers, programmers, and digital curators who choose ShopSphere daily.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: 'Sarah Jenkins', role: 'UX Designer', content: 'ShopSphere has redefined how I buy gear. The AI shopping assistant suggested exactly the keyboard layout I wanted in seconds!', avatar: 'SJ' },
            { name: 'Alex Rivera', role: 'Software Engineer', content: 'Extremely fast delivery and secure payments. The headphones are high fidelity, and the checkout system is incredibly seamless.', avatar: 'AR' },
            { name: 'Chloe Chen', role: 'Content Producer', content: 'A truly beautiful, modern shopping hub. The dark mode is sleek, and the customer experience feels extremely premium.', avatar: 'CC' },
          ].map((item, idx) => (
            <div key={idx} className="p-6 bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-855 rounded-3xl shadow-card hover-lift transition-all duration-200 relative">
              <Quote className="absolute right-6 top-6 w-8 h-8 text-purple-600/10 dark:text-purple-400/5 pointer-events-none" />
              <div className="flex text-amber-500 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <p className="text-xs text-neutral-600 dark:text-neutral-350 leading-relaxed italic mb-6">
                "{item.content}"
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-950/40 text-purple-750 flex items-center justify-center font-bold text-xs">
                  {item.avatar}
                </div>
                <div>
                  <h4 className="text-xs font-black text-neutral-805 dark:text-neutral-100">{item.name}</h4>
                  <span className="text-[10px] text-neutral-400 block">{item.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modern Newsletter Section */}
      <section className="relative overflow-hidden bg-neutral-900 dark:bg-zinc-950 text-white rounded-3xl mx-2 sm:mx-4 py-16 px-6 sm:px-12 flex flex-col items-center text-center">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-855 to-indigo-900 opacity-90 -z-10" />
        <div className="max-w-md space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold">Join Our Newsletter</h2>
          <p className="text-xs sm:text-sm text-neutral-300">
            Subscribe to get notifications on products drops, exclusive deals, and new hub releases.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-2 pt-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-white/10 text-white placeholder-neutral-400 rounded-full py-2.5 px-5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400/50 border border-white/20"
            />
            <Button variant="primary" size="md" className="w-full sm:w-auto shrink-0 shadow-lg">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
