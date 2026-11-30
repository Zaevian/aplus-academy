/** Sequence and bolted-fault arithmetic for Electrical Level 12. */

import { CircuitModelError } from "@/lib/electrical/circuits";

export function zeroSequence(ia: number, ib: number, ic: number): number {
  assertFinite(ia, ib, ic);
  return (ia + ib + ic) / 3;
}

/** Bolted three-phase fault in per-unit: I = V / Zth. Fault impedance is zero. */
export function boltedFaultPu(voltagePu: number, theveninPu: number): number {
  assertFinite(voltagePu, theveninPu);
  if (voltagePu < 0 || theveninPu <= 0) {
    throw new CircuitModelError("A bolted three-phase fault needs a non-negative voltage and a positive Thevenin impedance.");
  }
  return voltagePu / theveninPu;
}

export function threePhaseCurrentBase(sBaseVa: number, lineVoltageV: number): number {
  assertFinite(sBaseVa, lineVoltageV);
  if (sBaseVa <= 0 || lineVoltageV <= 0) {
    throw new CircuitModelError("The current base needs a positive power base and a positive line-to-line voltage.");
  }
  return sBaseVa / (Math.sqrt(3) * lineVoltageV);
}

export function faultAmperes(currentPu: number, currentBaseA: number): number {
  assertFinite(currentPu, currentBaseA);
  if (currentPu < 0 || currentBaseA < 0) {
    throw new CircuitModelError("Fault amperes use a non-negative per-unit current and current base.");
  }
  return currentPu * currentBaseA;
}

/** Each sequence current of a single-line-to-ground fault: V / (Z0 + Z1 + Z2). */
export function groundSequencePu(voltagePu: number, z0: number, z1: number, z2: number): number {
  assertFinite(voltagePu, z0, z1, z2);
  const sum = z0 + z1 + z2;
  if (voltagePu < 0 || sum <= 0) {
    throw new CircuitModelError("A single-line-to-ground sequence current needs a non-negative voltage and a positive impedance sum.");
  }
  return voltagePu / sum;
}

/** DC power flow at 1.0 pu voltage: P = Δθ / X, with θ in radians. */
export function dcPowerFlow(angleRad: number, reactancePu: number): number {
  assertFinite(angleRad, reactancePu);
  if (reactancePu <= 0) {
    throw new CircuitModelError("DC power flow needs a positive reactance.");
  }
  return angleRad / reactancePu;
}

function assertFinite(...values: number[]) {
  if (values.some((value) => !Number.isFinite(value))) {
    throw new CircuitModelError("Every input must be a finite number.");
  }
}
