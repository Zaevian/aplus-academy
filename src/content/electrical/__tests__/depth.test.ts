import { describe, expect, it } from "vitest";
import { ELECTRICAL_LESSONS, ELECTRICAL_QUESTIONS, getElectricalQuestion } from "@/content/electrical";
import { shortLineDrop } from "@/lib/electrical/lines";
import { SECOND } from "@/lib/electrical/second-cases";
import { ohmsVoltage, powerFromCurrentAndResistance } from "@/lib/electrical/circuits";
import { resistiveCurrent, resistiveDrop } from "@/lib/electrical/building";
import { boltedFaultPu, faultAmperes, threePhaseCurrentBase } from "@/lib/electrical/faults";
import { cityModel, CITY_DEFAULTS } from "@/lib/electrical/city";
import { tripEnergyWh, chargeHours, chargerFeederCurrent } from "@/lib/electrical/vehicle";

const CAPSTONES = [
  "EL-L01-M05-L01",
  "EL-L02-M06-L01",
  "EL-L03-M07-L01",
  "EL-L04-M05-L01",
  "EL-L05-M05-L01",
  "EL-L06-M06-L01",
  "EL-L07-M06-L01",
  "EL-L08-M06-L01",
  "EL-L09-M06-L01",
  "EL-L10-M06-L01",
  "EL-L11-M05-L01",
  "EL-L12-M06-L01",
  "EL-L13-M09-L01",
  "EL-L14-M05-L02",
];

const FORBIDDEN = ["lorem ipsum", "todo add", "placeholder", "tbd", "coming soon"];

describe("Capstone depth", () => {
  it("adds one conceptual question, two graded questions, and a second worked example", () => {
    for (const id of CAPSTONES) {
      const lesson = ELECTRICAL_LESSONS.find((item) => item.id === id);
      const conceptual = lesson?.parts.find((part) => part.kind === "check" && part.role === "conceptual");
      const graded = lesson?.parts.find((part) => part.kind === "check" && part.role === "graded");
      const worked = lesson?.parts.find((part) => part.id === `${id}-p08`);
      expect(conceptual && conceptual.kind === "check" ? conceptual.questionIds.length : 0).toBe(4);
      expect(graded && graded.kind === "check" ? graded.questionIds.length : 0).toBe(8);
      expect(worked && "body" in worked ? worked.body : "").toMatch(/second/i);
    }
  });

  it("keeps the new questions original, keyed, and no longer than their distractors", () => {
    const added = ELECTRICAL_QUESTIONS.filter((question) => /-p13-Q004$|-p17-Q007$|-p17-Q008$/.test(question.id));
    expect(added.length).toBe(CAPSTONES.length * 3);
    for (const question of added) {
      expect(question.stem.trim().length).toBeGreaterThan(8);
      expect(question.correct).toEqual(["a"]);
      const texts = question.choices.map((choice) => choice.text);
      expect(new Set(texts).size).toBe(texts.length);
      const key = question.choices[0]?.text.length ?? 0;
      const longestOther = Math.max(...question.choices.slice(1).map((choice) => choice.text.length));
      expect(key).toBeLessThanOrEqual(longestOther);
      const blob = JSON.stringify(question).toLowerCase();
      for (const word of FORBIDDEN) expect(blob.includes(word)).toBe(false);
      expect(getElectricalQuestion(question.id)?.id).toBe(question.id);
    }
  });

  it("states the short-line magnitude as hypot(107, 1)", () => {
    expect(Math.hypot(107, 1)).toBeCloseTo(107.005, 3);
    const lesson = ELECTRICAL_LESSONS.find((item) => item.id === "EL-L07-M01-L02");
    const blob = JSON.stringify(lesson);
    expect(blob).toContain("about 107.005 V");
    expect(blob).not.toContain("about 106.96 V. The drop");
    const five = shortLineDrop({
      receivingV: 100,
      currentA: SECOND.line.current,
      resistanceOhm: 0.5,
      reactanceOhm: 0.5,
      lagRad: Math.acos(0.8),
    });
    expect(five.sendingMagnitude).toBeCloseTo(103.5, 1);
    expect(five.drop).toBeCloseTo(3.5, 1);
  });
});

describe("Second lab cases", () => {
  it("uses the same functions as the first cases", () => {
    expect(ohmsVoltage(SECOND.ohm.amps, SECOND.ohm.ohms)).toBe(12);
    expect(powerFromCurrentAndResistance(SECOND.ohm.amps, SECOND.ohm.ohms)).toBe(36);
    expect(resistiveCurrent(SECOND.feeder.watts, SECOND.feeder.volts)).toBe(5);
    expect(resistiveDrop(5, SECOND.feeder.ohms)).toBe(1);
    expect(boltedFaultPu(1, SECOND.fault.z)).toBe(4);
    expect(faultAmperes(4, threePhaseCurrentBase(100e6, 13800)) / 1000).toBeCloseTo(16.7, 1);
    const city = cityModel({ ...CITY_DEFAULTS, population: SECOND.cityPopulation });
    expect(city.dailyEnergyKwh).toBe(1_000_000);
    expect(city.peakKw).toBeCloseTo(83333, 0);
    expect(tripEnergyWh(SECOND.ev.tripW, SECOND.ev.hours) / 1000).toBe(20);
    expect(chargeHours(tripEnergyWh(SECOND.ev.tripW, SECOND.ev.hours), SECOND.ev.chargerW)).toBe(2);
    expect(chargerFeederCurrent(SECOND.ev.chargerW, SECOND.ev.volts, 1)).toBeCloseTo(41.7, 1);
  });
});
