import React from 'react';
import { Check, Package, Truck, Compass, CheckCircle2 } from 'lucide-react';

const statuses = ['Confirmed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];

export const OrderTimeline = ({ currentStatus, timeline = [] }) => {
  const getStatusIndex = (status) => statuses.indexOf(status);
  const currentIndex = getStatusIndex(currentStatus);

  const icons = {
    'Confirmed': <Check className="w-5 h-5" />,
    'Packed': <Package className="w-5 h-5" />,
    'Shipped': <Truck className="w-5 h-5" />,
    'Out for Delivery': <Compass className="w-5 h-5" />,
    'Delivered': <CheckCircle2 className="w-5 h-5" />
  };

  return (
    <div className="w-full py-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center relative">
        {statuses.map((status, index) => {
          const isDone = index <= currentIndex;
          const isCurrent = index === currentIndex;
          
          // Match matching timestamp if existing
          const historyEntry = timeline.find(entry => entry.status === status);
          const formattedDate = historyEntry 
            ? new Date(historyEntry.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
            : null;

          return (
            <div key={status} className="flex md:flex-col items-center flex-1 w-full relative mb-4 md:mb-0">
              {/* Connector line */}
              {index < statuses.length - 1 && (
                <div className="hidden md:block absolute left-1/2 right-0 top-5 h-1 bg-neutral-200 dark:bg-zinc-800 -z-10">
                  <div 
                    className="h-full bg-purple-600 transition-all duration-500" 
                    style={{ width: index < currentIndex ? '100%' : '0%' }}
                  />
                </div>
              )}

              {/* Status Circle */}
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isDone 
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20' 
                    : 'bg-neutral-150 dark:bg-zinc-850 text-neutral-400 border border-neutral-300 dark:border-zinc-700'
                } ${isCurrent ? 'ring-4 ring-purple-100 dark:ring-purple-950/50 scale-110' : ''}`}
              >
                {icons[status] || <Package className="w-5 h-5" />}
              </div>

              {/* Text Meta */}
              <div className="ml-4 md:ml-0 md:mt-3 text-left md:text-center">
                <p className={`font-semibold text-sm ${isDone ? 'text-purple-600 dark:text-purple-400' : 'text-neutral-500'}`}>
                  {status}
                </p>
                {formattedDate && (
                  <span className="text-xs text-neutral-400 block">{formattedDate}</span>
                )}
                {historyEntry?.comment && (
                  <span className="text-[10px] text-neutral-400 dark:text-neutral-500 italic max-w-[120px] block line-clamp-1">
                    {historyEntry.comment}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderTimeline;
