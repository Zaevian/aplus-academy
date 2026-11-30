import { describe, expect, it } from "vitest";
import { CircuitModelError, rcChargingVolts } from "@/lib/electrical/circuits";
import {
  COULOMB_K,
  chargeFromConstantCurrent,
  coulombForceOnSecond,
  divideComplex,
  dot,
  euler,
  firstOrderResidual,
  longWireFieldTesla,
  multiplyComplex,
  pointChargeField,
  projectionX,
  projectionY,
  rcChargingSlope,
  rectangularToPolar,
  sampleMean,
  sampleSpread,
  slope,
  toSi,
  vectorAdd,
  vectorMagnitude,
} from "@/lib/electrical/math";

describe("Level 3 math", () => {
  it("converts prefixes to SI", () => {
    expect(toSi(2.2, "k")).toBe(2200);
    expect(toSi(4.7, "u")).toBeCloseTo(4.7e-6);
    expect(toSi(3.3, "m")).toBeCloseTo(0.0033);
    expect(toSi(1.5, "M")).toBe(1.5e6);
  });

  it("reads slope as rise over run and rejects a vertical line", () => {
    expect(slope(0, 0, 2, 10)).toBe(5);
    expect(() => slope(1, 0, 1, 5)).toThrow(CircuitModelError);
  });

  it("projects a length and adds plane vectors", () => {
    expect(projectionX(5, 0)).toBeCloseTo(5);
    expect(projectionY(5, Math.PI / 2)).toBeCloseTo(5);
    expect(vectorMagnitude(3, 4)).toBe(5);
    expect(vectorAdd(1, 2, 3, 4)).toEqual({ x: 4, y: 6 });
    expect(vectorMagnitude(3, 4)).not.toBe(3 + 4);
  });

  it("computes a dot product, including a perpendicular pair", () => {
    expect(dot(3, 4, 4, -3)).toBe(0);
    expect(dot(3, 4, 3, 4)).toBe(25);
  });

  it("converts, multiplies, and divides complex numbers", () => {
    const polar = rectangularToPolar({ re: 3, im: 4 });
    expect(polar.magnitude).toBe(5);
    expect(polar.angleRad).toBeCloseTo(Math.atan2(4, 3));
    expect(multiplyComplex({ re: 3, im: 4 }, { re: 1, im: 1 })).toEqual({ re: -1, im: 7 });
    const quotient = divideComplex({ re: 3, im: 4 }, { re: 1, im: 1 });
    expect(quotient.re).toBeCloseTo(3.5);
    expect(quotient.im).toBeCloseTo(0.5);
    expect(() => divideComplex({ re: 1, im: 0 }, { re: 0, im: 0 })).toThrow(CircuitModelError);
  });

  it("uses Euler's identity at the right angle and at a half turn", () => {
    const quarter = euler(Math.PI / 2);
    expect(quarter.re).toBeCloseTo(0);
    expect(quarter.im).toBeCloseTo(1);
    const half = euler(Math.PI);
    expect(half.re).toBeCloseTo(-1);
    expect(half.im).toBeCloseTo(0);
  });

  it("computes the Coulomb vector and refuses zero separation", () => {
    const same = coulombForceOnSecond(1e-6, 1e-6, 1);
    expect(same.newtonX).toBeCloseTo(COULOMB_K * 1e-12);
    expect(same.direction).toBe("repel");
    const opposite = coulombForceOnSecond(1e-6, -1e-6, 1);
    expect(opposite.newtonX).toBeCloseTo(-COULOMB_K * 1e-12);
    expect(opposite.direction).toBe("attract");
    expect(pointChargeField(1e-6, 1)).toBeCloseTo(COULOMB_K * 1e-6);
    expect(pointChargeField(-1e-6, 1)).toBeCloseTo(-COULOMB_K * 1e-6);
    expect(() => coulombForceOnSecond(1e-6, 1e-6, 0)).toThrow(CircuitModelError);
    expect(() => pointChargeField(1e-6, 0)).toThrow(CircuitModelError);
  });

  it("gives the long-wire field and its direction is not part of the magnitude", () => {
    expect(longWireFieldTesla(10, 0.1)).toBeCloseTo(2e-5);
    expect(() => longWireFieldTesla(10, 0)).toThrow(CircuitModelError);
  });

  it("checks the RC solution by differentiating it", () => {
    const source = 10;
    const resistance = 1000;
    const capacitance = 0.001;
    const t = 1;
    const voltage = rcChargingVolts(source, resistance, capacitance, t);
    const rate = rcChargingSlope(source, resistance, capacitance, t);
    expect(rate).toBeCloseTo((source / 1) * Math.exp(-1));
    expect(rcChargingSlope(source, resistance, capacitance, 0)).toBeCloseTo(10);
    expect(firstOrderResidual(source, resistance, capacitance, voltage, rate)).toBeCloseTo(0, 8);
    const bogus = firstOrderResidual(source, resistance, capacitance, source * t, source);
    expect(Math.abs(bogus)).toBeGreaterThan(1);
  });

  it("accumulates charge and summarizes a sample without inventing a one-point spread", () => {
    expect(chargeFromConstantCurrent(2, 5)).toBe(10);
    expect(() => chargeFromConstantCurrent(2, -1)).toThrow(CircuitModelError);
    expect(sampleMean([9.8, 10, 10.2])).toBeCloseTo(10);
    expect(sampleSpread([9.8, 10, 10.2])).toBeCloseTo(0.2);
    expect(() => sampleSpread([10])).toThrow(CircuitModelError);
  });
});
