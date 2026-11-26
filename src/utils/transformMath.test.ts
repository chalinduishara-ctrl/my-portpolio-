import test from "node:test";
import assert from "node:assert/strict";
import {
  clampLaptopLidAngle,
  computeActiveRingIndex,
  normalizePositiveAngle,
  shortestAngleDeltaDeg,
} from "./transformMath";

test("normalizePositiveAngle maps negative and multi-turn angles into [0, 360)", () => {
  assert.equal(normalizePositiveAngle(0), 0);
  assert.equal(normalizePositiveAngle(-60), 300);
  assert.equal(normalizePositiveAngle(-720), 0);
  assert.equal(normalizePositiveAngle(785), 65);
});

test("computeActiveRingIndex resolves active index cleanly across negative spins", () => {
  assert.equal(computeActiveRingIndex(0, 6), 0);
  assert.equal(computeActiveRingIndex(-60, 6), 1);
  assert.equal(computeActiveRingIndex(-360, 6), 0);
  assert.equal(computeActiveRingIndex(-420, 6), 1);
  assert.equal(computeActiveRingIndex(60, 6), 5);
});

test("shortestAngleDeltaDeg always picks shortest arc in [-180, 180) even after multi-turn spin", () => {
  // From -710deg (10deg past 0), targeting index 0 (0deg mod) should only rotate -10deg, not +350deg
  const delta1 = shortestAngleDeltaDeg(-710, 0, 6);
  assert.equal(delta1, -10);

  // From +750deg (+30deg), targeting index 5 (-300deg mod = +60deg) should rotate +30deg
  const delta2 = shortestAngleDeltaDeg(750, 5, 6);
  assert.equal(delta2, 30);

  // Maximum wrap stays inside [-180, 180)
  for (let deg = -1080; deg <= 1080; deg += 37) {
    for (let idx = 0; idx < 6; idx++) {
      const d = shortestAngleDeltaDeg(deg, idx, 6);
      assert.ok(d >= -180 && d < 180, `Expected ${d} in [-180, 180)`);
      const landed = normalizePositiveAngle(deg + d);
      const expected = normalizePositiveAngle(-idx * 60);
      assert.ok(
        Math.abs(landed - expected) < 1e-9 ||
          Math.abs(Math.abs(landed - expected) - 360) < 1e-9
      );
    }
  }
});

test("clampLaptopLidAngle prevents hinge hyper-extension or clipping", () => {
  assert.equal(clampLaptopLidAngle(-190), -178.5);
  assert.equal(clampLaptopLidAngle(-178.5), -178.5);
  assert.equal(clampLaptopLidAngle(-102), -102);
  assert.equal(clampLaptopLidAngle(2), -70);
  assert.equal(clampLaptopLidAngle(-74 + 76), -70);
});
