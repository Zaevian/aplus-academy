/** Teaching model of one city's energy. Not a planning study and not a substation recommendation. */

import { chargerFeederCurrent } from "@/lib/electrical/vehicle";
import { CircuitModelError } from "@/lib/electrical/circuits";

export type CityInput = {
  population: number;
  kwhPerPersonPerDay: number;
  loadFactor: number;
  powerFactor: number;
  voltageV: number;
  feederOhm: number;
};

export const CITY_DEFAULTS: CityInput = {
  population: 200_000,
  kwhPerPersonPerDay: 10,
  loadFactor: 0.5,
  powerFactor: 1,
  voltageV: 13_800,
  feederOhm: 0.05,
};

export type CityResult = {
  dailyEnergyKwh: number;
  averageKw: number;
  peakKw: number;
  currentA: number;
  lossW: number;
};

export function cityModel(input: CityInput): CityResult {
  const { population, kwhPerPersonPerDay, loadFactor, powerFactor, voltageV, feederOhm } = input;
  if (
    ![population, kwhPerPersonPerDay, loadFactor, powerFactor, voltageV, feederOhm].every(Number.isFinite)
  ) {
    throw new CircuitModelError("Every city input must be a finite number.");
  }
  if (population < 0 || kwhPerPersonPerDay < 0 || feederOhm < 0) {
    throw new CircuitModelError("Population, specific energy, and feeder resistance cannot be negative.");
  }
  if (loadFactor <= 0 || loadFactor > 1) {
    throw new CircuitModelError("Load factor is average over peak, a fraction from above 0 through 1.");
  }
  const dailyEnergyKwh = population * kwhPerPersonPerDay;
  const averageKw = dailyEnergyKwh / 24;
  const peakKw = averageKw / loadFactor;
  const currentA = chargerFeederCurrent(peakKw * 1000, voltageV, powerFactor);
  const lossW = currentA * currentA * feederOhm;
  return { dailyEnergyKwh, averageKw, peakKw, currentA, lossW };
}
