# ui-svg-sparkline

Zero-dependency SVG sparkline, bar, and reference-band path generator with Catmull-Rom smoothing and tooltip points. Built with TypeScript for design systems, layouts, charts, and UI interaction, it runs locally in the browser and its test suite is fully testable offline.

## Problem

Tiny trend charts should not pull in a charting library. This generator produces path data, bar geometry, and a complete inline SVG string from a number array.

## Quickstart

1. Install:

```bash
npm install
```

2. Use it:

```ts
import { buildSparkline } from 'ui-svg-sparkline';

const svg = buildSparkline([3, 7, 5, 9], { width: 120, height: 36, smooth: true });
```

3. Run checks:

```bash
npm run lint && npm test && npm run build
```

## Architecture

Values scale into the padded viewport; smoothing converts points to cubic Béziers via Catmull-Rom tangents. Bars normalize to the max value, a reference line marks the mean, and every point carries a `<title>` tooltip.

## Usage

```ts
import { sparklinePath } from 'ui-svg-sparkline';

console.log(sparklinePath([1, 2, 3]));
```

## License

Apache-2.0. See [LICENSE](LICENSE).
