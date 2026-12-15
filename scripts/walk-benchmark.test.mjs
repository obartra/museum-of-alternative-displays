import test from 'node:test';
import assert from 'node:assert/strict';
import { ROUTE_MS, WARMUP_MS, completeRoute, routeClock, routePose, summarise } from '../src/three/walk/benchmark.ts';

test('route stays on the aisle and clamps at both ends', () => {
  assert.equal(WARMUP_MS + ROUTE_MS, 95000);
  const from = 1.7, to = 181.3;
  assert.equal(routePose(-100, from, to).x, from);
  assert.equal(routePose(ROUTE_MS + 100, from, to).x, to);
  let previous = from;
  for (let t = 0; t <= ROUTE_MS; t += 100) {
    const pose = routePose(t, from, to);
    assert.equal(pose.z, 0);
    assert.ok(pose.x >= previous && pose.x <= to);
    assert.ok(Math.abs(pose.yaw + Math.PI / 2) <= 1.36 + 1e-12);
    previous = pose.x;
  }
});

test('summarises intervals without mutating the samples', () => {
  const samples = [60, 10, 20, 50, 10];
  assert.deepEqual(summarise(samples), { intervals: 5, sampled_ms: 150, fps: 33.33, p50_ms: 20, p95_ms: 60, p99_ms: 60, max_ms: 60, over_50_ms: 1 });
  assert.deepEqual(samples, [60, 10, 20, 50, 10]);
  assert.equal(summarise([]), null);
  assert.equal(summarise([0]), null);
  assert.equal(summarise([NaN]), null);
  assert.equal(summarise([-5, 15]), null);
  assert.equal(summarise([Infinity]), null);
});

test('invalidates missing, reordered or unsampled halls', () => {
  const expected = [1, 2, 3, 4, 5, 6, 7];
  assert.equal(completeRoute([1, 1, 2, 3, 4, 5, 6, 7], expected, [16, 18]), true);
  assert.equal(completeRoute([1, 2, 3, 5, 6, 7], expected, [16]), false);
  assert.equal(completeRoute([1, 3, 2, 4, 5, 6, 7], expected, [16]), false);
  assert.equal(completeRoute([1, 2, 1, 3, 4, 5, 6, 7], expected, [16]), false);
  assert.equal(completeRoute([...expected, 6], expected, [16]), false);
  assert.equal(completeRoute(expected, expected, []), false);
  assert.equal(completeRoute(expected, expected, [0]), false);
});

test('a delayed first frame after warmup starts a full measured route', () => {
  assert.deepEqual(routeClock(4000, 1000), { routeStarted: undefined, warmupElapsed: 3000, elapsed: -1 });
  assert.deepEqual(routeClock(16000, 1000), { routeStarted: 16000, warmupElapsed: 15000, elapsed: 0 });
  assert.deepEqual(routeClock(106500, 1000, 16000), { routeStarted: 16000, warmupElapsed: 15000, elapsed: 90500 });
});
