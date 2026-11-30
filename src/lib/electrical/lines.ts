/**
 * Short-line and per-unit arithmetic for Electrical Level 7.
 * Angles in radians. A lagging power factor is a positive lag angle.
 */

import { CircuitModelError } from "@/lib/electrical/circuits";

export type ShortLineDrop = {
  sendingMagnitude: number;
  drop: number;
};

/**
 * Exact series drop. Receiving voltage is the angle reference.
 * Current lags the receiving voltage by lagRad for a lagging load.
 */
export function shortLineDrop(input: {
  receivingV: number;
  currentA: number;
  resistanceOhm: number;
  reactanceOhm: number;
  lagRad: number;
}): ShortLineDrop {
  const { receivingV, currentA, resistanceOhm, reactanceOhm, lagRad } = input;
  assertFinite(receivingV, currentA, resistanceOhm, reactanceOhm, lagRad);
  if (receivingV < 0 || currentA < 0 || resistanceOhm < 0 || reactanceOhm < 0) {
    throw new CircuitModelError("Short-line magnitudes cannot be negative.");
  }
  const iRe = currentA * Math.cos(-lagRad);
  const iIm = currentA * Math.sin(-lagRad);
  const dropRe = iRe * resistanceOhm - iIm * reactanceOhm;
  const dropIm = iRe * reactanceOhm + iIm * resistanceOhm;
  const sendingRe = receivingV + dropRe;
  const sendingIm = dropIm;
  const sendingMagnitude = Math.hypot(sendingRe, sendingIm);
  return { sendingMagnitude, drop: sendingMagnitude - receivingV };
}

/** The short-line model ignores shunt capacitance. Refuse it when charging current is large beside the load. */
export function shortLineModelApplies(loadA: number, chargingA: number): boolean {
  assertFinite(loadA, chargingA);
  if (loadA < 0 || chargingA < 0) {
    throw new CircuitModelError("Load and charging currents are magnitudes.");
  }
  if (loadA === 0) {
    throw new CircuitModelError("With no load current, the short-line series model is the wrong model. Charging is the whole story.");
  }
  return chargingA <= 0.1 * loadA;
}

export function impedanceBase(voltageBase: number, powerBase: number): number {
  assertFinite(voltageBase, powerBase);
  if (voltageBase <= 0 || powerBase <= 0) {
    throw new CircuitModelError("Per-unit bases must be positive.");
  }
  return (voltageBase * voltageBase) / powerBase;
}

export function ohmsToPerUnit(ohms: number, voltageBase: number, powerBase: number): number {
  assertFinite(ohms);
  return ohms / impedanceBase(voltageBase, powerBase);
}

export function perUnitToOhms(perUnit: number, voltageBase: number, powerBase: number): number {
  assertFinite(perUnit);
  return perUnit * impedanceBase(voltageBase, powerBase);
}

/** Move a per-unit impedance onto new bases. */
export function changePerUnitBase(input: {
  perUnit: number;
  oldPowerBase: number;
  oldVoltageBase: number;
  newPowerBase: number;
  newVoltageBase: number;
}): number {
  const { perUnit, oldPowerBase, oldVoltageBase, newPowerBase, newVoltageBase } = input;
  assertFinite(perUnit, oldPowerBase, oldVoltageBase, newPowerBase, newVoltageBase);
  if (oldPowerBase <= 0 || newPowerBase <= 0 || oldVoltageBase <= 0 || newVoltageBase <= 0) {
    throw new CircuitModelError("Base change needs positive power and voltage bases.");
  }
  return perUnit * (newPowerBase / oldPowerBase) * (oldVoltageBase / newVoltageBase) ** 2;
}

/** kvar to raise power factor. Power is in the same unit as the returned reactive power. */
export function capacitorForPowerFactor(power: number, fromPf: number, toPf: number): number {
  assertFinite(power, fromPf, toPf);
  if (power < 0 || fromPf <= 0 || fromPf > 1 || toPf <= 0 || toPf > 1) {
    throw new CircuitModelError("Power-factor correction needs non-negative power and power factors from just above 0 through 1.");
  }
  if (toPf < fromPf) {
    throw new CircuitModelError("This helper only sizes capacitors that raise a lagging power factor.");
  }
  return power * (Math.tan(Math.acos(fromPf)) - Math.tan(Math.acos(toPf)));
}

function assertFinite(...values: number[]) {
  if (values.some((value) => !Number.isFinite(value))) {
    throw new CircuitModelError("Every input must be a finite number.");
  }
}
