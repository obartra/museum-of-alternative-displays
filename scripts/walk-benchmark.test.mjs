import test from 'node:test';
import assert from 'node:assert/strict';
import { ROUTE_MS, WARMUP_MS, routePose, summarise } from '../src/three/walk/benchmark.ts';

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
  assert.deepEqual(summarise(samples), { intervals: 5, fps: 33.33, p50_ms: 20, p95_ms: 60, p99_ms: 60, max_ms: 60, over_50_ms: 1 });
  assert.deepEqual(samples, [60, 10, 20, 50, 10]);
  assert.equal(summarise([]), null);
  assert.equal(summarise([0]).fps, null);
});
