import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/common/Navbar.jsx';
import Footer from './components/common/Footer.jsx';
import ProtectedRoute from './components/common/ProtectedRoute.jsx';
import AIChatbot from './components/ai/AIChatbot.jsx';
import ErrorBoundary from './components/common/ErrorBoundary.jsx';

// Import Pages
import Home from './pages/Home.jsx';
import ProductListing from './pages/ProductListing.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import UserProfile from './pages/UserProfile.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import RetailerDashboard from './pages/RetailerDashboard.jsx';

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-neutral-50 text-neutral-900 dark:bg-zinc-950 dark:text-neutral-100 transition-colors">
      <Navbar />
      
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-6">
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<ProductListing />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Protected Customer Routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/profile" element={<UserProfile />} />
              
              {/* Separate Retailer Dashboard */}
              <Route path="/retailer/*" element={<RetailerDashboard />} />
            </Route>

            {/* Protected Admin Routes */}
            <Route element={<ProtectedRoute adminOnly={true} />}>
              <Route path="/admin" element={<AdminDashboard />} />
            </Route>

            {/* 404 Fallback */}
            <Route path="*" element={
              <div className="text-center py-24 space-y-4">
                <h1 className="text-5xl font-extrabold text-neutral-800 dark:text-neutral-100">404</h1>
                <p className="text-neutral-500">Page not found.</p>
                <a href="/" className="inline-block bg-purple-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-purple-700 transition-colors">
                  Go Home
                </a>
              </div>
            } />
          </Routes>
        </ErrorBoundary>
      </main>

      <Footer />
      <AIChatbot />
    </div>
  );
}

export default App;
