import { describe, expect, it } from "vitest";
import { CircuitModelError } from "@/lib/electrical/circuits";
import { aliasHz, invertingGain, lowpassMagnitude, nyquistHz } from "@/lib/electrical/signals";

describe("Level 13 sampling, gain, and transfer magnitude", () => {
  it("folds 5000 Hz at 8000 samples per second and checks gain and magnitude", () => {
    expect(nyquistHz(8000)).toBeCloseTo(4000);
    expect(aliasHz(5000, 8000)).toBeCloseTo(3000);
    expect(invertingGain(20000, 2000)).toBeCloseTo(-10);
    expect(lowpassMagnitude(100, 0.01)).toBeCloseTo(1 / Math.sqrt(2));
    expect(lowpassMagnitude(0, 0.01)).toBeCloseTo(1);
    expect(() => aliasHz(3000, 8000)).toThrow(CircuitModelError);
    expect(() => invertingGain(0, 1)).toThrow(CircuitModelError);
  });
});
