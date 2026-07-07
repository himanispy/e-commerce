import React, { useState } from 'react';

const BarChart = ({ data = [], height = 240 }) => {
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
  const minVal = 0;
  const range = maxVal - minVal;

  const padding = { top: 20, right: 15, bottom: 30, left: 45 };
  const viewWidth = 500;
  const viewHeight = height;

  const chartWidth = viewWidth - padding.left - padding.right;
  const chartHeight = viewHeight - padding.top - padding.bottom;

  const barWidth = (chartWidth / data.length) * 0.65;
  const gapWidth = (chartWidth / data.length) * 0.35;

  const bars = data.map((d, index) => {
    const x = padding.left + index * (barWidth + gapWidth) + gapWidth / 2;
    const barHeight = (d.value / range) * chartHeight;
    const y = padding.top + chartHeight - barHeight;
    return { x, y, width: barWidth, height: barHeight, label: d.name, val: d.value };
  });

  const ticks = 4;
  const yTicks = Array.from({ length: ticks + 1 }, (_, i) => {
    const value = (maxVal * i) / ticks;
    const y = padding.top + chartHeight - (i / ticks) * chartHeight;
    return { y, value: Math.round(value) };
  });

  return (
    <div className="relative w-full" style={{ height: `${viewHeight}px` }}>
      <svg viewBox={`0 0 ${viewWidth} ${viewHeight}`} className="w-full h-full overflow-visible">
        {/* Horizontal gridlines */}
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

        {/* Bars */}
        {bars.map((bar, i) => {
          const isHovered = hoveredIdx === i;
          return (
            <rect
              key={i}
              x={bar.x}
              y={bar.y}
              width={bar.width}
              height={Math.max(bar.height, 2)}
              rx="4"
              fill={isHovered ? 'rgb(147, 51, 234)' : 'rgba(168, 85, 247, 0.75)'}
              className="transition-all duration-200 cursor-pointer"
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
            />
          );
        })}

        {/* X Axis Labels */}
        {bars.map((bar, i) => (
          <text
            key={i}
            x={bar.x + bar.width / 2}
            y={viewHeight - 10}
            textAnchor="middle"
            fontSize="10"
            fill="currentColor"
            className="text-neutral-400 font-medium"
          >
            {bar.label}
          </text>
        ))}
      </svg>

      {/* Tooltip Overlay */}
      {hoveredIdx !== null && (
        <div
          className="absolute z-10 bg-neutral-900/90 dark:bg-zinc-950/95 text-white p-2.5 rounded-lg text-xs shadow-xl border border-neutral-750 dark:border-zinc-800 pointer-events-none transition-all duration-100"
          style={{
            left: `${((bars[hoveredIdx].x + bars[hoveredIdx].width / 2) / viewWidth) * 100}%`,
            top: `${(bars[hoveredIdx].y / viewHeight) * 100 - 45}%`,
            transform: 'translateX(-50%)',
          }}
        >
          <div className="font-semibold text-neutral-350">{bars[hoveredIdx].label}</div>
          <div className="font-bold text-purple-400 mt-0.5">
            ${bars[hoveredIdx].val.toLocaleString()}
          </div>
        </div>
      )}
    </div>
  );
};

export default BarChart;
