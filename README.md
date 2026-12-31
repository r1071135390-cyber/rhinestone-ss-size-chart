# rhinestone-ss-size-chart

Zero-dependency rhinestone stone size chart and stone count estimator for JavaScript. Convert SS stone sizes to millimetres, map millimetres back to the closest SS size, and estimate how many stones you need to fill a rectangular area — no dependencies, pure functions.

## Install

```bash
npm install rhinestone-ss-size-chart
```

## Usage

CommonJS:

```js
const { SS_SIZES, ssToMm, mmToSs, estimateStoneCount } = require('rhinestone-ss-size-chart');
```

ESM:

```js
import { SS_SIZES, ssToMm, mmToSs, estimateStoneCount } from 'rhinestone-ss-size-chart';
```

### SS size chart

Real-world flatback (hotfix) rhinestone diameters in millimetres:

| SS   | mm  |
|------|-----|
| SS6  | 2.0 |
| SS10 | 2.7 |
| SS16 | 3.8 |
| SS20 | 4.6 |
| SS30 | 6.3 |
| SS34 | 7.0 |

### `ssToMm(ss)`

```js
ssToMm(16);      // 3.8
ssToMm('SS20');  // 4.6
ssToMm('ss30');  // 6.3
ssToMm(99);      // null (unknown size)
```

### `mmToSs(mm)`

```js
mmToSs(4.0);  // 16 (closest to SS16 = 3.8 mm)
mmToSs(7.0);  // 34
mmToSs(-1);   // null (invalid input)
```

### `estimateStoneCount({ widthMm, heightMm, ss, coverage })`

Square-grid estimate of how many stones fit a rectangular area. `coverage` is the fraction of the grid actually filled (default `0.75`).

```js
estimateStoneCount({ widthMm: 100, heightMm: 50, ss: 'SS16' });
// 254 — 26 cols × 13 rows = 338 grid cells × 0.75

estimateStoneCount({ widthMm: 200, heightMm: 90, ss: 20, coverage: 0.9 });
// 735
```

All functions are pure and the package has zero dependencies.

## License

MIT
