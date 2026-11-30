/**
 * Transformer and machine arithmetic for Electrical Level 6.
 * Turns are counts, voltages in volts, currents in amperes, impedances in ohms,
 * speeds in revolutions per minute, torque in newton-meters.
 */

import { CircuitModelError } from "@/lib/electrical/circuits";

export function turnsRatio(primaryTurns: number, secondaryTurns: number): number {
  assertFinite(primaryTurns, secondaryTurns);
  if (primaryTurns <= 0 || secondaryTurns <= 0) {
    throw new CircuitModelError("A turns ratio needs a positive turn count on each winding.");
  }
  return primaryTurns / secondaryTurns;
}

/** Ideal transformer: V2 = V1 × N2 / N1. */
export function idealSecondaryVoltage(primaryV: number, primaryTurns: number, secondaryTurns: number): number {
  assertFinite(primaryV);
  return primaryV / turnsRatio(primaryTurns, secondaryTurns);
}

/** Impedance on the secondary, referred to the primary: Z' = a² Z, a = N1/N2. */
export function referredImpedance(primaryTurns: number, secondaryTurns: number, secondaryOhm: number): number {
  assertFinite(secondaryOhm);
  if (secondaryOhm < 0) {
    throw new CircuitModelError("This referral takes a non-negative secondary impedance.");
  }
  const a = turnsRatio(primaryTurns, secondaryTurns);
  return a * a * secondaryOhm;
}

/** Stated non-ideal model: load voltage is the ideal secondary voltage minus I × R on the secondary. */
export function loadedSecondaryVoltage(idealSecondaryV: number, loadA: number, secondaryOhm: number): number {
  assertFinite(idealSecondaryV, loadA, secondaryOhm);
  if (loadA < 0 || secondaryOhm < 0) {
    throw new CircuitModelError("Load current and secondary resistance are magnitudes in this drop model.");
  }
  return idealSecondaryV - loadA * secondaryOhm;
}

export function slip(syncRpm: number, rotorRpm: number): number {
  assertFinite(syncRpm, rotorRpm);
  if (syncRpm <= 0 || rotorRpm < 0) {
    throw new CircuitModelError("Slip needs a positive synchronous speed and a non-negative rotor speed.");
  }
  return (syncRpm - rotorRpm) / syncRpm;
}

export function slipFrequencyHz(lineHz: number, slipValue: number): number {
  assertFinite(lineHz, slipValue);
  if (lineHz <= 0) throw new CircuitModelError("Slip frequency needs a positive line frequency.");
  return slipValue * lineHz;
}

/**
 * Per-phase induction torque from the stated equivalent circuit.
 * T = (3 / ωs) × V² × (R2/s) / ((R1 + R2/s)² + (X1 + X2)²).
 * Slip must be greater than zero. This is not a request to connect a motor.
 */
export function inductionTorqueNm(input: {
  phaseVoltage: number;
  r1: number;
  x1: number;
  r2: number;
  x2: number;
  slip: number;
  syncOmegaRadPerS: number;
}): number {
  const { phaseVoltage, r1, x1, r2, x2, slip: s, syncOmegaRadPerS } = input;
  assertFinite(phaseVoltage, r1, x1, r2, x2, s, syncOmegaRadPerS);
  if (s <= 0 || s > 1) {
    throw new CircuitModelError("This torque model uses a slip from just above zero through 1. Locked rotor is s = 1.");
  }
  if (syncOmegaRadPerS <= 0 || phaseVoltage < 0 || r2 < 0) {
    throw new CircuitModelError("Synchronous speed and phase voltage must be positive, and R2 cannot be negative.");
  }
  const r2OverS = r2 / s;
  const denom = (r1 + r2OverS) ** 2 + (x1 + x2) ** 2;
  const airGapPower = (3 * phaseVoltage * phaseVoltage * r2OverS) / denom;
  return airGapPower / syncOmegaRadPerS;
}

export function inductionCurrentMag(input: {
  phaseVoltage: number;
  r1: number;
  x1: number;
  r2: number;
  x2: number;
  slip: number;
}): number {
  const { phaseVoltage, r1, x1, r2, x2, slip: s } = input;
  assertFinite(phaseVoltage, r1, x1, r2, x2, s);
  if (s <= 0) throw new CircuitModelError("Current in this circuit model refuses zero slip, where R2/s is undefined.");
  const magnitude = Math.hypot(r1 + r2 / s, x1 + x2);
  if (magnitude === 0) throw new CircuitModelError("A zero impedance is a short, not this motor model.");
  return phaseVoltage / magnitude;
}

/** Resistive model stated in the starting lesson: the motor at start is a resistance on a source resistance. */
export function startTerminalVoltage(sourceV: number, sourceOhm: number, motorOhm: number): number {
  assertFinite(sourceV, sourceOhm, motorOhm);
  if (sourceOhm < 0 || motorOhm <= 0) {
    throw new CircuitModelError("The starting-voltage model needs a non-negative source resistance and a positive motor resistance.");
  }
  return (sourceV * motorOhm) / (sourceOhm + motorOhm);
}

export function reducedVoltageCurrent(fullCurrentA: number, voltageFraction: number): number {
  assertFinite(fullCurrentA, voltageFraction);
  if (voltageFraction < 0 || voltageFraction > 1 || fullCurrentA < 0) {
    throw new CircuitModelError("Reduced-voltage starting uses a fraction from 0 to 1 of rated voltage.");
  }
  return fullCurrentA * voltageFraction;
}

export function reducedVoltageTorque(fullTorqueNm: number, voltageFraction: number): number {
  assertFinite(fullTorqueNm, voltageFraction);
  if (voltageFraction < 0 || voltageFraction > 1 || fullTorqueNm < 0) {
    throw new CircuitModelError("Starting torque in this linear model scales with the square of the voltage fraction.");
  }
  return fullTorqueNm * voltageFraction * voltageFraction;
}

/** A current transformer ratio written as primary:secondary amperes, for example 1000:5. */
export function ctSecondaryCurrent(primaryA: number, primaryRatingA: number, secondaryRatingA: number): number {
  assertFinite(primaryA, primaryRatingA, secondaryRatingA);
  if (primaryRatingA <= 0 || secondaryRatingA <= 0 || primaryA < 0) {
    throw new CircuitModelError("A CT ratio needs positive ratings and a non-negative primary current.");
  }
  return (primaryA * secondaryRatingA) / primaryRatingA;
}

/** There is no lab value for an open CT secondary. The hazard is taught in text. */
export function refuseOpenCurrentTransformer(): never {
  throw new CircuitModelError(
    "Opening a current-transformer secondary while the primary can carry current is outside every lab. The secondary voltage can become dangerous. This function does not compute that voltage.",
  );
}

function assertFinite(...values: number[]) {
  if (values.some((value) => !Number.isFinite(value))) {
    throw new CircuitModelError("Every input must be a finite number.");
  }
}
