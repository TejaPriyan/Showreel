import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';

/**
 * Probe whether global `ffmpeg` is executable on PATH.
 */
export function hasGlobalFfmpeg() {
  try {
    const res = spawnSync('ffmpeg', ['-version'], { stdio: 'ignore' });
    return res.status === 0;
  } catch {
    return false;
  }
}

/**
 * Load `ffmpeg-static` binary path only if the executable actually exists on disk.
 */
export async function loadFfmpegStaticPath() {
  try {
    const mod = await import('ffmpeg-static');
    const candidate = mod.default || null;
    if (candidate && existsSync(candidate)) {
      return candidate;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Resolve ffmpeg executable: prefer global `ffmpeg` on PATH if present,
 * otherwise fall back to `ffmpeg-static`.
 */
export async function resolveFfmpegBinary({
  probeGlobal = hasGlobalFfmpeg,
  loadStatic = loadFfmpegStaticPath,
} = {}) {
  if (probeGlobal()) {
    return 'ffmpeg';
  }
  const staticPath = await loadStatic();
  if (staticPath) {
    return staticPath;
  }
  throw new Error(
    'ffmpeg binary not found on PATH and ffmpeg-static binary is unavailable. Install ffmpeg or run npm install without --ignore-scripts.'
  );
}
