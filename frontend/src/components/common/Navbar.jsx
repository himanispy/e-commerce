import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../redux/slices/authSlice.js';
import { ShoppingBag, User, Sun, Moon, Search, LogOut, Store, Menu, X, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { userInfo } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.cart);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem('theme') === 'dark' || 
    (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)
  );

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/products?search=${searchTerm}`);
      setIsMobileSearchOpen(false);
      setIsMobileMenuOpen(false);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    setIsMobileMenuOpen(false);
    navigate('/login');
  };

  const totalCartQty = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-40 glass border-b border-neutral-200/60 dark:border-zinc-850/50 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Catalog / Retailer links */}
          <div className="flex items-center space-x-6">
            <Link to="/" className="flex items-center space-x-2 group">
              <span className="text-xl font-black bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-600 bg-clip-text text-transparent tracking-tight group-hover:opacity-90 transition-opacity">
                ShopSphere
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-4">
              <Link 
                to="/products" 
                className="flex items-center space-x-1 text-xs font-bold text-neutral-600 hover:text-purple-600 dark:text-neutral-300 dark:hover:text-purple-400 transition-colors"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Explore Catalog</span>
              </Link>
              
              <Link 
                to="/retailer" 
                className="flex items-center space-x-1.5 text-[11px] font-extrabold text-neutral-600 hover:text-purple-600 dark:text-neutral-350 dark:hover:text-purple-450 transition-colors bg-neutral-100/70 dark:bg-zinc-800/60 px-3 py-1 rounded-full"
              >
                <Store className="w-3 h-3" />
                <span>Retailer Portal</span>
              </Link>
            </div>
          </div>

          {/* Desktop Search Bar */}
          <form onSubmit={handleSearch} className="hidden sm:flex items-center flex-1 max-w-md mx-8 relative">
            <input
              type="text"
              placeholder="Search products, brands..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-neutral-100/80 dark:bg-zinc-950/80 text-neutral-800 dark:text-neutral-100 placeholder-neutral-400 rounded-full py-1.5 pl-4 pr-10 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-purple-500/50 border border-transparent focus:border-purple-500/30 transition-all"
            />
            <button type="submit" className="absolute right-3 text-neutral-400 hover:text-purple-505">
              <Search className="w-4 h-4" />
            </button>
          </form>

          {/* Menu Icons (Desktop & Mobile Actions) */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            
            {/* Mobile Search Button toggle */}
            <button
              onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
              className="sm:hidden p-2 text-neutral-500 dark:text-neutral-405 hover:bg-neutral-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
              title="Search products"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Dark Mode toggle (Desktop only, mobile will be inside menu) */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="hidden md:block p-2 text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-zinc-800/80 rounded-full transition-colors"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-500 animate-spin-slow" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Cart Icon (Shown always) */}
            <Link 
              to="/cart" 
              className="p-2 text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-zinc-800/80 rounded-full relative transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartQty > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-gradient-to-r from-purple-650 to-indigo-600 text-white text-[9px] font-black rounded-full w-4.5 h-4.5 flex items-center justify-center shadow-md animate-pulse">
                  {totalCartQty}
                </span>
              )}
            </Link>

            {/* User Access (Desktop only) */}
            <div className="hidden md:flex items-center space-x-2">
              {userInfo ? (
                <div className="flex items-center space-x-1">
                  <Link 
                    to={userInfo.role === 'admin' ? '/admin' : '/profile'} 
                    className="flex items-center space-x-1.5 p-1.5 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-zinc-805 rounded-full"
                  >
                    <User className="w-5 h-5" />
                    <span className="text-xs font-bold">{userInfo.name}</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-full transition-colors"
                    title="Logout"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <Link 
                  to="/login" 
                  className="bg-purple-650 hover:bg-purple-750 text-white px-4.5 py-1.5 rounded-full text-xs font-bold transition-all hover:scale-102 shadow-md shadow-purple-500/10"
                >
                  Login
                </Link>
              )}
            </div>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
              title="Main menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>

        </div>
      </div>

      {/* Expandable Mobile Search Bar Dropdown */}
      <AnimatePresence>
        {isMobileSearchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="sm:hidden bg-white dark:bg-zinc-900 border-b border-neutral-200 dark:border-zinc-850 px-4 py-3"
          >
            <form onSubmit={handleSearch} className="relative flex items-center w-full">
              <input
                type="text"
                placeholder="Search catalog products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-neutral-100 dark:bg-zinc-950 text-neutral-850 dark:text-neutral-100 placeholder-neutral-400 rounded-full py-2 pl-4 pr-10 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                autoFocus
              />
              <button type="submit" className="absolute right-3.5 text-neutral-400 hover:text-purple-500">
                <Search className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Slide-Out Drawer Navigation Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 top-16 z-30 bg-black md:hidden"
            />

            {/* Sidebar drawer panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              className="fixed top-16 right-0 bottom-0 z-30 w-72 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-lg border-l border-neutral-200 dark:border-zinc-850 p-6 flex flex-col justify-between md:hidden shadow-2xl"
            >
              <div className="space-y-6">
                
                {/* Search Bar inside Drawer */}
                <div className="pt-2">
                  <form onSubmit={handleSearch} className="relative flex items-center w-full">
                    <input
                      type="text"
                      placeholder="Search ShopSphere..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full bg-neutral-100 dark:bg-zinc-950 text-neutral-855 dark:text-neutral-150 placeholder-neutral-400 rounded-full py-2 pl-4 pr-10 text-xs font-semibold focus:outline-none"
                    />
                    <button type="submit" className="absolute right-3.5 text-neutral-450">
                      <Search className="w-4 h-4" />
                    </button>
                  </form>
                </div>

                {/* Primary Nav Links */}
                <nav className="flex flex-col space-y-3">
                  <Link
                    to="/products"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-bold text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-zinc-800 transition-colors"
                  >
                    <Compass className="w-4 h-4 text-purple-600" />
                    <span>Browse Catalog</span>
                  </Link>

                  <Link
                    to="/retailer"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-bold text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-zinc-800 transition-colors"
                  >
                    <Store className="w-4 h-4 text-purple-600" />
                    <span>Retailer Hub Portal</span>
                  </Link>
                </nav>

                <hr className="border-neutral-200 dark:border-zinc-800" />

                {/* Account details & dark mode toggle */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between px-3 py-1">
                    <span className="text-xs font-bold text-neutral-450 dark:text-neutral-405 uppercase tracking-wider">Appearance</span>
                    <button
                      onClick={() => setDarkMode(!darkMode)}
                      className="flex items-center space-x-2 text-xs font-bold text-neutral-705 dark:text-neutral-250 p-2 bg-neutral-100 dark:bg-zinc-800 rounded-full transition-colors"
                    >
                      {darkMode ? (
                        <>
                          <Sun className="w-4 h-4 text-amber-500" />
                          <span className="pr-1">Light Mode</span>
                        </>
                      ) : (
                        <>
                          <Moon className="w-4 h-4 text-purple-600" />
                          <span className="pr-1">Dark Mode</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

              </div>

              {/* Bottom drawer section: user session actions */}
              <div className="pt-6 border-t border-neutral-200 dark:border-zinc-800 space-y-4">
                {userInfo ? (
                  <div className="space-y-3">
                    <Link
                      to={userInfo.role === 'admin' ? '/admin' : '/profile'}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center space-x-3 p-3 bg-neutral-50 dark:bg-zinc-950 border border-neutral-200 dark:border-zinc-800 rounded-2xl"
                    >
                      <div className="w-9 h-9 rounded-full bg-purple-100 dark:bg-purple-950/45 text-purple-750 flex items-center justify-center font-extrabold text-sm uppercase">
                        {userInfo.name.slice(0, 2)}
                      </div>
                      <div className="truncate">
                        <h4 className="text-xs font-black text-neutral-800 dark:text-neutral-100 truncate">{userInfo.name}</h4>
                        <span className="text-[9px] text-neutral-400 font-semibold uppercase tracking-wider">{userInfo.role} Account</span>
                      </div>
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center justify-center space-x-2 py-2.5 border border-red-200 dark:border-red-900/40 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/10 rounded-xl text-xs font-bold transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Log Out</span>
                    </button>
                  </div>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full flex items-center justify-center py-3 bg-purple-600 text-white rounded-xl text-xs font-bold hover:bg-purple-700 transition-colors shadow-lg shadow-purple-500/10"
                  >
                    Log In / Register
                  </Link>
                )}
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

