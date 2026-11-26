/**
 * Pure 3D rotation & hinge math helpers shared across Portfolio3DHub and
 * BackgroundLaptopStage to guarantee jitter-free, clamp-safe 3D motion.
 */

export function normalizePositiveAngle(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

/**
 * Computes the active front-facing card index on a Y-axis cylindrical ring
 * where card `i` sits at `rotateY(i * angleStep) translateZ(radius)`.
 */
export function computeActiveRingIndex(
  ringRotationDeg: number,
  cardCount: number
): number {
  if (cardCount <= 0) return 0;
  const angleStep = 360 / cardCount;
  const normalized = normalizePositiveAngle(-ringRotationDeg);
  return Math.round(normalized / angleStep) % cardCount;
}

/**
 * Returns the shortest signed angular delta in [-180, 180) from any arbitrary
 * accumulated ring rotation (including multi-turn negative/positive values)
 * to bring `targetIndex` straight to the front.
 */
export function shortestAngleDeltaDeg(
  currentRotationDeg: number,
  targetIndex: number,
  cardCount: number
): number {
  if (cardCount <= 0) return 0;
  const angleStep = 360 / cardCount;
  const desiredMod = normalizePositiveAngle(-targetIndex * angleStep);
  const currentMod = normalizePositiveAngle(currentRotationDeg);
  return (((desiredMod - currentMod) % 360) + 540) % 360 - 180;
}

/**
 * Keeps the 3D laptop lid hinge strictly within physical mechanical travel
 * (-178.5deg flush shut to -70deg wide open) so scroll + intro + X-Ray deltas
 * can never hyper-extend the display backwards through the rear spine.
 */
export function clampLaptopLidAngle(rawAngleDeg: number): number {
  return Math.max(-178.5, Math.min(-70, rawAngleDeg));
}
