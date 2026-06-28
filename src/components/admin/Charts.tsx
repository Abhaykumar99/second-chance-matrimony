"use client";
import { useState, useId } from "react";

// ============================================================
// AREA / LINE CHART
// ============================================================
interface AreaChartProps {
  data: { label: string; value: number }[];
  height?: number;
  color?: string;
  formatValue?: (v: number) => string;
}

export function AreaChart({ data, height = 240, color = "#E01560", formatValue = (v) => v.toString() }: AreaChartProps) {
  const id = useId();
  const [hover, setHover] = useState<number | null>(null);
  const padding = { top: 20, right: 16, bottom: 28, left: 16 };
  const width = 800;
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const max = Math.max(...data.map((d) => d.value)) * 1.15;
  const min = 0;

  const points = data.map((d, i) => {
    const x = padding.left + (i / (data.length - 1)) * chartW;
    const y = padding.top + chartH - ((d.value - min) / (max - min)) * chartH;
    return { x, y, ...d };
  });

  const linePath = points.map((p, i) => (i === 0 ? `M${p.x},${p.y}` : `L${p.x},${p.y}`)).join(" ");
  const areaPath = `${linePath} L${points[points.length - 1].x},${padding.top + chartH} L${points[0].x},${padding.top + chartH} Z`;

  return (
    <div className="relative w-full" style={{ height }}>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id={`grad-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.25" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Gridlines */}
        {[0, 0.25, 0.5, 0.75, 1].map((t) => (
          <line key={t} x1={padding.left} x2={width - padding.right} y1={padding.top + chartH * t} y2={padding.top + chartH * t} stroke="#F3F4F6" strokeWidth="1" />
        ))}
        <path d={areaPath} fill={`url(#grad-${id})`} />
        <path d={linePath} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
        {points.map((p, i) => (
          <g key={i}>
            <rect x={p.x - chartW / data.length / 2} y={padding.top} width={chartW / data.length} height={chartH} fill="transparent"
              onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} style={{ cursor: "pointer" }} />
            {hover === i && (
              <>
                <line x1={p.x} x2={p.x} y1={padding.top} y2={padding.top + chartH} stroke={color} strokeWidth="1" strokeDasharray="3,3" opacity="0.4" />
                <circle cx={p.x} cy={p.y} r="5" fill={color} stroke="white" strokeWidth="2" />
              </>
            )}
            {hover !== i && <circle cx={p.x} cy={p.y} r="3" fill={color} opacity="0.6" />}
          </g>
        ))}
        {data.map((d, i) => {
          const x = padding.left + (i / (data.length - 1)) * chartW;
          return (
            <text key={i} x={x} y={height - 8} textAnchor="middle" fontSize="11" fill="#9CA3AF">{d.label}</text>
          );
        })}
      </svg>
      {hover !== null && (
        <div
          className="absolute bg-gray-900 text-white text-xs font-semibold px-2.5 py-1.5 rounded-lg shadow-lg pointer-events-none -translate-x-1/2 -translate-y-full"
          style={{ left: `${(points[hover].x / width) * 100}%`, top: `${(points[hover].y / height) * 100}%`, marginTop: -8 }}
        >
          {formatValue(data[hover].value)}
          <div className="text-gray-400 text-[10px] font-normal">{data[hover].label}</div>
        </div>
      )}
    </div>
  );
}

// ============================================================
// BAR CHART
// ============================================================
interface BarChartProps {
  data: { label: string; value: number }[];
  height?: number;
  color?: string;
  formatValue?: (v: number) => string;
}

export function BarChart({ data, height = 240, color = "#E01560", formatValue = (v) => v.toString() }: BarChartProps) {
  const [hover, setHover] = useState<number | null>(null);
  const padding = { top: 20, right: 16, bottom: 28, left: 16 };
  const width = 800;
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;
  const max = Math.max(...data.map((d) => d.value)) * 1.15;
  const barSlot = chartW / data.length;
  const barWidth = Math.min(barSlot * 0.55, 48);

  return (
    <div className="relative w-full" style={{ height }}>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full" preserveAspectRatio="none">
        {[0, 0.25, 0.5, 0.75, 1].map((t) => (
          <line key={t} x1={padding.left} x2={width - padding.right} y1={padding.top + chartH * t} y2={padding.top + chartH * t} stroke="#F3F4F6" strokeWidth="1" />
        ))}
        {data.map((d, i) => {
          const barH = (d.value / max) * chartH;
          const x = padding.left + i * barSlot + (barSlot - barWidth) / 2;
          const y = padding.top + chartH - barH;
          return (
            <g key={i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} style={{ cursor: "pointer" }}>
              <rect x={x} y={y} width={barWidth} height={barH} rx="6" fill={hover === i ? color : color} opacity={hover === i ? 1 : 0.75} />
              <rect x={padding.left + i * barSlot} y={padding.top} width={barSlot} height={chartH} fill="transparent" />
              <text x={x + barWidth / 2} y={height - 8} textAnchor="middle" fontSize="11" fill="#9CA3AF">{d.label}</text>
            </g>
          );
        })}
      </svg>
      {hover !== null && (
        <div
          className="absolute bg-gray-900 text-white text-xs font-semibold px-2.5 py-1.5 rounded-lg shadow-lg pointer-events-none -translate-x-1/2"
          style={{
            left: `${((padding.left + hover * barSlot + barSlot / 2) / width) * 100}%`,
            top: `${((padding.top + chartH - (data[hover].value / max) * chartH) / height) * 100}%`,
            marginTop: -36,
          }}
        >
          {formatValue(data[hover].value)}
        </div>
      )}
    </div>
  );
}

// ============================================================
// DONUT CHART
// ============================================================
interface DonutChartProps {
  data: { label: string; value: number; color: string }[];
  size?: number;
  thickness?: number;
  centerLabel?: string;
  centerValue?: string;
}

export function DonutChart({ data, size = 180, thickness = 28, centerLabel, centerValue }: DonutChartProps) {
  const total = data.reduce((s, d) => s + d.value, 0);
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  let offsetAccum = 0;
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  return (
    <div className="flex items-center gap-6 flex-wrap">
      <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#F3F4F6" strokeWidth={thickness} />
          {data.map((d, i) => {
            const fraction = d.value / total;
            const dash = fraction * circumference;
            const gap = circumference - dash;
            const el = (
              <circle
                key={i}
                cx={size / 2} cy={size / 2} r={radius} fill="none"
                stroke={d.color} strokeWidth={hoverIdx === i ? thickness + 4 : thickness}
                strokeDasharray={`${dash} ${gap}`}
                strokeDashoffset={-offsetAccum}
                strokeLinecap="butt"
                style={{ transition: "stroke-width 0.15s" }}
                onMouseEnter={() => setHoverIdx(i)}
                onMouseLeave={() => setHoverIdx(null)}
              />
            );
            offsetAccum += dash;
            return el;
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display font-bold text-xl text-gray-900">
            {hoverIdx !== null ? data[hoverIdx].value.toLocaleString() : centerValue ?? total.toLocaleString()}
          </span>
          <span className="text-xs text-gray-400">{hoverIdx !== null ? data[hoverIdx].label : centerLabel ?? "Total"}</span>
        </div>
      </div>
      <div className="space-y-2 flex-1 min-w-[140px]">
        {data.map((d, i) => (
          <div
            key={d.label}
            onMouseEnter={() => setHoverIdx(i)} onMouseLeave={() => setHoverIdx(null)}
            className="flex items-center justify-between gap-3 cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: d.color }} />
              <span className="text-sm text-gray-600">{d.label}</span>
            </div>
            <span className="text-sm font-semibold text-gray-900">{((d.value / total) * 100).toFixed(0)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// HORIZONTAL BAR LIST (e.g. city-wise users)
// ============================================================
export function HorizontalBarList({ data, color = "#E01560" }: { data: { label: string; value: number }[]; color?: string }) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className="space-y-3">
      {data.map((d) => (
        <div key={d.label}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm text-gray-600">{d.label}</span>
            <span className="text-sm font-semibold text-gray-900">{d.value.toLocaleString()}</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full rounded-full transition-all duration-700" style={{ width: `${(d.value / max) * 100}%`, backgroundColor: color }} />
          </div>
        </div>
      ))}
    </div>
  );
}

// ============================================================
// SPARKLINE (mini inline chart)
// ============================================================
export function Sparkline({ data, color = "#E01560", width = 100, height = 32 }: { data: number[]; color?: string; width?: number; height?: number }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((v - min) / (max - min || 1)) * height;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <polyline points={points} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
