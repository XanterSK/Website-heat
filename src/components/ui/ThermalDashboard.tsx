import { useEffect, useState } from "react";

// Gauge geometry — 250° arc speedometer from lower-left to lower-right
const R = 80;
const CX = 135;
const CY = 122;
const START_DEG = 145;
const END_DEG = 35;
const ARC_SPAN = 250;

const toRad = (d: number) => (d * Math.PI) / 180;
const sx = +(CX + R * Math.cos(toRad(START_DEG))).toFixed(1);
const sy = +(CY + R * Math.sin(toRad(START_DEG))).toFixed(1);
const ex = +(CX + R * Math.cos(toRad(END_DEG))).toFixed(1);
const ey = +(CY + R * Math.sin(toRad(END_DEG))).toFixed(1);
const ARC_PATH = `M ${sx} ${sy} A ${R} ${R} 0 1 1 ${ex} ${ey}`;
const CIRCUM = (ARC_SPAN / 360) * 2 * Math.PI * R;

// Tick marks at 0, 25, 50, 75, 100%
const TICKS = [0, 25, 50, 75, 100].map((pct) => {
  const deg = START_DEG + (pct / 100) * ARC_SPAN;
  const rad = toRad(deg);
  const innerR = R - 13;
  const outerR = R - 5;
  return {
    x1: +(CX + innerR * Math.cos(rad)).toFixed(1),
    y1: +(CY + innerR * Math.sin(rad)).toFixed(1),
    x2: +(CX + outerR * Math.cos(rad)).toFixed(1),
    y2: +(CY + outerR * Math.sin(rad)).toFixed(1),
    isEnd: pct === 100,
  };
});

// Sparkline data — heat output trend
const SPARK_DATA = [58, 63, 61, 67, 65, 72, 70, 74, 73, 76, 75, 79, 77, 82, 80, 83, 81, 85, 84, 88];

function Sparkline({ data }: { data: number[] }) {
  const w = 270, h = 40;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const pts = data.map((v, i) => ({
    x: +((i / (data.length - 1)) * w).toFixed(1),
    y: +(h - ((v - min) / (max - min)) * (h * 0.88)).toFixed(1),
  }));
  const lineStr = pts.map((p) => `${p.x},${p.y}`).join(" ");
  const areaD = `M 0 ${h} ${pts.map((p) => `L ${p.x} ${p.y}`).join(" ")} L ${w} ${h} Z`;
  const last = pts[pts.length - 1];

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="w-full overflow-visible">
      <defs>
        <linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f97316" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaD} fill="url(#spark-fill)" />
      <polyline points={lineStr} fill="none" stroke="#f97316" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={last.x} cy={last.y} r="3.5" fill="#f97316" />
      <circle cx={last.x} cy={last.y} r="6" fill="none" stroke="#f97316" strokeWidth="1" opacity="0.4">
        <animate attributeName="r" values="4;8;4" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.4;0;0.4" dur="2s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

export function ThermalDashboard() {
  const [pct, setPct] = useState(0);
  const [gaugeReady, setGaugeReady] = useState(false);

  useEffect(() => {
    // Delay slightly so the entrance animation is visible
    const t1 = setTimeout(() => setGaugeReady(true), 400);
    const t2 = setTimeout(() => {
      let start: number | undefined;
      const target = 98;
      const animate = (ts: number) => {
        if (!start) start = ts;
        const progress = Math.min((ts - start) / 1600, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setPct(Math.round(eased * target));
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    }, 500);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const offset = gaugeReady ? CIRCUM * (1 - pct / 100) : CIRCUM;

  return (
    <div className="relative w-full max-w-[370px] bg-card border border-card-border rounded-3xl overflow-hidden shadow-[0_0_80px_-15px_rgba(249,115,22,0.25)]">

      {/* Header bar */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-card-border bg-background/40">
        <div className="flex items-center gap-2">
          <span className="relative flex w-2 h-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
          </span>
          <span className="text-[10px] font-black uppercase tracking-[0.18em] text-brand-muted">Live Monitor</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-accent/60" />
          <div className="w-1.5 h-1.5 rounded-full bg-accent/40" />
          <div className="w-1.5 h-1.5 rounded-full bg-accent/20" />
          <span className="ml-1 text-[10px] font-mono text-brand-muted/50">HCS-2024</span>
        </div>
      </div>

      {/* Gauge */}
      <div className="flex flex-col items-center pt-5 pb-1 px-4">
        <svg
          width="270"
          height="185"
          viewBox="0 0 270 185"
          className="overflow-visible"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          <defs>
            <linearGradient id="gauge-grad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="45%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
            <filter id="gauge-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Track */}
          <path d={ARC_PATH} fill="none" stroke="#1a3a5c" strokeWidth="9" strokeLinecap="round" />

          {/* Filled arc */}
          <path
            d={ARC_PATH}
            fill="none"
            stroke="url(#gauge-grad)"
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={CIRCUM}
            strokeDashoffset={offset}
            filter="url(#gauge-glow)"
            style={{ transition: "stroke-dashoffset 1.6s cubic-bezier(0.25,0.46,0.45,0.94)" }}
          />

          {/* Tick marks */}
          {TICKS.map((tick, i) => (
            <line
              key={i}
              x1={tick.x1} y1={tick.y1}
              x2={tick.x2} y2={tick.y2}
              stroke={tick.isEnd ? "#f97316" : "#1e4976"}
              strokeWidth="2"
              strokeLinecap="round"
            />
          ))}

          {/* Center: animated percentage */}
          <text x={CX} y={CY + 12} textAnchor="middle" fontSize="40" fontWeight="900" fill="url(#gauge-grad)">{pct}%</text>
          <text x={CX} y={CY + 31} textAnchor="middle" fontSize="8.5" fill="#8aa4be" letterSpacing="2.5">EFFICIENCY</text>

          {/* Min/max labels */}
          <text x={sx - 6} y={sy + 18} textAnchor="middle" fontSize="8" fill="#4a6a8a">0%</text>
          <text x={ex + 6} y={ey + 18} textAnchor="middle" fontSize="8" fill="#f97316">100%</text>
        </svg>

        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-muted/60 -mt-2 mb-1">Thermal Efficiency</p>
      </div>

      {/* Metrics row */}
      <div className="grid grid-cols-4 border-t border-card-border">
        {[
          { label: "Flow Temp", value: "72°C" },
          { label: "Flow Rate", value: "4.2 m³/h" },
          { label: "Pressure", value: "3.1 bar" },
          { label: "Status", value: "Optimal", green: true },
        ].map((m, i) => (
          <div key={i} className={`px-2 py-3 text-center ${i < 3 ? "border-r border-card-border" : ""}`}>
            <div className={`text-[13px] font-black leading-none mb-1 ${m.green ? "text-green-400" : "text-foreground"}`}>
              {m.green && <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse mr-0.5 -translate-y-px" />}
              {m.value}
            </div>
            <div className="text-[8.5px] text-brand-muted/55 uppercase tracking-wide font-bold">{m.label}</div>
          </div>
        ))}
      </div>

      {/* Sparkline */}
      <div className="px-5 py-4 border-t border-card-border">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-[9px] font-black uppercase tracking-[0.18em] text-brand-muted/55">Heat Output — 20d</span>
          <span className="text-[10px] font-black text-accent">↑ 12% this week</span>
        </div>
        <Sparkline data={SPARK_DATA} />
      </div>

    </div>
  );
}
