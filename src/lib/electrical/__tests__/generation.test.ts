import { describe, expect, it } from "vitest";
import { CircuitModelError } from "@/lib/electrical/circuits";
import {
  BETZ_LIMIT,
  droopFrequency,
  frequencyFromSpeed,
  mechanicalPower,
  powerAngle,
  pvCurrentAtVoltage,
  singleLoopPeakVolts,
  windPower,
} from "@/lib/electrical/generation";

describe("Level 5 generation", () => {
  it("computes shaft power, loop voltage, and frequency from poles and speed", () => {
    expect(mechanicalPower(10, 100)).toBe(1000);
    expect(singleLoopPeakVolts(1, 0.1, 100)).toBeCloseTo(10);
    expect(frequencyFromSpeed(1800, 4)).toBe(60);
    expect(() => frequencyFromSpeed(1800, 0)).toThrow(CircuitModelError);
  });

  it("plots steady power angle and says it is not a transient-stability simulator", () => {
    expect(powerAngle(100, Math.PI / 6)).toBeCloseTo(50);
    expect(powerAngle(100, Math.PI / 2)).toBeCloseTo(100);
    expect(powerAngle.name).toBe("powerAngle");
  });

  it("keeps PV, wind, and droop inside the stated models", () => {
    expect(pvCurrentAtVoltage(8, 40, 20)).toBe(8);
    expect(pvCurrentAtVoltage(8, 40, 40)).toBe(0);
    expect(() => pvCurrentAtVoltage(8, 40, 41)).toThrow(CircuitModelError);
    expect(windPower(1.2, 1, 10, 0.4)).toBeCloseTo(240);
    expect(BETZ_LIMIT).toBeCloseTo(16 / 27);
    expect(() => windPower(1.2, 1, 10, 0.7)).toThrow(CircuitModelError);
    expect(droopFrequency(60, 0.04, 1)).toBeCloseTo(57.6);
  });
});
