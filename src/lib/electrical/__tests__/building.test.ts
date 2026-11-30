import { describe, expect, it } from "vitest";
import { CircuitModelError } from "@/lib/electrical/circuits";
import { resistiveCurrent, resistiveDrop } from "@/lib/electrical/building";

describe("Building feeder arithmetic", () => {
  it("matches the 2400 W, 240 V, 0.2 ohm example", () => {
    const current = resistiveCurrent(2400, 240);
    expect(current).toBeCloseTo(10);
    expect(resistiveDrop(current, 0.2)).toBeCloseTo(2);
    expect(() => resistiveCurrent(100, 0)).toThrow(CircuitModelError);
  });
});
