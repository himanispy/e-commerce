import React from 'react';
import { Card, CardContent } from '../ui/Card.jsx';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const MetricWidget = ({
  title,
  value,
  change,
  isPositive = true,
  icon: Icon,
  description = 'vs last month',
  className = ''
}) => {
  return (
    <Card className={`hover:shadow-md transition-all duration-300 ${className}`}>
      <CardContent className="p-6">
        <div className="flex justify-between items-start">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-450 dark:text-neutral-400">
              {title}
            </p>
            <h3 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
              {value}
            </h3>
          </div>
          {Icon && (
            <div className="p-3 bg-purple-50 dark:bg-zinc-800 rounded-2xl text-purple-600 dark:text-purple-400">
              <Icon className="w-5 h-5" />
            </div>
          )}
        </div>
        
        {change !== undefined && (
          <div className="mt-4 flex items-center space-x-2">
            <span className={`inline-flex items-center space-x-0.5 text-xs font-bold px-2 py-0.5 rounded-full ${
              isPositive 
                ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400' 
                : 'bg-red-50 dark:bg-red-950/30 text-red-650 dark:text-red-400'
            }`}>
              {isPositive ? (
                <ArrowUpRight className="w-3.5 h-3.5" />
              ) : (
                <ArrowDownRight className="w-3.5 h-3.5" />
              )}
              <span>{isPositive ? '+' : ''}{change}%</span>
            </span>
            <span className="text-xs text-neutral-400 font-medium">
              {description}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default MetricWidget;
