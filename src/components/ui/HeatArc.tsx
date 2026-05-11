import { useMemo } from "react";

interface Segment {
  d: string;
  fill: string;
  index: number;
}

interface HeatArcProps {
  className?: string;
  size?: number;
}

export function HeatArc({ className, size = 440 }: HeatArcProps) {
  const numRings = 4;
  const numSegments = 8;
  const cx = size / 2;
  const cy = size / 2;
  const scale = size / 440;
  const innerRadius = 58 * scale;
  const ringWidth = 36 * scale;
  const ringGap = 7 * scale;
  const totalArc = 265;
  const startAngleDeg = 312;
  const segGapDeg = 3.5;

  // Logo colors: orange (top-right) → deep navy-blue (bottom-right)
  const colorStops = [
    [249, 115, 22],   // #f97316 orange
    [234, 88, 12],    // #ea580c dark orange
    [180, 83, 9],     // transition
    [109, 40, 217],   // purple mid
    [37, 99, 235],    // #2563eb blue
    [30, 64, 175],    // #1e40af deep blue
    [23, 37, 84],     // #172554 navy
    [14, 41, 65],     // darkest navy
  ];

  const segments = useMemo<Segment[]>(() => {
    const result: Segment[] = [];

    for (let r = 0; r < numRings; r++) {
      const r1 = innerRadius + r * (ringWidth + ringGap);
      const r2 = r1 + ringWidth;

      for (let s = 0; s < numSegments; s++) {
        const segSpan = totalArc / numSegments;
        const segStartDeg = startAngleDeg - s * segSpan;
        const segEndDeg = segStartDeg - segSpan + segGapDeg;

        const toRad = (d: number) => (d * Math.PI) / 180;

        const x1 = cx + r2 * Math.cos(toRad(segStartDeg));
        const y1 = cy + r2 * Math.sin(toRad(segStartDeg));
        const x2 = cx + r2 * Math.cos(toRad(segEndDeg));
        const y2 = cy + r2 * Math.sin(toRad(segEndDeg));
        const x3 = cx + r1 * Math.cos(toRad(segEndDeg));
        const y3 = cy + r1 * Math.sin(toRad(segEndDeg));
        const x4 = cx + r1 * Math.cos(toRad(segStartDeg));
        const y4 = cy + r1 * Math.sin(toRad(segStartDeg));

        const arcDeg = segSpan - segGapDeg;
        const largeArc = arcDeg > 180 ? 1 : 0;

        const d = [
          `M ${x1.toFixed(1)} ${y1.toFixed(1)}`,
          `A ${r2.toFixed(1)} ${r2.toFixed(1)} 0 ${largeArc} 0 ${x2.toFixed(1)} ${y2.toFixed(1)}`,
          `L ${x3.toFixed(1)} ${y3.toFixed(1)}`,
          `A ${r1.toFixed(1)} ${r1.toFixed(1)} 0 ${largeArc} 1 ${x4.toFixed(1)} ${y4.toFixed(1)}`,
          "Z",
        ].join(" ");

        // Interpolate color by segment index (0=orange top, 7=blue bottom)
        const t = s / (numSegments - 1);
        const stopIndex = t * (colorStops.length - 1);
        const lo = Math.floor(stopIndex);
        const hi = Math.min(lo + 1, colorStops.length - 1);
        const blend = stopIndex - lo;
        const color = [0, 1, 2].map((i) =>
          Math.round(colorStops[lo][i] + (colorStops[hi][i] - colorStops[lo][i]) * blend)
        );
        const fill = `rgb(${color.join(",")})`;

        const index = r * numSegments + s;
        result.push({ d, fill, index });
      }
    }
    return result;
  }, [cx, cy, innerRadius, ringWidth, ringGap]);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <filter id="arc-glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {segments.map((seg) => (
        <path
          key={seg.index}
          d={seg.d}
          fill={seg.fill}
          filter="url(#arc-glow)"
          style={{
            animation: `arc-segment-in 0.6s ease forwards`,
            animationDelay: `${seg.index * 0.025}s`,
            opacity: 0,
          }}
        />
      ))}
    </svg>
  );
}
