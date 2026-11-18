import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveFfmpegBinary } from '../scripts/ffmpegResolver.mjs';

test('resolveFfmpegBinary prefers global ffmpeg when available and falls back to ffmpeg-static', async () => {
  const globalBin = await resolveFfmpegBinary({
    probeGlobal: () => true,
    loadStatic: async () => '/fake/static/ffmpeg',
  });
  assert.equal(globalBin, 'ffmpeg');

  const staticBin = await resolveFfmpegBinary({
    probeGlobal: () => false,
    loadStatic: async () => '/fake/static/ffmpeg',
  });
  assert.equal(staticBin, '/fake/static/ffmpeg');

  await assert.rejects(
    resolveFfmpegBinary({
      probeGlobal: () => false,
      loadStatic: async () => null,
    }),
    /ffmpeg binary not found/i
  );
});

test('ffmpeg-static package resolves a platform binary path string', async () => {
  const mod = await import('ffmpeg-static');
  assert.equal(typeof mod.default, 'string');
  assert.ok(mod.default.length > 0);
});
