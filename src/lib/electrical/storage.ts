/** Cell arithmetic for Electrical Level 8. Discharge current is positive. */

import { CircuitModelError } from "@/lib/electrical/circuits";

export function cRate(currentA: number, capacityAh: number): number {
  assertFinite(currentA, capacityAh);
  if (capacityAh <= 0) throw new CircuitModelError("C-rate needs a positive capacity.");
  return currentA / capacityAh;
}

/** State of charge after a signed current. Positive current discharges. Result is clamped to 0–1. */
export function stateOfCharge(input: {
  start: number;
  currentA: number;
  hours: number;
  capacityAh: number;
}): number {
  const { start, currentA, hours, capacityAh } = input;
  assertFinite(start, currentA, hours, capacityAh);
  if (start < 0 || start > 1) throw new CircuitModelError("Starting state of charge must be from 0 to 1.");
  if (hours < 0 || capacityAh <= 0) {
    throw new CircuitModelError("Coulomb counting needs a non-negative duration and a positive capacity.");
  }
  const next = start - (currentA * hours) / capacityAh;
  return Math.min(1, Math.max(0, next));
}

export function energyWattHours(voltageV: number, capacityAh: number): number {
  assertFinite(voltageV, capacityAh);
  if (voltageV < 0 || capacityAh < 0) {
    throw new CircuitModelError("Cell energy uses a non-negative voltage and capacity.");
  }
  return voltageV * capacityAh;
}

function assertFinite(...values: number[]) {
  if (values.some((value) => !Number.isFinite(value))) {
    throw new CircuitModelError("Every input must be a finite number.");
  }
}
