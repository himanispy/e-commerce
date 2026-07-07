import React, { useState } from 'react';

const AreaChart = ({ data = [], height = 240 }) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  if (!data || data.length === 0) {
    return (
      <div className="h-60 flex items-center justify-center text-neutral-400 text-sm">
        No data available
      </div>
    );
  }

  const values = data.map(d => d.value);
  const maxVal = Math.max(...values, 1);
  const minVal = Math.min(...values, 0);
  const range = maxVal - minVal;

  const padding = { top: 20, right: 20, bottom: 30, left: 45 };
  const viewWidth = 500;
  const viewHeight = height;

  const chartWidth = viewWidth - padding.left - padding.right;
  const chartHeight = viewHeight - padding.top - padding.bottom;

  // Convert points to SVG coordinates
  const points = data.map((d, index) => {
    const x = padding.left + (index / (data.length - 1)) * chartWidth;
    const y = padding.top + chartHeight - ((d.value - minVal) / range) * chartHeight;
    return { x, y, label: d.name, val: d.value };
  });

  // Build path strings
  let linePath = '';
  let areaPath = '';

  if (points.length > 0) {
    linePath = `M ${points[0].x} ${points[0].y} ` + points.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ');
    areaPath = `${linePath} L ${points[points.length - 1].x} ${padding.top + chartHeight} L ${points[0].x} ${padding.top + chartHeight} Z`;
  }

  // Draw grid lines (horizontal ticks)
  const ticks = 4;
  const yTicks = Array.from({ length: ticks + 1 }, (_, i) => {
    const value = minVal + (range * i) / ticks;
    const y = padding.top + chartHeight - (i / ticks) * chartHeight;
    return { y, value: Math.round(value) };
  });

  return (
    <div className="relative w-full" style={{ height: `${viewHeight}px` }}>
      <svg viewBox={`0 0 ${viewWidth} ${viewHeight}`} className="w-full h-full overflow-visible">
        <defs>
          <linearGradient id="area-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgb(168, 85, 247)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="rgb(168, 85, 247)" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* Gridlines */}
        {yTicks.map((tick, i) => (
          <g key={i} className="opacity-20 dark:opacity-10">
            <line
              x1={padding.left}
              y1={tick.y}
              x2={viewWidth - padding.right}
              y2={tick.y}
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="4 4"
              className="text-neutral-500"
            />
            <text
              x={padding.left - 10}
              y={tick.y + 4}
              textAnchor="end"
              fontSize="10"
              fill="currentColor"
              className="text-neutral-500 font-medium"
            >
              {tick.value >= 1000 ? `$${(tick.value / 1000).toFixed(1)}k` : `$${tick.value}`}
            </text>
          </g>
        ))}

        {/* Fill Area */}
        <path d={areaPath} fill="url(#area-grad)" />

        {/* Stroke Line */}
        <path
          d={linePath}
          fill="none"
          stroke="rgb(147, 51, 234)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* X Axis Labels */}
        {points.map((p, i) => (
          <text
            key={i}
            x={p.x}
            y={viewHeight - 10}
            textAnchor="middle"
            fontSize="10"
            fill="currentColor"
            className="text-neutral-400 font-medium"
          >
            {p.label}
          </text>
        ))}

        {/* Interactive Dots & Hover Anchors */}
        {points.map((p, i) => (
          <g key={i} onMouseEnter={() => setHoveredIdx(i)} onMouseLeave={() => setHoveredIdx(null)}>
            {/* Invisibly wider circle to make hovering easier */}
            <circle cx={p.x} cy={p.y} r="12" fill="transparent" className="cursor-pointer" />
            
            {/* Visible circle */}
            <circle
              cx={p.x}
              cy={p.y}
              r={hoveredIdx === i ? '6' : '3.5'}
              fill={hoveredIdx === i ? 'rgb(147, 51, 234)' : '#fff'}
              stroke="rgb(147, 51, 234)"
              strokeWidth={hoveredIdx === i ? '2' : '1.5'}
              className="transition-all duration-150 cursor-pointer shadow-sm"
            />
          </g>
        ))}
      </svg>

      {/* Tooltip Overlay */}
      {hoveredIdx !== null && (
        <div
          className="absolute z-10 bg-neutral-900/90 dark:bg-zinc-950/95 text-white p-2.5 rounded-lg text-xs shadow-xl border border-neutral-750 dark:border-zinc-800 pointer-events-none transition-all duration-100"
          style={{
            left: `${(points[hoveredIdx].x / viewWidth) * 100}%`,
            top: `${(points[hoveredIdx].y / viewHeight) * 100 - 45}%`,
            transform: 'translateX(-50%)',
          }}
        >
          <div className="font-semibold text-neutral-350">{points[hoveredIdx].label}</div>
          <div className="font-bold text-purple-400 mt-0.5">
            ${points[hoveredIdx].val.toLocaleString()}
          </div>
        </div>
      )}
    </div>
  );
};

export default AreaChart;
