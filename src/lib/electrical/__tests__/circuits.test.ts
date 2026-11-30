import { describe, expect, it } from "vitest";
import {
  CircuitModelError,
  answersMatch,
  energyJoules,
  ohmsCurrent,
  ohmsVoltage,
  parallelResistance,
  powerFromCurrentAndResistance,
  powerFromVoltageAndCurrent,
  rcChargingVolts,
  rlChargingAmps,
  seriesResistance,
  theveninDivider,
  theveninLoadCurrent,
  twoLoopMeshCurrents,
  voltageDivider,
  wattHoursFromJoules,
} from "@/lib/electrical/circuits";

describe("Ohm's law and power", () => {
  it("computes voltage, current, and power with SI units", () => {
    expect(ohmsVoltage(2, 5)).toBe(10);
    expect(ohmsCurrent(10, 5)).toBe(2);
    expect(powerFromVoltageAndCurrent(10, 2)).toBe(20);
    expect(powerFromCurrentAndResistance(2, 5)).toBe(20);
  });

  it("rejects a short when someone asks Ohm's law for current", () => {
    expect(() => ohmsCurrent(12, 0)).toThrow(CircuitModelError);
  });

  it("converts energy without dropping the 3600", () => {
    expect(energyJoules(10, 3600)).toBe(36000);
    expect(wattHoursFromJoules(36000)).toBe(10);
  });
});

describe("series, parallel, and a divider", () => {
  it("adds series resistors and combines equal parallel resistors", () => {
    expect(seriesResistance([10, 20, 30])).toBe(60);
    expect(parallelResistance([10, 10])).toBe(5);
  });

  it("rejects a zero-ohm parallel branch", () => {
    expect(() => parallelResistance([10, 0])).toThrow(/short/i);
  });

  it("splits 12 V across 2 Ω and 4 Ω", () => {
    const split = voltageDivider(12, 2, 4);
    expect(answersMatch(split.acrossTopV, 4)).toBe(true);
    expect(answersMatch(split.acrossBottomV, 8)).toBe(true);
  });

  it("does not accept a wrong divider answer inside the lab tolerance", () => {
    expect(answersMatch(8, voltageDivider(12, 2, 4).acrossBottomV, 0.05)).toBe(true);
    expect(answersMatch(4, voltageDivider(12, 2, 4).acrossBottomV, 0.05)).toBe(false);
  });
});

describe("Thévenin divider", () => {
  it("finds Vth and Rth for 12 V, 6 Ω series, 3 Ω shunt", () => {
    const result = theveninDivider(12, 6, 3);
    expect(answersMatch(result.vTh, 4)).toBe(true);
    expect(answersMatch(result.rTh, 2)).toBe(true);
    expect(answersMatch(theveninLoadCurrent(result.vTh, result.rTh, 2), 1)).toBe(true);
  });

  it("rejects a shorted shunt", () => {
    expect(() => theveninDivider(12, 6, 0)).toThrow(CircuitModelError);
  });

  it("does not accept a swapped divider answer", () => {
    expect(answersMatch(8, theveninDivider(12, 6, 3).vTh, 0.05)).toBe(false);
  });
});

describe("first-order transients", () => {
  it("charges a capacitor to one time constant", () => {
    const voltage = rcChargingVolts(10, 1000, 0.001, 1);
    expect(answersMatch(voltage, 10 * (1 - Math.exp(-1)), 1e-9)).toBe(true);
  });

  it("raises inductor current to one time constant", () => {
    const current = rlChargingAmps(10, 5, 5, 1);
    expect(answersMatch(current, 2 * (1 - Math.exp(-1)), 1e-9)).toBe(true);
  });

  it("rejects a negative time", () => {
    expect(() => rcChargingVolts(10, 1000, 0.001, -1)).toThrow(CircuitModelError);
    expect(() => rlChargingAmps(10, 5, 5, -1)).toThrow(CircuitModelError);
  });
});

describe("two-loop mesh currents", () => {
  it("solves a known resistive network", () => {
    const currents = twoLoopMeshCurrents({ v1: 10, v2: 0, r1: 4, r2: 6, r3: 2 });
    expect(answersMatch(currents.i1, 80 / 44)).toBe(true);
    expect(answersMatch(currents.i2, 20 / 44)).toBe(true);
    expect(answersMatch(currents.iShared, 60 / 44)).toBe(true);
  });

  it("rejects a singular resistor set", () => {
    expect(() => twoLoopMeshCurrents({ v1: 1, v2: 1, r1: 0, r2: 0, r3: 0 })).toThrow(
      CircuitModelError,
    );
  });
});
