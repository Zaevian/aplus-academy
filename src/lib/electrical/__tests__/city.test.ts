import { describe, expect, it } from "vitest";
import { CITY_DEFAULTS, cityModel } from "@/lib/electrical/city";
import { annualWorth, presentWorth, uncertaintyBand } from "@/lib/electrical/judgment";
import { CircuitModelError } from "@/lib/electrical/circuits";

describe("City sandbox and engineering economy", () => {
  it("locks the default city of 200,000 and a second population", () => {
    const city = cityModel(CITY_DEFAULTS);
    expect(city.dailyEnergyKwh).toBeCloseTo(2_000_000);
    expect(city.averageKw).toBeCloseTo(2_000_000 / 24);
    expect(city.peakKw).toBeCloseTo(2_000_000 / 24 / 0.5);
    expect(city.currentA).toBeCloseTo((city.peakKw * 1000) / 13_800);
    expect(city.lossW).toBeCloseTo(city.currentA ** 2 * 0.05);
    expect(city).not.toHaveProperty("substation");

    const half = cityModel({ ...CITY_DEFAULTS, population: 100_000 });
    expect(half.dailyEnergyKwh).toBeCloseTo(1_000_000);
    expect(half.peakKw).toBeCloseTo(city.peakKw / 2);
    expect(half.currentA).toBeCloseTo(city.currentA / 2);
    expect(half.lossW).toBeCloseTo(city.lossW / 4);
    expect(() => cityModel({ ...CITY_DEFAULTS, loadFactor: 0 })).toThrow(CircuitModelError);
  });

  it("discounts 121 over two years at 10 percent and writes a band", () => {
    expect(presentWorth(121, 0.1, 2)).toBeCloseTo(100);
    expect(annualWorth(100, 0.1, 2)).toBeCloseTo(57.619, 2);
    expect(annualWorth(180, 0.1, 4)).toBeLessThan(annualWorth(100, 0.1, 2));
    expect(uncertaintyBand(10, 0.2)).toEqual({ low: 9.8, high: 10.2 });
  });
});
