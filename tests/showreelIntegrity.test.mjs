import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => readFileSync(path.join(root, rel), 'utf8');

test('index.html and StudioDock use relative ./ asset paths and existing public files', () => {
  const html = read('index.html');
  assert.doesNotMatch(html, /href="\/(favicon|apple-touch-icon|manifest)/);
  assert.match(html, /href="\.\/favicon\.svg"/);
  assert.match(html, /href="\.\/favicon\.ico"/);
  assert.match(html, /href="\.\/manifest\.json"/);

  const dock = read('src/components/StudioDock.jsx');
  assert.doesNotMatch(dock, /href="\/teja-priyan-9-16-10s\.mp4"/);
  assert.match(dock, /href="\.\/teja-priyan-9-16-10s\.mp4"/);

  for (const asset of [
    'public/favicon.svg',
    'public/favicon.ico',
    'public/favicon-16x16.png',
    'public/favicon-32x32.png',
    'public/apple-touch-icon.png',
    'public/manifest.json',
    'public/teja-priyan-9-16-10s.mp4',
  ]) {
    assert.equal(existsSync(path.join(root, asset)), true, `Missing asset: ${asset}`);
  }
});

test('no duplicate root icon files remain and .gitignore protects .env files', () => {
  for (const dup of ['apple-touch-icon.png', 'favicon-16x16.png', 'favicon-32x32.png', 'favicon.ico']) {
    assert.equal(existsSync(path.join(root, dup)), false, `Duplicate root icon should be removed: ${dup}`);
  }
  const gitignore = read('.gitignore');
  assert.match(gitignore, /^\.env$/m);
  assert.match(gitignore, /^\.env\.\*$/m);
});

test('App.jsx, NeonPulseChapters.jsx, and Scene.js preserve required safety invariants', () => {
  const app = read('src/App.jsx');
  assert.match(app, /if \(activeSectionRef\.current !== 'claude' \|\| !showreelRef\.current \|\| !chaptersRef\.current\) return;/);
  assert.match(app, /parseShowreelParams/);
  assert.match(app, /getActiveTimeline/);
  assert.match(app, /tl\.timeScale\(speed \* \(30 \/ totalDuration\)\)/);

  const neon = read('src/components/NeonPulseChapters.jsx');
  assert.match(neon, /useMemo\(\(\) => createNeonLayout\(\), \[\]\)/);
  assert.doesNotMatch(neon, /Math\.random\(/);

  const scene = read('src/Scene.js');
  assert.match(scene, /for \(let i = 0; i < count; i\+\+\) \{/);
  assert.match(scene, /if \(panel\.userData\.hasPhoto\) return;/);
  assert.match(scene, /disposeParticleTexture\(\)/);
  assert.match(scene, /this\.composer\.dispose\?\.\(\)/);
});
