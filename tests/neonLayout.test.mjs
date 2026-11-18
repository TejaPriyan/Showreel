import test from 'node:test';
import assert from 'node:assert/strict';
import { createNeonLayout } from '../src/utils/neonLayout.js';

test('createNeonLayout generates stable matrix streams, radar dots, and burst particles', () => {
  let seed = 0.25;
  const deterministicRng = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  const layout = createNeonLayout(deterministicRng);
  assert.equal(layout.dataStreams.length, 12);
  for (const col of layout.dataStreams) {
    assert.equal(col.text.length, 18);
    assert.match(col.delay, /^\d+\.\d{2}s$/);
    assert.match(col.speed, /^\d+\.\d{3}s$/);
  }

  assert.equal(layout.radarDots.length, 8);
  for (const dot of layout.radarDots) {
    assert.ok(Number.isFinite(dot.cx) && dot.cx >= 30 && dot.cx <= 270);
    assert.ok(Number.isFinite(dot.cy) && dot.cy >= 30 && dot.cy <= 270);
  }

  assert.equal(layout.burstParticles.length, 20);
  assert.equal(layout.burstParticles[0].angle, '0deg');
  assert.equal(layout.burstParticles[19].angle, '342deg');
});
