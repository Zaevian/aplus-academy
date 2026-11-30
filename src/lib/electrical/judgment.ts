/** Present worth, annual worth, and a reported uncertainty band. */

import { CircuitModelError } from "@/lib/electrical/circuits";

/** P = F / (1 + i)^n */
export function presentWorth(future: number, rate: number, periods: number): number {
  assertMoney(future, rate, periods);
  return future / (1 + rate) ** periods;
}

/** AW = P * i(1+i)^n / ((1+i)^n − 1) */
export function annualWorth(present: number, rate: number, periods: number): number {
  assertMoney(present, rate, periods);
  if (periods <= 0) throw new CircuitModelError("Annual worth needs at least one period.");
  const growth = (1 + rate) ** periods;
  return (present * (rate * growth)) / (growth - 1);
}

export function uncertaintyBand(value: number, delta: number): { low: number; high: number } {
  if (![value, delta].every(Number.isFinite) || delta < 0) {
    throw new CircuitModelError("An uncertainty band needs a finite value and a non-negative half-width.");
  }
  return { low: value - delta, high: value + delta };
}

function assertMoney(amount: number, rate: number, periods: number) {
  if (![amount, rate, periods].every(Number.isFinite)) {
    throw new CircuitModelError("Every money input must be a finite number.");
  }
  if (amount < 0 || rate < 0 || periods < 0) {
    throw new CircuitModelError("Amount, rate, and periods cannot be negative.");
  }
}
