import test from 'node:test';
import assert from 'node:assert/strict';
import {
  selectRecorderMimeType,
  getExportExtension,
  computeExportProgress,
  isTimelineExportComplete,
} from '../src/utils/exportHelpers.js';

test('selectRecorderMimeType chooses best supported codec fallback', () => {
  const vp9Only = selectRecorderMimeType((m) => m === 'video/webm;codecs=vp9');
  assert.equal(vp9Only, 'video/webm;codecs=vp9');

  const mp4Only = selectRecorderMimeType((m) => m === 'video/mp4');
  assert.equal(mp4Only, 'video/mp4');

  const noneSupported = selectRecorderMimeType(() => false);
  assert.equal(noneSupported, null);
  assert.equal(selectRecorderMimeType(null), null);
});

test('getExportExtension derives mp4 or webm from MIME type', () => {
  assert.equal(getExportExtension('video/mp4;codecs=avc1'), 'mp4');
  assert.equal(getExportExtension('video/webm;codecs=vp9'), 'webm');
  assert.equal(getExportExtension(null), 'webm');
});

test('isTimelineExportComplete uses normalized progress so 10s/15s exports are not cut short', () => {
  // Master timeline runs 0..30; at 3.33s into a 10s export, master time is 10 but progress is 0.333
  const midTenSecTimeline = {
    time: () => 10,
    progress: () => 1 / 3,
    isActive: () => true,
  };
  assert.equal(computeExportProgress(midTenSecTimeline), 33);
  assert.equal(isTimelineExportComplete(midTenSecTimeline, 3333), false);

  const finishedTimeline = {
    time: () => 30,
    progress: () => 1,
    isActive: () => false,
  };
  assert.equal(computeExportProgress(finishedTimeline), 100);
  assert.equal(isTimelineExportComplete(finishedTimeline, 10000), true);

  // Inactive timeline stops safely after startup grace window, or immediately when null
  assert.equal(isTimelineExportComplete({ progress: () => 0.2, isActive: () => false }, 100), false);
  assert.equal(isTimelineExportComplete({ progress: () => 0.2, isActive: () => false }, 500), true);
  assert.equal(isTimelineExportComplete(null, 0), true);
});
