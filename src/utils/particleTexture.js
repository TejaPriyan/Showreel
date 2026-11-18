import * as THREE from 'three';

let cached = null;

// A soft radial-gradient dot, generated once and reused for every particle
// system. Avoids square, harsh-edged GL points.
export function getParticleTexture() {
  if (cached) return cached;

  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const gradient = ctx.createRadialGradient(
    size / 2, size / 2, 0,
    size / 2, size / 2, size / 2
  );
  gradient.addColorStop(0, 'rgba(255,255,255,1)');
  gradient.addColorStop(0.35, 'rgba(255,255,255,0.75)');
  gradient.addColorStop(1, 'rgba(255,255,255,0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  cached = texture;
  return texture;
}

/**
 * Dispose the shared radial particle texture and clear the module cache so
 * subsequent mounts recreate a fresh GPU texture cleanly.
 */
export function disposeParticleTexture() {
  if (cached) {
    cached.dispose();
    cached = null;
  }
}
