import { describe, expect, it } from "vitest";
import { CircuitModelError } from "@/lib/electrical/circuits";
import {
  capacitorForPowerFactor,
  changePerUnitBase,
  impedanceBase,
  ohmsToPerUnit,
  perUnitToOhms,
  shortLineDrop,
  shortLineModelApplies,
} from "@/lib/electrical/lines";

const example = {
  receivingV: 100,
  currentA: 10,
  resistanceOhm: 0.5,
  reactanceOhm: 0.5,
  lagRad: Math.acos(0.8),
};

describe("Level 7 lines", () => {
  it("matches the worked short-line drop and agrees in per-unit", () => {
    const physical = shortLineDrop(example);
    expect(physical.sendingMagnitude).toBeCloseTo(Math.hypot(107, 1), 6);
    expect(physical.drop).toBeCloseTo(Math.hypot(107, 1) - 100, 6);
    const vBase = 100;
    const sBase = 1000;
    expect(impedanceBase(vBase, sBase)).toBeCloseTo(10);
    const zPu = ohmsToPerUnit(0.5, vBase, sBase);
    expect(zPu).toBeCloseTo(0.05);
    const pu = shortLineDrop({
      receivingV: 1,
      currentA: 1,
      resistanceOhm: zPu,
      reactanceOhm: zPu,
      lagRad: example.lagRad,
    });
    expect(pu.sendingMagnitude * vBase).toBeCloseTo(physical.sendingMagnitude, 6);
    expect(perUnitToOhms(zPu, vBase, sBase)).toBeCloseTo(0.5);
  });

  it("changes a per-unit base and refuses the short-line model when charging dominates", () => {
    expect(changePerUnitBase({
      perUnit: 0.05,
      oldPowerBase: 1000,
      oldVoltageBase: 100,
      newPowerBase: 2000,
      newVoltageBase: 100,
    })).toBeCloseTo(0.1);
    expect(shortLineModelApplies(10, 0.5)).toBe(true);
    expect(shortLineModelApplies(10, 2)).toBe(false);
    expect(() => shortLineModelApplies(0, 1)).toThrow(CircuitModelError);
  });

  it("sizes capacitors that raise power factor", () => {
    const kvar = capacitorForPowerFactor(100, 0.8, 0.95);
    const expected = 100 * (Math.tan(Math.acos(0.8)) - Math.tan(Math.acos(0.95)));
    expect(kvar).toBeCloseTo(expected, 6);
    expect(kvar).toBeGreaterThan(40);
    expect(kvar).toBeLessThan(45);
  });
});
