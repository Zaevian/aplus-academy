import { describe, expect, it } from "vitest";
import { CircuitModelError } from "@/lib/electrical/circuits";
import { sineRmsFromPeak } from "@/lib/electrical/ac";
import {
  SINE_FORM_FACTOR,
  averageRespondingReading,
  bipolarSquareRms,
  meterLoadedVolts,
  productUncertainty,
  tracePeriodSeconds,
  waveformRms,
} from "@/lib/electrical/measure";

describe("Level 4 measurement", () => {
  it("loads a voltmeter as a divider with the source resistance", () => {
    expect(meterLoadedVolts(10, 1000, 1000)).toBeCloseTo(5);
    expect(meterLoadedVolts(10, 1000, 1e6)).toBeCloseTo(10 * 1e6 / 1_001_000);
    expect(() => meterLoadedVolts(10, 1000, 0)).toThrow(CircuitModelError);
  });

  it("matches sine and square-wave RMS to the closed forms", () => {
    expect(bipolarSquareRms(10)).toBe(10);
    expect(bipolarSquareRms(10)).not.toBeCloseTo(sineRmsFromPeak(10));
    expect(waveformRms([10, -10, 10, -10])).toBeCloseTo(10);
    const sineSamples = Array.from({ length: 360 }, (_, degree) => 10 * Math.sin((degree * Math.PI) / 180));
    expect(waveformRms(sineSamples)).toBeCloseTo(sineRmsFromPeak(10), 2);
    expect(averageRespondingReading(10)).toBeCloseTo(10 * SINE_FORM_FACTOR);
    expect(averageRespondingReading(10)).not.toBeCloseTo(10);
  });

  it("combines a power uncertainty and reads a trace period", () => {
    expect(productUncertainty(10, 0.1, 2, 0.02)).toBeCloseTo(Math.hypot(0.2, 0.2));
    expect(tracePeriodSeconds(4, 0.0005)).toBeCloseTo(0.002);
    expect(() => productUncertainty(10, -0.1, 2, 0.02)).toThrow(CircuitModelError);
  });
});
