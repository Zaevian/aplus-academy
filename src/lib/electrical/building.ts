/** Resistive feeder arithmetic for Electrical Level 10. */

import { CircuitModelError } from "@/lib/electrical/circuits";

export function resistiveCurrent(powerW: number, voltageV: number): number {
  assertFinite(powerW, voltageV);
  if (voltageV <= 0) throw new CircuitModelError("Resistive current needs a positive voltage.");
  if (powerW < 0) throw new CircuitModelError("Resistive current uses a non-negative power.");
  return powerW / voltageV;
}

export function resistiveDrop(currentA: number, resistanceOhm: number): number {
  assertFinite(currentA, resistanceOhm);
  if (currentA < 0 || resistanceOhm < 0) {
    throw new CircuitModelError("Resistive voltage drop uses a non-negative current and resistance.");
  }
  return currentA * resistanceOhm;
}

function assertFinite(...values: number[]) {
  if (values.some((value) => !Number.isFinite(value))) {
    throw new CircuitModelError("Every input must be a finite number.");
  }
}
