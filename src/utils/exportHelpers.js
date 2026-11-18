export const RECORDER_MIME_CANDIDATES = [
  'video/webm;codecs=vp9,opus',
  'video/webm;codecs=vp9',
  'video/webm;codecs=vp8,opus',
  'video/webm;codecs=vp8',
  'video/webm',
  'video/mp4',
];

/**
 * Select the highest-priority supported MediaRecorder MIME type, or null if none reported.
 */
export function selectRecorderMimeType(isTypeSupported) {
  if (typeof isTypeSupported !== 'function') return null;
  for (const candidate of RECORDER_MIME_CANDIDATES) {
    try {
      if (isTypeSupported(candidate)) return candidate;
    } catch {
      // Ignore browser-specific errors probing unsupported MIME strings
    }
  }
  return null;
}

/**
 * Derive file extension from a MediaRecorder MIME type string.
 */
export function getExportExtension(mimeType) {
  if (typeof mimeType === 'string' && mimeType.toLowerCase().includes('mp4')) {
    return 'mp4';
  }
  return 'webm';
}

/**
 * Compute integer export progress percentage (0..100) from normalized GSAP timeline progress.
 */
export function computeExportProgress(timeline) {
  if (!timeline || typeof timeline.progress !== 'function') return 0;
  const pct = Math.floor(timeline.progress() * 100);
  return Math.max(0, Math.min(100, pct));
}

/**
 * Determine whether an in-browser recording pass has completed or stopped.
 * Uses normalized timeline progress (>= 1) instead of comparing master time against totalDuration,
 * because the GSAP master timeline runs 0..30 regardless of scaled duration (10s/15s/20s/30s).
 */
export function isTimelineExportComplete(timeline, elapsedMs = 0) {
  if (!timeline) return true;
  if (typeof timeline.progress === 'function' && timeline.progress() >= 1) {
    return true;
  }
  if (typeof timeline.isActive === 'function' && !timeline.isActive() && elapsedMs > 250) {
    return true;
  }
  return false;
}
