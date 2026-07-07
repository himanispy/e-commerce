import React from 'react';
import { motion } from 'framer-motion';

const Button = React.forwardRef(({
  className = '',
  variant = 'primary',
  size = 'md',
  loading = false,
  leftIcon,
  rightIcon,
  children,
  disabled,
  ...props
}, ref) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/50 focus-visible:ring-offset-1 disabled:opacity-50 disabled:pointer-events-none select-none';

  const variants = {
    primary:   'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white shadow-md shadow-purple-500/20 hover:shadow-purple-500/30',
    secondary: 'bg-neutral-100 dark:bg-zinc-800 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-200 dark:hover:bg-zinc-700',
    outline:   'border border-neutral-300 dark:border-zinc-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-zinc-850 hover:border-neutral-400',
    ghost:     'text-neutral-600 dark:text-neutral-350 hover:bg-neutral-100 dark:hover:bg-zinc-850',
    danger:    'bg-red-600 hover:bg-red-700 text-white shadow-md shadow-red-500/20',
    success:   'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-500/20',
    glass:     'glass text-neutral-800 dark:text-neutral-200 hover:bg-white/90',
  };

  const sizes = {
    xs:   'px-2.5 py-1 text-[11px] gap-1',
    sm:   'px-3.5 py-1.5 text-xs gap-1.5',
    md:   'px-5 py-2.5 text-sm gap-2',
    lg:   'px-7 py-3.5 text-base gap-2',
    xl:   'px-9 py-4 text-lg gap-2.5',
    icon: 'p-2.5',
  };

  const classes = `${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`;

  return (
    <motion.button
      ref={ref}
      className={classes}
      disabled={disabled || loading}
      whileTap={{ scale: 0.96 }}
      whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      {...props}
    >
      {loading ? (
        <>
          <svg
            className="w-4 h-4 animate-spin shrink-0"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <span>Loading...</span>
        </>
      ) : (
        <>
          {leftIcon && <span className="shrink-0">{leftIcon}</span>}
          {children}
          {rightIcon && <span className="shrink-0">{rightIcon}</span>}
        </>
      )}
    </motion.button>
  );
});

Button.displayName = 'Button';
export default Button;
