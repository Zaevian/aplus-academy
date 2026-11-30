import { describe, expect, it } from "vitest";
import { CircuitModelError } from "@/lib/electrical/circuits";
import {
  acPowerTriangle,
  periodSeconds,
  phasorDivide,
  polarOf,
  rcLowPassMagnitude,
  resonantOmega,
  seriesImpedance,
  seriesNetReactance,
  seriesQuality,
  sinePeakFromRms,
  sineRmsFromPeak,
} from "@/lib/electrical/ac";

describe("AC steady state", () => {
  it("keeps RMS distinct from peak", () => {
    expect(sineRmsFromPeak(10)).toBeCloseTo(10 / Math.SQRT2);
    expect(sineRmsFromPeak(10)).not.toBeCloseTo(10);
    expect(sinePeakFromRms(10 / Math.SQRT2)).toBeCloseTo(10);
    expect(() => sineRmsFromPeak(-1)).toThrow(CircuitModelError);
  });

  it("solves one series RL phasor current", () => {
    const impedance = seriesImpedance(3, 4, 0);
    expect(impedance).toEqual({ re: 3, im: 4 });
    const current = phasorDivide({ re: 10, im: 0 }, impedance);
    const polar = polarOf(current);
    expect(polar.magnitude).toBeCloseTo(2);
    expect(polar.angleRad).toBeCloseTo(-Math.atan2(4, 3));
    expect(periodSeconds(50)).toBeCloseTo(0.02);
    expect(() => periodSeconds(0)).toThrow(CircuitModelError);
  });

  it("splits real, reactive, and apparent power", () => {
    const theta = Math.atan2(4, 3);
    const power = acPowerTriangle(10, 2, theta);
    expect(power.apparentVa).toBeCloseTo(20);
    expect(power.realW).toBeCloseTo(12);
    expect(power.reactiveVar).toBeCloseTo(16);
    expect(power.powerFactor).toBeCloseTo(0.6);
    expect(power.realW).not.toBeCloseTo(power.apparentVa);
  });

  it("hits resonance at 1/sqrt(LC) and misses it off tune", () => {
    expect(resonantOmega(1, 1)).toBeCloseTo(1);
    expect(seriesNetReactance(1, 1, 1)).toBeCloseTo(0);
    expect(seriesNetReactance(2, 1, 1)).toBeCloseTo(1.5);
    expect(seriesQuality(10, 1, 1)).toBeCloseTo(0.1);
    expect(rcLowPassMagnitude(1, 1, 1)).toBeCloseTo(1 / Math.SQRT2);
    expect(() => resonantOmega(0, 1)).toThrow(CircuitModelError);
  });
});
