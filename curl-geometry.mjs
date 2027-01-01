// Adapted from BARAKAH Quran reader v8's page-turn geometry.
// This independent module contains no scripture, translations, or application data.
const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
export function curlFrame({ width, progress, direction = 1, slices = 16 }) {
  if (!Number.isFinite(width) || width <= 0) throw new RangeError('width must be positive');
  if (!Number.isFinite(progress) || progress < 0 || progress > 1) throw new RangeError('progress must be between 0 and 1');
  if (direction !== 1 && direction !== -1) throw new RangeError('direction must be 1 or -1');
  if (!Number.isInteger(slices) || slices < 2 || slices > 64) throw new RangeError('slices must be an integer from 2 to 64');
  const ease = .5 - .5 * Math.cos(Math.PI * progress);
  const theta = Math.PI * (direction === 1 ? ease : 1 - ease);
  const bend = 1.05 * Math.sin(theta);
  const stripWidth = width / slices;
  let x = 0, z = 0;
  const strips = Array.from({ length: slices }, (_, i) => {
    const angle = theta + bend * (Math.pow((i + .5) / slices, 1.3) - .44);
    const strip = {
      x, z, angle, width: stripWidth,
      shade: clamp(Math.sin(theta) * (.08 + .19 * Math.abs(Math.sin(angle)) * (.4 + .6 * i / slices)), 0, 1)
    };
    x += stripWidth * Math.cos(angle);
    z += stripWidth * Math.sin(angle);
    return strip;
  });
  return { strips, edge: { x, z }, shadow: Math.sin(theta) * .33 };
}
export function curlKeyframes({ width, direction = 1, slices = 16, steps = 56 }) {
  if (!Number.isInteger(steps) || steps < 1 || steps > 240) throw new RangeError('steps must be an integer from 1 to 240');
  return Array.from({ length: steps + 1 }, (_, step) => ({
    offset: step / steps,
    ...curlFrame({ width, direction, slices, progress: step / steps })
  }));
}
