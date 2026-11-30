/** Sampling, alias, op-amp gain, and a first-order magnitude for Level 13. */

import { CircuitModelError } from "@/lib/electrical/circuits";

export function nyquistHz(sampleHz: number): number {
  assertPositive(sampleHz, "A sample rate");
  return sampleHz / 2;
}

/**
 * A tone between the Nyquist rate and the sample rate folds to fs − f.
 * Tones above the sample rate, or at or below Nyquist, are outside this one-fold model.
 */
export function aliasHz(toneHz: number, sampleHz: number): number {
  assertPositive(sampleHz, "A sample rate");
  assertFinite(toneHz);
  if (toneHz <= sampleHz / 2 || toneHz >= sampleHz) {
    throw new CircuitModelError("This alias model folds a tone strictly between the Nyquist rate and the sample rate.");
  }
  return sampleHz - toneHz;
}

/** Inverting op-amp gain, ideal: −Rf / Rin. */
export function invertingGain(feedbackOhm: number, inputOhm: number): number {
  assertPositive(feedbackOhm, "Feedback resistance");
  assertPositive(inputOhm, "Input resistance");
  return -feedbackOhm / inputOhm;
}

/** Magnitude of 1 / (1 + j ω τ). */
export function lowpassMagnitude(omegaRadPerS: number, tauS: number): number {
  assertFinite(omegaRadPerS, tauS);
  if (omegaRadPerS < 0 || tauS <= 0) {
    throw new CircuitModelError("The low-pass magnitude needs a non-negative frequency and a positive time constant.");
  }
  return 1 / Math.sqrt(1 + (omegaRadPerS * tauS) ** 2);
}

function assertPositive(value: number, label: string) {
  assertFinite(value);
  if (value <= 0) throw new CircuitModelError(`${label} must be positive.`);
}

function assertFinite(...values: number[]) {
  if (values.some((value) => !Number.isFinite(value))) {
    throw new CircuitModelError("Every input must be a finite number.");
  }
}
