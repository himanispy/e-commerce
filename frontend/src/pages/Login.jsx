import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { authStart, authSuccess, authFailed } from '../redux/slices/authSlice.js';
import { LogIn, Sparkles, Mail, Lock } from 'lucide-react';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [googleLoading, setGoogleLoading] = useState(false);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(authStart());
    try {
      const response = await axios.post('/api/auth/login', { email, password });
      if (response.data?.success) {
        dispatch(authSuccess({ user: response.data.data, token: response.data.token }));
        // Configure axios defaults for subsequent calls
        axios.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
        navigate('/');
      }
    } catch (err) {
      dispatch(authFailed(err.response?.data?.message || 'Login credentials invalid'));
    }
  };

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    dispatch(authStart());
    try {
      // Simulate Google auth success callback
      const response = await axios.post('/api/auth/google', {
        email: 'demo_google_user@gmail.com',
        name: 'Google Explorer',
        googleId: 'google_uid_12345'
      });
      if (response.data?.success) {
        dispatch(authSuccess({ user: response.data.data, token: response.data.token }));
        axios.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
        navigate('/');
      }
    } catch (err) {
      dispatch(authFailed('Google sign-in failed'));
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-850 p-8 rounded-3xl w-full max-w-md shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-550">
            Welcome Back
          </h2>
          <p className="text-sm text-neutral-500">Sign in to your ShopSphere account</p>
        </div>

        {error && (
          <div className="bg-red-50 dark:bg-red-950/20 text-red-650 p-3.5 rounded-xl text-sm border border-red-200 dark:border-red-900">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-neutral-400" />
            <input
              type="email"
              placeholder="Email address"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-neutral-100 dark:bg-zinc-950 text-neutral-800 dark:text-neutral-100 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-neutral-400" />
            <input
              type="password"
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-neutral-100 dark:bg-zinc-950 text-neutral-800 dark:text-neutral-100 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white rounded-xl py-3 text-sm font-semibold flex items-center justify-center space-x-2 shadow-lg shadow-purple-550/20 transition-transform active:scale-95 disabled:opacity-50"
          >
            <LogIn className="w-4 h-4" />
            <span>{loading ? 'Verifying...' : 'Sign In'}</span>
          </button>
        </form>

        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-neutral-200 dark:border-zinc-800"></div>
          <span className="flex-shrink mx-4 text-neutral-400 text-xs uppercase font-medium">Or continue with</span>
          <div className="flex-grow border-t border-neutral-200 dark:border-zinc-800"></div>
        </div>

        <button
          onClick={handleGoogleLogin}
          disabled={googleLoading || loading}
          className="w-full bg-neutral-150 hover:bg-neutral-200 dark:bg-zinc-955 dark:hover:bg-zinc-800 text-neutral-700 dark:text-neutral-300 rounded-xl py-3 text-sm font-semibold flex items-center justify-center space-x-2 transition-colors disabled:opacity-50"
        >
          <Sparkles className="w-4 h-4 text-purple-600 animate-pulse" />
          <span>{googleLoading ? 'Connecting...' : 'Sign In with Google'}</span>
        </button>

        <p className="text-center text-xs text-neutral-450">
          New to ShopSphere?{' '}
          <Link to="/register" className="text-purple-600 hover:underline font-semibold">
            Create Account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
