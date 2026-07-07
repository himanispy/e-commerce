import React from 'react';
import Skeleton from '../ui/Skeleton.jsx';

const SkeletonCard = () => (
  <div className="bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-850 rounded-2xl overflow-hidden shadow-card animate-fade-in">
    {/* Image placeholder */}
    <Skeleton className="w-full h-56 rounded-none" />
    <div className="p-4 space-y-3">
      {/* Title */}
      <Skeleton className="w-3/4 h-4" />
      {/* Brand */}
      <Skeleton className="w-1/2 h-3" />
      {/* Rating */}
      <div className="flex items-center gap-2">
        <Skeleton className="w-16 h-3" />
        <Skeleton className="w-8 h-3" />
      </div>
      {/* Price + button */}
      <div className="flex items-center justify-between pt-2 border-t border-neutral-100 dark:border-zinc-800">
        <Skeleton className="w-16 h-5" />
        <Skeleton className="w-8 h-8 rounded-xl" />
      </div>
    </div>
  </div>
);

export default SkeletonCard;
