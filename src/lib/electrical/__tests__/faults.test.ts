import { describe, expect, it } from "vitest";
import { CircuitModelError } from "@/lib/electrical/circuits";
import {
  boltedFaultPu,
  dcPowerFlow,
  faultAmperes,
  groundSequencePu,
  threePhaseCurrentBase,
  zeroSequence,
} from "@/lib/electrical/faults";

describe("Bolted fault and sequence current", () => {
  it("converts 1.0 pu on 0.2 pu at a 100 MVA, 13.8 kV base into amperes", () => {
    const pu = boltedFaultPu(1, 0.2);
    expect(pu).toBeCloseTo(5);
    const base = threePhaseCurrentBase(100e6, 13800);
    expect(base).toBeCloseTo(100e6 / (Math.sqrt(3) * 13800));
    expect(faultAmperes(pu, base)).toBeCloseTo(5 * base);
    expect(zeroSequence(10, 0, 0)).toBeCloseTo(10 / 3);
    expect(groundSequencePu(1, 0.2, 0.2, 0.2)).toBeCloseTo(1 / 0.6);
    expect(dcPowerFlow(0.1, 0.2)).toBeCloseTo(0.5);
    expect(() => boltedFaultPu(1, 0)).toThrow(CircuitModelError);
  });
});
