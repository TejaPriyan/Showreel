import { ASPECT_RATIOS, DEFAULT_ASPECT, TEMPLATES, TOTAL_DURATION } from '../config.js';

export const SUPPORTED_DURATIONS = [10, 15, 20, 30];

/**
 * Resolve `?reel=` search parameter into an internal section id ('claude' | 'neon').
 */
export function resolveReelSection(reelParam) {
  if (typeof reelParam !== 'string') return 'claude';
  const normalized = reelParam.trim().toLowerCase();
  if (normalized === 'neon' || normalized === 'neon-pulse' || normalized === 'cyberpunk') {
    return 'neon';
  }
  return 'claude';
}

/**
 * Parse initial studio configuration safely from URL query string.
 */
export function parseShowreelParams(search = '') {
  const queryParams = new URLSearchParams(search || '');
  const urlDuration = Number(queryParams.get('duration'));
  const urlSpeed = Number(queryParams.get('speed'));
  const urlAspect = queryParams.get('aspect');
  const urlTemplate = queryParams.get('template');
  const urlReel = queryParams.get('reel');

  return {
    activeSection: resolveReelSection(urlReel),
    activeTemplate: urlTemplate && TEMPLATES[urlTemplate] ? urlTemplate : 'claude',
    totalDuration: SUPPORTED_DURATIONS.includes(urlDuration) ? urlDuration : TOTAL_DURATION,
    currentAspect: urlAspect && ASPECT_RATIOS[urlAspect] ? urlAspect : DEFAULT_ASPECT,
    speed: Number.isFinite(urlSpeed) && urlSpeed > 0 ? urlSpeed : 1,
    hideDock: queryParams.get('dock') === 'hide',
  };
}
