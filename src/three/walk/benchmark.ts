/** A wall-clock route through the centre aisle, with a steady sweep of the gaze. */
export const WARMUP_MS = 5000;
export const ROUTE_MS = 90000;

/** Start the measured route at an actual frame, not at a warmup deadline between frames. */
export function routeClock(now: number, warmupStarted: number, routeStarted?: number) {
  const start = routeStarted ?? (now - warmupStarted >= WARMUP_MS ? now : undefined);
  return {
    routeStarted: start,
    warmupElapsed: (start ?? now) - warmupStarted,
    elapsed: start === undefined ? -1 : now - start,
  };
}

export function routePose(elapsed: number, from: number, to: number) {
  const t = Math.max(0, Math.min(1, elapsed / ROUTE_MS));
  return {
    x: from + (to - from) * t,
    z: 0,
    yaw: -Math.PI / 2 + 1.36 * Math.sin(t * 14 * Math.PI),
  };
}

const round = (n: number) => Math.round(n * 100) / 100;
export function summarise(gaps: number[]) {
  if (!gaps.length || gaps.some((gap) => !Number.isFinite(gap) || gap <= 0)) return null;
  const sorted = [...gaps].sort((a, b) => a - b);
  const total = gaps.reduce((a, b) => a + b, 0);
  const percentile = (p: number) => round(sorted[Math.ceil(p * sorted.length) - 1]);
  return {
    intervals: gaps.length,
    sampled_ms: round(total),
    fps: round(1000 * gaps.length / total),
    p50_ms: percentile(0.5),
    p95_ms: percentile(0.95),
    p99_ms: percentile(0.99),
    max_ms: round(sorted[sorted.length - 1]),
    over_50_ms: gaps.filter((n) => n > 50).length,
  };
}

/** A result is comparable only if every hall was sampled in order and there are usable intervals. */
export function completeRoute(halls: readonly number[], expected: readonly number[], gaps: readonly number[]): boolean {
  const seen = halls.filter((hall, i) => i === 0 || hall !== halls[i - 1]);
  return seen.length === expected.length && seen.every((hall, i) => hall === expected[i])
    && gaps.length > 0 && gaps.every((gap) => Number.isFinite(gap) && gap > 0);
}
