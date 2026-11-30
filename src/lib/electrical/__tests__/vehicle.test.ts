import { describe, expect, it } from "vitest";
import { CircuitModelError } from "@/lib/electrical/circuits";
import { inverterFundamentalPeak } from "@/lib/electrical/converters";
import {
  chargeHours,
  chargerFeederCurrent,
  tractivePower,
  tripEnergyWh,
  vehicleToGridPeak,
} from "@/lib/electrical/vehicle";

describe("Vehicle trip, charge, and feeder current", () => {
  it("matches the locked 20 kW trip, 10 kW charger, and 240 V feeder", () => {
    expect(tractivePower(500, 20)).toBeCloseTo(10000);
    expect(tripEnergyWh(20000, 1.5)).toBeCloseTo(30000);
    expect(chargeHours(30000, 10000)).toBeCloseTo(3);
    expect(chargerFeederCurrent(10000, 240, 1)).toBeCloseTo(10000 / 240);
    expect(() => chargerFeederCurrent(1000, 240, 0)).toThrow(CircuitModelError);
    expect(() => chargeHours(1000, 0)).toThrow(CircuitModelError);
  });

  it("reuses the inverter fundamental for vehicle-to-grid", () => {
    expect(vehicleToGridPeak(0.8, 100)).toBeCloseTo(inverterFundamentalPeak(0.8, 100));
    expect(vehicleToGridPeak(0.8, 100)).toBeCloseTo(80);
    expect(() => vehicleToGridPeak(1.2, 100)).toThrow(CircuitModelError);
  });
});
