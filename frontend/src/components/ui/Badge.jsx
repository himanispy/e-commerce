import React from 'react';

const variantClasses = {
  default:  'bg-neutral-100 dark:bg-zinc-800 text-neutral-700 dark:text-neutral-300',
  primary:  'bg-purple-100 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300',
  success:  'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400',
  warning:  'bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400',
  danger:   'bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-400',
  info:     'bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400',
  outline:  'border border-current bg-transparent',
};

const Badge = ({ variant = 'default', pulse = false, className = '', children, ...props }) => {
  const base = 'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide uppercase whitespace-nowrap';
  return (
    <span className={`${base} ${variantClasses[variant] || variantClasses.default} ${className}`} {...props}>
      {pulse && (
        <span className="relative flex h-1.5 w-1.5 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-60" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-current" />
        </span>
      )}
      {children}
    </span>
  );
};

export default Badge;
