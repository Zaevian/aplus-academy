import { describe, expect, it } from "vitest";
import { CircuitModelError } from "@/lib/electrical/circuits";
import {
  buckCurrentRipple,
  buckVoltage,
  boostVoltage,
  inverterFundamentalPeak,
  maximumPowerPoint,
  singleDiodeCurrent,
} from "@/lib/electrical/converters";
import { cRate, energyWattHours, stateOfCharge } from "@/lib/electrical/storage";

describe("Level 8 and 9 storage and converters", () => {
  it("clamps coulomb counting and separates C-rate from capacity", () => {
    expect(cRate(20, 100)).toBeCloseTo(0.2);
    expect(stateOfCharge({ start: 0.8, currentA: 20, hours: 2, capacityAh: 100 })).toBeCloseTo(0.4);
    expect(stateOfCharge({ start: 0.8, currentA: 20, hours: 10, capacityAh: 100 })).toBe(0);
    expect(stateOfCharge({ start: 0.9, currentA: -10, hours: 2, capacityAh: 100 })).toBe(1);
    expect(energyWattHours(12, 100)).toBe(1200);
    expect(() => cRate(1, 0)).toThrow(CircuitModelError);
  });

  it("matches buck voltage and ripple, boost voltage, and the inverter fundamental", () => {
    expect(buckVoltage(12, 0.5)).toBeCloseTo(6);
    expect(buckCurrentRipple({ inputVoltage: 12, duty: 0.5, periodS: 1e-5, inductanceH: 1e-4 })).toBeCloseTo(0.3);
    expect(boostVoltage(12, 0.6)).toBeCloseTo(30);
    expect(() => boostVoltage(12, 1)).toThrow(CircuitModelError);
    expect(inverterFundamentalPeak(0.8, 100)).toBeCloseTo(80);
    expect(() => inverterFundamentalPeak(1.2, 100)).toThrow(CircuitModelError);
  });

  it("uses a known single-diode set and finds maximum power from samples", () => {
    const params = { photoCurrentA: 0.8, saturationA: 1e-7, thermalVoltage: 0.04 };
    expect(singleDiodeCurrent({ ...params, voltage: 0 })).toBeCloseTo(0.8);
    const point = maximumPowerPoint({ ...params, samples: 40 });
    expect(point.power).toBeGreaterThan(0);
    expect(point.current).toBeGreaterThan(0);
    expect(point.voltage).toBeGreaterThan(0);
    expect(point.voltage).toBeLessThan(0.7);
  });
});
