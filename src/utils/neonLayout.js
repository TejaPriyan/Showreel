const MATRIX_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*';
const RADAR_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

/**
 * Precompute stable visual layout values for NeonPulseChapters so 60FPS re-renders
 * never mutate matrix streams, speeds, radar dots, or particle offsets.
 */
export function createNeonLayout(rng = Math.random) {
  const dataStreams = Array.from({ length: 12 }, (_, i) => ({
    text: Array.from(
      { length: 18 },
      () => MATRIX_CHARS[Math.floor(rng() * MATRIX_CHARS.length)]
    ).join(''),
    delay: `${(i * 0.12).toFixed(2)}s`,
    speed: `${(1.5 + rng() * 1.5).toFixed(3)}s`,
  }));

  const radarDots = RADAR_ANGLES.map((deg) => {
    const r = 60 + rng() * 50;
    const rad = (deg * Math.PI) / 180;
    return {
      deg,
      cx: Number((150 + r * Math.cos(rad)).toFixed(2)),
      cy: Number((150 + r * Math.sin(rad)).toFixed(2)),
    };
  });

  const burstParticles = Array.from({ length: 20 }, (_, i) => ({
    angle: `${i * 18}deg`,
    dist: `${(40 + rng() * 60).toFixed(2)}%`,
    delay: `${(i * 0.05).toFixed(2)}s`,
  }));

  return { dataStreams, radarDots, burstParticles };
}
