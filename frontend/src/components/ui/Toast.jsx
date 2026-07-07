import React, { createContext, useContext, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, X, AlertTriangle } from 'lucide-react';

/* ─────────────────────────────────────────────
   TOAST CONTEXT
────────────────────────────────────────────── */
const ToastContext = createContext(null);

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
};

/* ─────────────────────────────────────────────
   ICONS per type
────────────────────────────────────────────── */
const icons = {
  success: <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />,
  error:   <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />,
  warning: <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />,
  info:    <Info className="w-4 h-4 text-blue-500 shrink-0" />,
};

const toastColors = {
  success: 'border-l-emerald-500 bg-white dark:bg-zinc-900',
  error:   'border-l-red-500 bg-white dark:bg-zinc-900',
  warning: 'border-l-amber-500 bg-white dark:bg-zinc-900',
  info:    'border-l-blue-500 bg-white dark:bg-zinc-900',
};

/* ─────────────────────────────────────────────
   SINGLE TOAST COMPONENT
────────────────────────────────────────────── */
const ToastItem = ({ id, type = 'info', title, message, onDismiss }) => (
  <motion.div
    layout
    initial={{ opacity: 0, x: 60, scale: 0.9 }}
    animate={{ opacity: 1, x: 0, scale: 1 }}
    exit={{ opacity: 0, x: 60, scale: 0.9 }}
    transition={{ type: 'spring', stiffness: 300, damping: 24 }}
    className={`
      flex items-start gap-3 w-80 p-4 rounded-2xl shadow-xl border border-neutral-200 
      dark:border-zinc-800 border-l-4 ${toastColors[type] || toastColors.info}
    `}
    role="alert"
  >
    <div className="mt-0.5">{icons[type]}</div>
    <div className="flex-1 min-w-0">
      {title && <p className="text-sm font-bold text-neutral-900 dark:text-neutral-50">{title}</p>}
      {message && <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 leading-relaxed">{message}</p>}
    </div>
    <button
      onClick={() => onDismiss(id)}
      className="text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 transition-colors mt-0.5 shrink-0"
      aria-label="Dismiss"
    >
      <X className="w-3.5 h-3.5" />
    </button>
  </motion.div>
);

/* ─────────────────────────────────────────────
   TOAST PROVIDER — wraps the app
────────────────────────────────────────────── */
export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback(({ type = 'info', title, message, duration = 3500 }) => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, type, title, message }]);
    if (duration > 0) {
      setTimeout(() => removeToast(id), duration);
    }
    return id;
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const toast = {
    success: (title, message, opts) => addToast({ type: 'success', title, message, ...opts }),
    error:   (title, message, opts) => addToast({ type: 'error',   title, message, ...opts }),
    warning: (title, message, opts) => addToast({ type: 'warning', title, message, ...opts }),
    info:    (title, message, opts) => addToast({ type: 'info',    title, message, ...opts }),
  };

  return (
    <ToastContext.Provider value={toast}>
      {children}
      {/* Portal target */}
      <div id="toast-root" aria-live="polite" aria-atomic="false">
        <AnimatePresence mode="sync">
          {toasts.map(t => (
            <ToastItem key={t.id} {...t} onDismiss={removeToast} />
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

export default ToastProvider;
