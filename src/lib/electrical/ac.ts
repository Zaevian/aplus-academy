/**
 * AC steady-state arithmetic for published Electrical lessons.
 * RMS voltages and currents, impedances in ohms, angles in radians.
 */

import { CircuitModelError } from "@/lib/electrical/circuits";
import { divideComplex, rectangularToPolar, type Complex } from "@/lib/electrical/math";

export function sineRmsFromPeak(peak: number): number {
  assertPositiveScale(peak);
  return peak / Math.SQRT2;
}

export function sinePeakFromRms(rms: number): number {
  assertPositiveScale(rms);
  return rms * Math.SQRT2;
}

export function periodSeconds(frequencyHz: number): number {
  assertFinite(frequencyHz);
  if (frequencyHz <= 0) {
    throw new CircuitModelError("Period needs a positive frequency. Zero hertz is DC, not this formula.");
  }
  return 1 / frequencyHz;
}

/** Series R, XL, and XC. Reactance is XL − XC. Negative values are refused; use zero for a missing element. */
export function seriesImpedance(
  resistanceOhm: number,
  inductiveOhm: number,
  capacitiveOhm: number,
): Complex {
  assertFinite(resistanceOhm, inductiveOhm, capacitiveOhm);
  if (resistanceOhm < 0 || inductiveOhm < 0 || capacitiveOhm < 0) {
    throw new CircuitModelError("Series impedance takes non-negative R, XL, and XC. A negative reactance is not how this function encodes a capacitor.");
  }
  return { re: resistanceOhm, im: inductiveOhm - capacitiveOhm };
}

export function phasorDivide(voltage: Complex, impedance: Complex): Complex {
  return divideComplex(voltage, impedance);
}

export function resonantOmega(inductanceH: number, capacitanceF: number): number {
  assertFinite(inductanceH, capacitanceF);
  if (inductanceH <= 0 || capacitanceF <= 0) {
    throw new CircuitModelError("Resonance needs a positive inductance and capacitance. Ideal L and C are assumed.");
  }
  return 1 / Math.sqrt(inductanceH * capacitanceF);
}

/** XL − XC at one frequency. Zero is resonance for an ideal series pair. */
export function seriesNetReactance(omegaRadPerS: number, inductanceH: number, capacitanceF: number): number {
  assertFinite(omegaRadPerS, inductanceH, capacitanceF);
  if (omegaRadPerS <= 0 || inductanceH <= 0 || capacitanceF <= 0) {
    throw new CircuitModelError("Net reactance needs a positive frequency, inductance, and capacitance.");
  }
  return omegaRadPerS * inductanceH - 1 / (omegaRadPerS * capacitanceF);
}

/** Series Q = ω0 L / R for ideal L and C. */
export function seriesQuality(resistanceOhm: number, inductanceH: number, capacitanceF: number): number {
  assertFinite(resistanceOhm);
  if (resistanceOhm <= 0) {
    throw new CircuitModelError("Series Q is undefined at zero resistance. An ideal short is not this model.");
  }
  return (resonantOmega(inductanceH, capacitanceF) * inductanceH) / resistanceOhm;
}

/**
 * Magnitude of the capacitor voltage over the source for a series resistor
 * and a capacitor to the return, H = 1 / sqrt(1 + (ωRC)²).
 */
export function rcLowPassMagnitude(omegaRadPerS: number, resistanceOhm: number, capacitanceF: number): number {
  assertFinite(omegaRadPerS, resistanceOhm, capacitanceF);
  if (omegaRadPerS < 0 || resistanceOhm <= 0 || capacitanceF <= 0) {
    throw new CircuitModelError("The first-order low-pass magnitude needs a non-negative frequency and positive R and C.");
  }
  const ratio = omegaRadPerS * resistanceOhm * capacitanceF;
  return 1 / Math.sqrt(1 + ratio * ratio);
}

/**
 * θ is the angle by which the voltage leads the current, in radians.
 * Positive θ is lagging current (inductive). RMS values, not peaks.
 */
export function acPowerTriangle(
  voltageRms: number,
  currentRms: number,
  voltageLeadsCurrentRad: number,
): { realW: number; reactiveVar: number; apparentVa: number; powerFactor: number } {
  assertFinite(voltageRms, currentRms, voltageLeadsCurrentRad);
  if (voltageRms < 0 || currentRms < 0) {
    throw new CircuitModelError("RMS voltage and current are magnitudes. Pass a negative angle for a leading current, not a negative RMS.");
  }
  const apparentVa = voltageRms * currentRms;
  return {
    realW: apparentVa * Math.cos(voltageLeadsCurrentRad),
    reactiveVar: apparentVa * Math.sin(voltageLeadsCurrentRad),
    apparentVa,
    powerFactor: Math.cos(voltageLeadsCurrentRad),
  };
}

export function polarOf(z: Complex): { magnitude: number; angleRad: number } {
  return rectangularToPolar(z);
}

function assertPositiveScale(value: number) {
  assertFinite(value);
  if (value < 0) {
    throw new CircuitModelError("A sine peak or RMS magnitude cannot be negative.");
  }
}

function assertFinite(...values: number[]) {
  if (values.some((value) => !Number.isFinite(value))) {
    throw new CircuitModelError("Every input must be a finite number.");
  }
}
