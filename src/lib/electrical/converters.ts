/** Converter and single-diode arithmetic for Electrical Level 9. */

import { CircuitModelError } from "@/lib/electrical/circuits";

export function buckVoltage(inputVoltage: number, duty: number): number {
  assertDuty(inputVoltage, duty);
  return inputVoltage * duty;
}

export function buckCurrentRipple(input: {
  inputVoltage: number;
  duty: number;
  periodS: number;
  inductanceH: number;
}): number {
  const { inputVoltage, duty, periodS, inductanceH } = input;
  assertDuty(inputVoltage, duty);
  assertFinite(periodS, inductanceH);
  if (periodS <= 0 || inductanceH <= 0) {
    throw new CircuitModelError("Ripple needs a positive period and inductance.");
  }
  const output = buckVoltage(inputVoltage, duty);
  return ((inputVoltage - output) * duty * periodS) / inductanceH;
}

export function boostVoltage(inputVoltage: number, duty: number): number {
  assertDuty(inputVoltage, duty);
  if (duty >= 1) {
    throw new CircuitModelError("Ideal boost voltage is undefined at a duty of 1. The switch would never release the inductor.");
  }
  return inputVoltage / (1 - duty);
}

/**
 * Linear-range full-bridge model stated in the lesson:
 * fundamental peak = modulation index times DC link voltage.
 * The index must stay from 0 through 1.
 */
export function inverterFundamentalPeak(modulationIndex: number, dcLinkV: number): number {
  assertFinite(modulationIndex, dcLinkV);
  if (modulationIndex < 0 || modulationIndex > 1 || dcLinkV < 0) {
    throw new CircuitModelError(
      "This average model is linear only for a modulation index from 0 through 1 and a non-negative DC link.",
    );
  }
  return modulationIndex * dcLinkV;
}

/** Single-diode current without shunt or series resistance: Iph − I0 (e^{V/Vt} − 1). */
export function singleDiodeCurrent(input: {
  voltage: number;
  photoCurrentA: number;
  saturationA: number;
  thermalVoltage: number;
}): number {
  const { voltage, photoCurrentA, saturationA, thermalVoltage } = input;
  assertFinite(voltage, photoCurrentA, saturationA, thermalVoltage);
  if (photoCurrentA < 0 || saturationA <= 0 || thermalVoltage <= 0 || voltage < 0) {
    throw new CircuitModelError("The diode model needs non-negative voltage and photocurrent, and positive saturation current and thermal voltage.");
  }
  return photoCurrentA - saturationA * (Math.exp(voltage / thermalVoltage) - 1);
}

export function maximumPowerPoint(input: {
  photoCurrentA: number;
  saturationA: number;
  thermalVoltage: number;
  samples: number;
}): { voltage: number; current: number; power: number } {
  const { samples } = input;
  if (!Number.isInteger(samples) || samples < 2) {
    throw new CircuitModelError("Maximum power is the maximum of at least two computed samples, not a closed brand formula.");
  }
  const vocGuess = input.thermalVoltage * Math.log(input.photoCurrentA / input.saturationA + 1);
  let best = { voltage: 0, current: input.photoCurrentA, power: 0 };
  for (let step = 0; step < samples; step += 1) {
    const voltage = (vocGuess * step) / (samples - 1);
    const current = singleDiodeCurrent({ ...input, voltage });
    const power = voltage * current;
    if (current > 0 && power > best.power) best = { voltage, current, power };
  }
  return best;
}

function assertDuty(inputVoltage: number, duty: number) {
  assertFinite(inputVoltage, duty);
  if (inputVoltage < 0 || duty < 0 || duty > 1) {
    throw new CircuitModelError("Duty cycle is a fraction from 0 to 1, and input voltage cannot be negative.");
  }
}

function assertFinite(...values: number[]) {
  if (values.some((value) => !Number.isFinite(value))) {
    throw new CircuitModelError("Every input must be a finite number.");
  }
}
