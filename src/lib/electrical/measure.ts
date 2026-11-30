/**
 * Measurement arithmetic for Electrical Level 4.
 * Voltages in volts, resistances in ohms, waveform samples in the same unit as the wave.
 */

import { CircuitModelError } from "@/lib/electrical/circuits";

/** Voltmeter reading when the meter resistance loads a source resistance. */
export function meterLoadedVolts(sourceV: number, sourceOhm: number, meterOhm: number): number {
  assertFinite(sourceV, sourceOhm, meterOhm);
  if (sourceOhm < 0 || meterOhm <= 0) {
    throw new CircuitModelError(
      "Meter loading needs a non-negative source resistance and a positive meter resistance. A zero-ohm meter is a short, not a voltmeter.",
    );
  }
  return (sourceV * meterOhm) / (sourceOhm + meterOhm);
}

/** RMS of a bipolar square wave of amplitude A (from −A to +A). */
export function bipolarSquareRms(amplitude: number): number {
  assertFinite(amplitude);
  if (amplitude < 0) throw new CircuitModelError("Amplitude cannot be negative.");
  return amplitude;
}

/** Waveform RMS, mean of squares over the samples. This is not the n−1 sample spread. */
export function waveformRms(samples: readonly number[]): number {
  if (samples.length === 0) throw new CircuitModelError("Waveform RMS needs at least one sample.");
  assertFinite(...samples);
  const meanSquare = samples.reduce((sum, sample) => sum + sample * sample, 0) / samples.length;
  return Math.sqrt(meanSquare);
}

/** Scale an average-responding meter uses so that a sine reads as RMS. π / (2√2). */
export const SINE_FORM_FACTOR = Math.PI / (2 * Math.SQRT2);

export function averageRespondingReading(meanAbsolute: number): number {
  assertFinite(meanAbsolute);
  if (meanAbsolute < 0) throw new CircuitModelError("A mean absolute value cannot be negative.");
  return meanAbsolute * SINE_FORM_FACTOR;
}

/** Independent product uncertainty: δ(ab) = hypot(b·δa, a·δb). */
export function productUncertainty(
  valueA: number,
  deltaA: number,
  valueB: number,
  deltaB: number,
): number {
  assertFinite(valueA, deltaA, valueB, deltaB);
  if (deltaA < 0 || deltaB < 0) {
    throw new CircuitModelError("An uncertainty is a magnitude. Pass it as a positive number.");
  }
  return Math.hypot(valueB * deltaA, valueA * deltaB);
}

export function tracePeriodSeconds(divisions: number, secondsPerDivision: number): number {
  assertFinite(divisions, secondsPerDivision);
  if (divisions <= 0 || secondsPerDivision <= 0) {
    throw new CircuitModelError("A trace period needs a positive division count and a positive time per division.");
  }
  return divisions * secondsPerDivision;
}

function assertFinite(...values: number[]) {
  if (values.some((value) => !Number.isFinite(value))) {
    throw new CircuitModelError("Every input must be a finite number.");
  }
}
