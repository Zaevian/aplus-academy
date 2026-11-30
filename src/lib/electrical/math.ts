/**
 * Math and physics used by Electrical Level 3.
 * Forces in newtons, charges in coulombs, distances in meters, angles in radians.
 */

import { CircuitModelError } from "@/lib/electrical/circuits";

/** Rounded Coulomb constant, 1/(4πε0) to three significant figures. */
export const COULOMB_K = 8.99e9;

export const MU_0 = 4 * Math.PI * 1e-7;

export type Prefix = "p" | "n" | "u" | "m" | "k" | "M" | "G";

const PREFIX_FACTOR: Record<Prefix, number> = {
  p: 1e-12,
  n: 1e-9,
  u: 1e-6,
  m: 1e-3,
  k: 1e3,
  M: 1e6,
  G: 1e9,
};

/** Convert a prefixed number to the SI unit. "u" is micro, the same factor as µ. */
export function toSi(value: number, prefix: Prefix): number {
  assertFinite(value);
  return value * PREFIX_FACTOR[prefix];
}

export function slope(x1: number, y1: number, x2: number, y2: number): number {
  assertFinite(x1, y1, x2, y2);
  if (x2 === x1) {
    throw new CircuitModelError("A vertical line has no finite slope. Two equal x values are not a resistance.");
  }
  return (y2 - y1) / (x2 - x1);
}

export function projectionX(length: number, angleRad: number): number {
  assertFinite(length, angleRad);
  return length * Math.cos(angleRad);
}

export function projectionY(length: number, angleRad: number): number {
  assertFinite(length, angleRad);
  return length * Math.sin(angleRad);
}

export function vectorMagnitude(x: number, y: number): number {
  assertFinite(x, y);
  return Math.hypot(x, y);
}

export function vectorAdd(
  ax: number,
  ay: number,
  bx: number,
  by: number,
): { x: number; y: number } {
  assertFinite(ax, ay, bx, by);
  return { x: ax + bx, y: ay + by };
}

export function dot(ax: number, ay: number, bx: number, by: number): number {
  assertFinite(ax, ay, bx, by);
  return ax * bx + ay * by;
}

export type Complex = { re: number; im: number };

export function rectangularToPolar(z: Complex): { magnitude: number; angleRad: number } {
  assertFinite(z.re, z.im);
  return { magnitude: Math.hypot(z.re, z.im), angleRad: Math.atan2(z.im, z.re) };
}

export function multiplyComplex(a: Complex, b: Complex): Complex {
  assertFinite(a.re, a.im, b.re, b.im);
  return {
    re: a.re * b.re - a.im * b.im,
    im: a.re * b.im + a.im * b.re,
  };
}

export function divideComplex(a: Complex, b: Complex): Complex {
  assertFinite(a.re, a.im, b.re, b.im);
  const den = b.re * b.re + b.im * b.im;
  if (den === 0) {
    throw new CircuitModelError("Division by the complex number 0 is undefined.");
  }
  return {
    re: (a.re * b.re + a.im * b.im) / den,
    im: (a.im * b.re - a.re * b.im) / den,
  };
}

/** Euler's identity in the form e^{jθ} = cos θ + j sin θ. */
export function euler(angleRad: number): Complex {
  assertFinite(angleRad);
  return { re: Math.cos(angleRad), im: Math.sin(angleRad) };
}

/**
 * Force on charge 2, which sits at +x a distance separationM from charge 1.
 * Positive newtonX pushes charge 2 further out along +x (repulsion).
 */
export function coulombForceOnSecond(
  q1C: number,
  q2C: number,
  separationM: number,
): { newtonX: number; direction: "repel" | "attract" } {
  assertFinite(q1C, q2C, separationM);
  if (separationM <= 0) {
    throw new CircuitModelError(
      "Coulomb's law for point charges refuses zero or negative separation. That point is outside the model.",
    );
  }
  const newtonX = (COULOMB_K * q1C * q2C) / (separationM * separationM);
  return { newtonX, direction: newtonX >= 0 ? "repel" : "attract" };
}

/** Electric field of a point charge. Positive means the field points away from the charge. */
export function pointChargeField(chargeC: number, distanceM: number): number {
  assertFinite(chargeC, distanceM);
  if (distanceM <= 0) {
    throw new CircuitModelError("The point-charge field is undefined at zero distance.");
  }
  return (COULOMB_K * chargeC) / (distanceM * distanceM);
}

/** Magnetic field magnitude of a long straight wire in free space, B = μ0 I / (2πr). */
export function longWireFieldTesla(currentA: number, radiusM: number): number {
  assertFinite(currentA, radiusM);
  if (radiusM <= 0) {
    throw new CircuitModelError("The long-wire field model refuses zero radius. The wire is not a line of zero thickness you can stand on.");
  }
  return (MU_0 * currentA) / (2 * Math.PI * radiusM);
}

export function chargeFromConstantCurrent(currentA: number, seconds: number): number {
  assertFinite(currentA, seconds);
  if (seconds < 0) throw new CircuitModelError("Elapsed time cannot be negative.");
  return currentA * seconds;
}

/** dv/dt for v = V(1 − e^{−t/RC}), in volts per second. */
export function rcChargingSlope(
  sourceV: number,
  resistanceOhm: number,
  capacitanceF: number,
  tSeconds: number,
): number {
  assertFinite(sourceV, resistanceOhm, capacitanceF, tSeconds);
  if (tSeconds < 0) throw new CircuitModelError("Time cannot be negative.");
  if (resistanceOhm <= 0 || capacitanceF <= 0) {
    throw new CircuitModelError("The RC slope needs a positive resistance and capacitance.");
  }
  const tau = resistanceOhm * capacitanceF;
  return (sourceV / tau) * Math.exp(-tSeconds / tau);
}

/** source − R C dv/dt − v. Zero means the candidate satisfies the series RC equation. */
export function firstOrderResidual(
  sourceV: number,
  resistanceOhm: number,
  capacitanceF: number,
  voltageV: number,
  slopeVPerS: number,
): number {
  assertFinite(sourceV, resistanceOhm, capacitanceF, voltageV, slopeVPerS);
  return sourceV - resistanceOhm * capacitanceF * slopeVPerS - voltageV;
}

export function sampleMean(values: readonly number[]): number {
  if (values.length === 0) throw new CircuitModelError("A mean needs at least one reading.");
  assertFinite(...values);
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

/** Sample standard deviation with divisor n − 1. One reading has no spread. */
export function sampleSpread(values: readonly number[]): number {
  if (values.length < 2) {
    throw new CircuitModelError("One reading has no sample spread. Do not invent a standard deviation from a single number.");
  }
  const mean = sampleMean(values);
  const sum = values.reduce((total, value) => total + (value - mean) ** 2, 0);
  return Math.sqrt(sum / (values.length - 1));
}

function assertFinite(...values: number[]) {
  if (values.some((value) => !Number.isFinite(value))) {
    throw new CircuitModelError("Every input must be a finite number.");
  }
}
