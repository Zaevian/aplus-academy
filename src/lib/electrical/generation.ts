/**
 * Generation arithmetic for Electrical Level 5.
 * Torque in newton-meters, angular speed in radians per second, power in watts,
 * rotational speed in revolutions per minute, frequency in hertz.
 */

import { CircuitModelError } from "@/lib/electrical/circuits";

/** Shaft power P = τ ω. A shared sign means power in the direction of rotation. */
export function mechanicalPower(torqueNm: number, omegaRadPerS: number): number {
  assertFinite(torqueNm, omegaRadPerS);
  return torqueNm * omegaRadPerS;
}

/** Induced peak voltage of one loop in a uniform field, e_peak = B A ω. */
export function singleLoopPeakVolts(fluxDensityT: number, areaM2: number, omegaRadPerS: number): number {
  assertFinite(fluxDensityT, areaM2, omegaRadPerS);
  if (fluxDensityT < 0 || areaM2 < 0 || omegaRadPerS < 0) {
    throw new CircuitModelError("This single-loop model takes non-negative B, area, and speed. Direction is a separate sentence.");
  }
  return fluxDensityT * areaM2 * omegaRadPerS;
}

/** Synchronous frequency f = n p / 120, with n in rpm and p the number of poles. */
export function frequencyFromSpeed(rpm: number, poles: number): number {
  assertFinite(rpm, poles);
  if (rpm < 0 || poles <= 0) {
    throw new CircuitModelError("Frequency from speed needs a non-negative rpm and a positive pole count.");
  }
  return (rpm * poles) / 120;
}

/**
 * Steady power-angle relation P = Pmax sin δ.
 * This is not a transient-stability simulation. δ is in radians.
 */
export function powerAngle(pMaxW: number, deltaRad: number): number {
  assertFinite(pMaxW, deltaRad);
  if (pMaxW < 0) throw new CircuitModelError("Pmax is a magnitude in this steady relation.");
  return pMaxW * Math.sin(deltaRad);
}

/** Ideal actuator-disk limit on the power coefficient. */
export const BETZ_LIMIT = 16 / 27;

/** Wind power ½ ρ A v³ Cp. Cp above the Betz limit is refused. Not a site design. */
export function windPower(densityKgM3: number, areaM2: number, speedMS: number, powerCoefficient: number): number {
  assertFinite(densityKgM3, areaM2, speedMS, powerCoefficient);
  if (densityKgM3 <= 0 || areaM2 <= 0 || speedMS < 0 || powerCoefficient < 0) {
    throw new CircuitModelError("Wind power needs positive density and area, and non-negative speed and Cp.");
  }
  if (powerCoefficient > BETZ_LIMIT) {
    throw new CircuitModelError(
      "This ideal actuator-disk model refuses a power coefficient above 16/27. A real rotor is lower, and this function is not a site design.",
    );
  }
  return 0.5 * densityKgM3 * areaM2 * speedMS ** 3 * powerCoefficient;
}

/**
 * Simple photovoltaic model: a current source up to a voltage limit.
 * Returns the available current. At Voc the current is 0. Above Voc the model refuses.
 */
export function pvCurrentAtVoltage(shortCircuitA: number, openCircuitV: number, terminalV: number): number {
  assertFinite(shortCircuitA, openCircuitV, terminalV);
  if (shortCircuitA < 0 || openCircuitV <= 0) {
    throw new CircuitModelError("The cell model needs a non-negative short-circuit current and a positive open-circuit voltage.");
  }
  if (terminalV < 0) {
    throw new CircuitModelError("Negative terminal voltage is outside this first-quadrant model.");
  }
  if (terminalV > openCircuitV) {
    throw new CircuitModelError(
      "The cell is a current source with a voltage limit. Above the open-circuit voltage this model does not return a current.",
    );
  }
  if (terminalV === openCircuitV) return 0;
  return shortCircuitA;
}

/** Droop as a sharing rule: f = f0 (1 − droop · P/Prated). Not a dispatch license. */
export function droopFrequency(nominalHz: number, droopFraction: number, powerPerUnit: number): number {
  assertFinite(nominalHz, droopFraction, powerPerUnit);
  if (nominalHz <= 0 || droopFraction < 0 || powerPerUnit < 0) {
    throw new CircuitModelError("Droop needs a positive nominal frequency and non-negative droop and power.");
  }
  return nominalHz * (1 - droopFraction * powerPerUnit);
}

function assertFinite(...values: number[]) {
  if (values.some((value) => !Number.isFinite(value))) {
    throw new CircuitModelError("Every input must be a finite number.");
  }
}
