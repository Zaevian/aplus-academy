/** SI circuit arithmetic used by Electrical Academy labs. Currents in amperes, voltages in volts, resistances in ohms, power in watts, energy in joules. */

export class CircuitModelError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CircuitModelError";
  }
}

export function ohmsVoltage(currentA: number, resistanceOhm: number): number {
  assertFinite(currentA, resistanceOhm);
  return currentA * resistanceOhm;
}

export function ohmsCurrent(voltageV: number, resistanceOhm: number): number {
  assertFinite(voltageV, resistanceOhm);
  if (resistanceOhm === 0) {
    throw new CircuitModelError(
      "A zero-ohm path is a short circuit. This Ohm's-law model does not return a finite current.",
    );
  }
  return voltageV / resistanceOhm;
}

export function ohmsResistance(voltageV: number, currentA: number): number {
  assertFinite(voltageV, currentA);
  if (currentA === 0) {
    throw new CircuitModelError(
      "Zero current does not define a resistance. An open path is outside V/I.",
    );
  }
  return voltageV / currentA;
}

export function powerFromVoltageAndCurrent(voltageV: number, currentA: number): number {
  assertFinite(voltageV, currentA);
  return voltageV * currentA;
}

export function powerFromCurrentAndResistance(currentA: number, resistanceOhm: number): number {
  assertFinite(currentA, resistanceOhm);
  return currentA * currentA * resistanceOhm;
}

export function energyJoules(powerW: number, seconds: number): number {
  assertFinite(powerW, seconds);
  if (seconds < 0) throw new CircuitModelError("Elapsed time cannot be negative.");
  return powerW * seconds;
}

export function wattHoursFromJoules(joules: number): number {
  assertFinite(joules);
  return joules / 3600;
}

export function seriesResistance(resistancesOhm: readonly number[]): number {
  if (resistancesOhm.length === 0) {
    throw new CircuitModelError("A series path needs at least one resistance.");
  }
  assertFinite(...resistancesOhm);
  return resistancesOhm.reduce((sum, resistance) => sum + resistance, 0);
}

export function parallelResistance(resistancesOhm: readonly number[]): number {
  if (resistancesOhm.length === 0) {
    throw new CircuitModelError("A parallel combination needs at least one resistance.");
  }
  assertFinite(...resistancesOhm);
  if (resistancesOhm.some((resistance) => resistance === 0)) {
    throw new CircuitModelError(
      "A zero-ohm branch shorts the parallel combination. The finite-resistance model does not apply.",
    );
  }
  const conductance = resistancesOhm.reduce((sum, resistance) => sum + 1 / resistance, 0);
  return 1 / conductance;
}

export function voltageDivider(
  sourceV: number,
  topOhm: number,
  bottomOhm: number,
): { acrossTopV: number; acrossBottomV: number } {
  assertFinite(sourceV, topOhm, bottomOhm);
  const total = topOhm + bottomOhm;
  if (total === 0) {
    throw new CircuitModelError("Both divider resistors are zero. There is no defined split.");
  }
  return {
    acrossTopV: (sourceV * topOhm) / total,
    acrossBottomV: (sourceV * bottomOhm) / total,
  };
}

/**
 * Two clockwise meshes sharing r3.
 * Mesh 1: source v1, private resistor r1, shared r3.
 * Mesh 2: source v2 rising in the direction of i2, private resistor r2, shared r3.
 * i3 is the shared-resistor current i1 − i2, positive from mesh 1's top node toward mesh 2.
 */
export function twoLoopMeshCurrents(input: {
  v1: number;
  v2: number;
  r1: number;
  r2: number;
  r3: number;
}): { i1: number; i2: number; iShared: number } {
  const { v1, v2, r1, r2, r3 } = input;
  assertFinite(v1, v2, r1, r2, r3);
  const a11 = r1 + r3;
  const a12 = -r3;
  const a21 = -r3;
  const a22 = r2 + r3;
  const det = a11 * a22 - a12 * a21;
  if (det === 0) {
    throw new CircuitModelError("This resistor set does not determine unique mesh currents.");
  }
  const i1 = (v1 * a22 - a12 * v2) / det;
  const i2 = (a11 * v2 - a21 * v1) / det;
  return { i1, i2, iShared: i1 - i2 };
}

/** Unloaded divider: Vth across the shunt, Rth = series || shunt (ideal source shorted). */
export function theveninDivider(
  sourceV: number,
  seriesOhm: number,
  shuntOhm: number,
): { vTh: number; rTh: number } {
  assertFinite(sourceV, seriesOhm, shuntOhm);
  if (seriesOhm < 0 || shuntOhm <= 0) {
    throw new CircuitModelError("Thévenin divider resistances must be positive, and the shunt cannot be a short.");
  }
  const { acrossBottomV } = voltageDivider(sourceV, seriesOhm, shuntOhm);
  return {
    vTh: acrossBottomV,
    rTh: parallelResistance([seriesOhm, shuntOhm]),
  };
}

export function theveninLoadCurrent(vTh: number, rTh: number, loadOhm: number): number {
  assertFinite(vTh, rTh, loadOhm);
  if (loadOhm < 0 || rTh < 0) {
    throw new CircuitModelError("Load and Thévenin resistance cannot be negative.");
  }
  return ohmsCurrent(vTh, rTh + loadOhm);
}

export function rcTimeConstant(resistanceOhm: number, capacitanceF: number): number {
  assertFinite(resistanceOhm, capacitanceF);
  if (resistanceOhm <= 0 || capacitanceF <= 0) {
    throw new CircuitModelError("RC time constant needs a positive resistance and capacitance.");
  }
  return resistanceOhm * capacitanceF;
}

/** Capacitor voltage charging from 0 V toward sourceV through resistanceOhm. */
export function rcChargingVolts(
  sourceV: number,
  resistanceOhm: number,
  capacitanceF: number,
  tSeconds: number,
): number {
  assertFinite(sourceV, tSeconds);
  if (tSeconds < 0) throw new CircuitModelError("Time cannot be negative.");
  const tau = rcTimeConstant(resistanceOhm, capacitanceF);
  return sourceV * (1 - Math.exp(-tSeconds / tau));
}

export function rlTimeConstant(inductanceH: number, resistanceOhm: number): number {
  assertFinite(inductanceH, resistanceOhm);
  if (inductanceH <= 0 || resistanceOhm <= 0) {
    throw new CircuitModelError("RL time constant needs a positive inductance and resistance.");
  }
  return inductanceH / resistanceOhm;
}

/** Inductor current rising from 0 A toward sourceV/resistanceOhm. */
export function rlChargingAmps(
  sourceV: number,
  resistanceOhm: number,
  inductanceH: number,
  tSeconds: number,
): number {
  assertFinite(sourceV, tSeconds);
  if (tSeconds < 0) throw new CircuitModelError("Time cannot be negative.");
  const tau = rlTimeConstant(inductanceH, resistanceOhm);
  return (sourceV / resistanceOhm) * (1 - Math.exp(-tSeconds / tau));
}

export function answersMatch(actual: number, expected: number, tolerance = 1e-9): boolean {
  return Math.abs(actual - expected) <= tolerance;
}

function assertFinite(...values: number[]) {
  if (values.some((value) => !Number.isFinite(value))) {
    throw new CircuitModelError("Every input must be a finite number.");
  }
}
