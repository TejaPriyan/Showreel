import test from 'node:test';
import assert from 'node:assert/strict';
import { parseShowreelParams, resolveReelSection } from '../src/utils/urlParams.js';

test('resolveReelSection maps reel query param to claude or neon', () => {
  assert.equal(resolveReelSection('neon'), 'neon');
  assert.equal(resolveReelSection('NEON'), 'neon');
  assert.equal(resolveReelSection('neon-pulse'), 'neon');
  assert.equal(resolveReelSection('swiss'), 'claude');
  assert.equal(resolveReelSection('claude'), 'claude');
  assert.equal(resolveReelSection(null), 'claude');
  assert.equal(resolveReelSection('unknown'), 'claude');
});

test('parseShowreelParams validates duration, speed, aspect, template, reel, and dock', () => {
  const neonParams = parseShowreelParams('?reel=neon&duration=10&speed=1.5&aspect=16:9&template=cyber3d&dock=hide');
  assert.deepEqual(neonParams, {
    activeSection: 'neon',
    activeTemplate: 'cyber3d',
    totalDuration: 10,
    currentAspect: '16:9',
    speed: 1.5,
    hideDock: true,
  });

  const invalidParams = parseShowreelParams('?reel=swiss&duration=99&speed=-2&aspect=4:3&template=missing');
  assert.deepEqual(invalidParams, {
    activeSection: 'claude',
    activeTemplate: 'claude',
    totalDuration: 30,
    currentAspect: '9:16',
    speed: 1,
    hideDock: false,
  });
});
