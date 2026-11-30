/** Vehicle power, charge time, and feeder current for Electrical Level 11. */

import { CircuitModelError } from "@/lib/electrical/circuits";
import { inverterFundamentalPeak } from "@/lib/electrical/converters";

export function tractivePower(forceN: number, speedMps: number): number {
  assertFinite(forceN, speedMps);
  if (forceN < 0 || speedMps < 0) {
    throw new CircuitModelError("Tractive power uses a non-negative force and speed.");
  }
  return forceN * speedMps;
}

export function tripEnergyWh(powerW: number, hours: number): number {
  assertFinite(powerW, hours);
  if (powerW < 0 || hours < 0) {
    throw new CircuitModelError("Trip energy uses a non-negative power and duration.");
  }
  return powerW * hours;
}

export function chargeHours(energyWh: number, chargerW: number): number {
  assertFinite(energyWh, chargerW);
  if (energyWh < 0 || chargerW <= 0) {
    throw new CircuitModelError("Charge time needs a non-negative energy and a positive charger power.");
  }
  return energyWh / chargerW;
}

/** I = P / (V · pf). Power factor is a fraction from above 0 through 1. */
export function chargerFeederCurrent(powerW: number, voltageV: number, powerFactor: number): number {
  assertFinite(powerW, voltageV, powerFactor);
  if (powerW < 0 || voltageV <= 0 || powerFactor <= 0 || powerFactor > 1) {
    throw new CircuitModelError("Feeder current needs non-negative power, positive voltage, and a power factor from above 0 through 1.");
  }
  return powerW / (voltageV * powerFactor);
}

/** Vehicle-to-grid uses the Level 9 linear inverter. There is no second peak formula. */
export function vehicleToGridPeak(modulationIndex: number, dcLinkV: number): number {
  return inverterFundamentalPeak(modulationIndex, dcLinkV);
}

function assertFinite(...values: number[]) {
  if (values.some((value) => !Number.isFinite(value))) {
    throw new CircuitModelError("Every input must be a finite number.");
  }
}
