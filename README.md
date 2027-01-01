# BARAKAH Folio Motion

A small, dependency-free JavaScript geometry module derived from the physical page-turn algorithm used in BARAKAH Quran Reader v8. It produces connected strips, continuous curvature, shadow intensity and time-based keyframes for both forward and reverse turns.

This is an early independent extraction, not the complete BARAKAH application. No Quran text, translations, fonts, media, accounts, credentials or private application files are included. The demonstration uses synthetic page numbers. Public adoption is not claimed.

## Run locally

Requires Node.js with the built-in test runner. No installation of npm dependencies is needed.

```sh
npm test
python3 -m http.server 8000
```

Open http://localhost:8000/ in your browser. The demo respects reduced-motion preferences. It illustrates the geometry only, not the full reader's text-preserving front/back compositing.

## API

```js
import { curlFrame, curlKeyframes } from './curl-geometry.mjs';
const frame = curlFrame({ width: 320, progress: 0.5, direction: 1, slices: 16 });
const frames = curlKeyframes({ width: 320, direction: -1, steps: 56 });
```

Each frame contains strip positions in pixels, rotation angles in radians, local shade opacity, edge position, and overall shadow. Width must be positive; progress must lie in [0,1]; direction is 1 (forward) or -1 (reverse).

## Project status

Initial extraction. Planned: independent browser integration tests, responsive demo refinements, examples for document viewers, and issue-driven improvements. Released as an early-stage open-source module under the MIT license. No claims of existing external usage.

## License

MIT; see [LICENSE](LICENSE). Contributions are welcome via issues and pull requests.
