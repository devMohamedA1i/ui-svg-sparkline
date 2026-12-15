import { describe, expect, it } from 'vitest';
import { barRects, buildSparkline, sparklinePath, sparklinePoints } from '../src/sparkline';

describe('svg sparkline', () => {
  it('scales points into the viewport', () => {
    const points = sparklinePoints([0, 5, 10], { width: 100, height: 32, padding: 2 });
    expect(points[0]).toMatchObject({ x: 2, y: 30 });
    expect(points[2]).toMatchObject({ x: 98, y: 2 });
    expect(sparklinePath([0, 10])).toContain('L');
  });

  it('smooths and builds bars', () => {
    expect(sparklinePath([1, 3, 2, 4], { smooth: true })).toContain('C');
    const bars = barRects([0, 5, 10]);
    expect(bars[2]!.height).toBeGreaterThan(bars[1]!.height);
    expect(bars[0]!.height).toBe(0);
  });

  it('renders an svg string with tooltips', () => {
    const svg = buildSparkline([1, 2, 3]);
    expect(svg.startsWith('<svg')).toBe(true);
    expect(svg).toContain('<title>2</title>');
  });
});
