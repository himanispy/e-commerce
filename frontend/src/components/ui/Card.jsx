import React from 'react';
import { motion } from 'framer-motion';

/* ─────────────────────────────────────────────
   BASE CARD
────────────────────────────────────────────── */
export const Card = React.forwardRef(({ className = '', ...props }, ref) => (
  <div
    ref={ref}
    className={`bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-850 rounded-2xl shadow-card overflow-hidden transition-all duration-300 ${className}`}
    {...props}
  />
));
Card.displayName = 'Card';

/* ─────────────────────────────────────────────
   HOVER CARD — lifts on hover with Framer Motion
────────────────────────────────────────────── */
export const CardHover = React.forwardRef(({ className = '', children, ...props }, ref) => (
  <motion.div
    ref={ref}
    whileHover={{ y: -4, boxShadow: '0 16px 40px rgba(0,0,0,0.12)' }}
    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    className={`bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-850 rounded-2xl shadow-card overflow-hidden cursor-pointer ${className}`}
    {...props}
  >
    {children}
  </motion.div>
));
CardHover.displayName = 'CardHover';

/* ─────────────────────────────────────────────
   GLASS CARD — glassmorphism
────────────────────────────────────────────── */
export const CardGlass = React.forwardRef(({ className = '', ...props }, ref) => (
  <div
    ref={ref}
    className={`glass-card rounded-2xl overflow-hidden transition-all duration-300 ${className}`}
    {...props}
  />
));
CardGlass.displayName = 'CardGlass';

/* ─────────────────────────────────────────────
   PREMIUM CARD — gradient border
────────────────────────────────────────────── */
export const CardPremium = React.forwardRef(({ className = '', children, ...props }, ref) => (
  <div
    ref={ref}
    className={`relative rounded-2xl overflow-hidden ${className}`}
    {...props}
  >
    {/* gradient border via pseudo element simulation */}
    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/20 via-pink-500/10 to-indigo-500/20 -z-10 blur-sm" />
    <div className="relative bg-white dark:bg-zinc-900 border border-purple-200/50 dark:border-purple-900/30 rounded-2xl shadow-premium h-full">
      {children}
    </div>
  </div>
));
CardPremium.displayName = 'CardPremium';

/* ─────────────────────────────────────────────
   SUB-COMPONENTS
────────────────────────────────────────────── */
export const CardHeader = ({ className = '', ...props }) => (
  <div className={`p-6 flex flex-col space-y-1.5 border-b border-neutral-100 dark:border-zinc-850/50 ${className}`} {...props} />
);
CardHeader.displayName = 'CardHeader';

export const CardTitle = ({ className = '', ...props }) => (
  <h3 className={`text-base font-bold leading-none tracking-tight text-neutral-900 dark:text-neutral-50 ${className}`} {...props} />
);
CardTitle.displayName = 'CardTitle';

export const CardDescription = ({ className = '', ...props }) => (
  <p className={`text-sm text-neutral-450 dark:text-neutral-400 ${className}`} {...props} />
);
CardDescription.displayName = 'CardDescription';

export const CardContent = ({ className = '', ...props }) => (
  <div className={`p-6 pt-4 ${className}`} {...props} />
);
CardContent.displayName = 'CardContent';

export const CardFooter = ({ className = '', ...props }) => (
  <div className={`p-6 pt-0 border-t border-neutral-100 dark:border-zinc-850/50 flex items-center ${className}`} {...props} />
);
CardFooter.displayName = 'CardFooter';
