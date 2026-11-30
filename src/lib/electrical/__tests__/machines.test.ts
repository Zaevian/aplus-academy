import { describe, expect, it } from "vitest";
import { CircuitModelError } from "@/lib/electrical/circuits";
import {
  ctSecondaryCurrent,
  idealSecondaryVoltage,
  inductionCurrentMag,
  loadedSecondaryVoltage,
  inductionTorqueNm,
  reducedVoltageCurrent,
  reducedVoltageTorque,
  referredImpedance,
  refuseOpenCurrentTransformer,
  slip,
  slipFrequencyHz,
  startTerminalVoltage,
} from "@/lib/electrical/machines";

describe("Level 6 machines", () => {
  it("refers impedance by the square of the turns ratio and drops voltage under load", () => {
    expect(idealSecondaryVoltage(120, 100, 10)).toBeCloseTo(12);
    expect(referredImpedance(100, 10, 2)).toBeCloseTo(200);
    expect(loadedSecondaryVoltage(12, 2, 0.5)).toBeCloseTo(11);
  });

  it("computes one induction slip, slip frequency, and torque point", () => {
    expect(slip(1800, 1710)).toBeCloseTo(0.05);
    expect(slipFrequencyHz(60, 0.05)).toBeCloseTo(3);
    const s = 0.05;
    const r2OverS = 0.2 / s;
    const denom = (0.2 + r2OverS) ** 2 + (0.5 + 0.5) ** 2;
    const airGap = (3 * 120 * 120 * r2OverS) / denom;
    const omega = (1800 * 2 * Math.PI) / 60;
    expect(
      inductionTorqueNm({
        phaseVoltage: 120,
        r1: 0.2,
        x1: 0.5,
        r2: 0.2,
        x2: 0.5,
        slip: s,
        syncOmegaRadPerS: omega,
      }),
    ).toBeCloseTo(airGap / omega, 6);
    const start = inductionCurrentMag({
      phaseVoltage: 120,
      r1: 0.2,
      x1: 0.5,
      r2: 0.2,
      x2: 0.5,
      slip: 1,
    });
    const run = inductionCurrentMag({
      phaseVoltage: 120,
      r1: 0.2,
      x1: 0.5,
      r2: 0.2,
      x2: 0.5,
      slip: 0.05,
    });
    expect(start).toBeGreaterThan(run);
    expect(start).toBeCloseTo(120 / Math.hypot(0.4, 1));
  });

  it("collapses starting voltage in the stated resistive model and scales reduced-voltage torque with V squared", () => {
    expect(startTerminalVoltage(480, 0.5, 1)).toBeCloseTo(320);
    expect(reducedVoltageCurrent(100, 0.5)).toBeCloseTo(50);
    expect(reducedVoltageTorque(40, 0.5)).toBeCloseTo(10);
  });

  it("scales a CT and refuses to compute an open secondary", () => {
    expect(ctSecondaryCurrent(1000, 1000, 5)).toBeCloseTo(5);
    expect(ctSecondaryCurrent(500, 1000, 5)).toBeCloseTo(2.5);
    expect(() => refuseOpenCurrentTransformer()).toThrow(CircuitModelError);
  });
});
