export interface SparklineOptions {
  width?: number;
  height?: number;
  padding?: number;
  stroke?: string;
  fill?: string;
  smooth?: boolean;
}

export interface DataPoint {
  x: number;
  y: number;
  value: number;
}

function round2(v: number): number {
  return Math.round(v * 100) / 100;
}

export function sparklinePoints(values: number[], opts: SparklineOptions = {}): DataPoint[] {
  const width = opts.width ?? 100;
  const height = opts.height ?? 32;
  const pad = opts.padding ?? 2;
  if (values.length === 0) return [];
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const xStep = values.length > 1 ? (width - pad * 2) / (values.length - 1) : 0;
  return values.map((value, i) => ({
    x: round2(pad + i * xStep),
    y: round2(height - pad - ((value - min) / range) * (height - pad * 2)),
    value,
  }));
}

export function sparklinePath(values: number[], opts: SparklineOptions = {}): string {
  const points = sparklinePoints(values, opts);
  if (points.length === 0) return '';
  if (!opts.smooth || points.length < 3) {
    return points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
  }
  let d = `M${points[0]!.x},${points[0]!.y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)]!;
    const p1 = points[i]!;
    const p2 = points[i + 1]!;
    const p3 = points[Math.min(points.length - 1, i + 2)]!;
    const c1x = round2(p1.x + (p2.x - p0.x) / 6);
    const c1y = round2(p1.y + (p2.y - p0.y) / 6);
    const c2x = round2(p2.x - (p3.x - p1.x) / 6);
    const c2y = round2(p2.y - (p3.y - p1.y) / 6);
    d += ` C${c1x},${c1y} ${c2x},${c2y} ${p2.x},${p2.y}`;
  }
  return d;
}

export interface BarRect {
  x: number;
  y: number;
  width: number;
  height: number;
  value: number;
}

export function barRects(values: number[], opts: SparklineOptions = {}): BarRect[] {
  const width = opts.width ?? 100;
  const height = opts.height ?? 32;
  const pad = opts.padding ?? 2;
  if (values.length === 0) return [];
  const max = Math.max(...values, 1);
  const barWidth = (width - pad * 2) / values.length;
  return values.map((value, i) => {
    const h = ((Math.max(0, value)) / max) * (height - pad * 2);
    return {
      x: round2(pad + i * barWidth),
      y: round2(height - pad - h),
      width: round2(barWidth * 0.8),
      height: round2(h),
      value,
    };
  });
}

export function referenceBand(values: number[], opts: SparklineOptions = {}): { y: number; height: number } {
  const height = opts.height ?? 32;
  const pad = opts.padding ?? 2;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const avg = values.reduce((a, b) => a + b, 0) / (values.length || 1);
  const range = max - min || 1;
  const yFor = (v: number): number => height - pad - ((v - min) / range) * (height - pad * 2);
  return { y: round2(yFor(avg)), height: round2(Math.abs(yFor(max) - yFor(min))) };
}

export function buildSparkline(values: number[], opts: SparklineOptions = {}): string {
  const width = opts.width ?? 100;
  const height = opts.height ?? 32;
  const stroke = opts.stroke ?? '#2563eb';
  const fill = opts.fill ?? 'none';
  const path = sparklinePath(values, opts);
  const points = sparklinePoints(values, opts);
  const band = values.length ? referenceBand(values, opts) : null;
  const bandRect = band
    ? `<rect x="0" y="${band.y}" width="${width}" height="1" fill="#94a3b8" opacity="0.7"/>`
    : '';
  const dots = points
    .map((p) => `<circle cx="${p.x}" cy="${p.y}" r="1.5" fill="${stroke}"><title>${p.value}</title></circle>`)
    .join('');
  return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">${bandRect}<path d="${path}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>${dots}</svg>`;
}
