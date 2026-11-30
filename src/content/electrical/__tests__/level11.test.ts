import { describe, expect, it } from "vitest";
import { ELECTRICAL_LABS, ELECTRICAL_LESSONS, ELECTRICAL_QUESTIONS } from "@/content/electrical";
import {
  ELECTRICAL_BUILDING_CAPSTONE,
  ELECTRICAL_FAULT_LAB,
  ELECTRICAL_FEEDER_LAB,
  ELECTRICAL_GENERALIST_CAPSTONE,
  ELECTRICAL_VEHICLE_CAPSTONE,
  ELECTRICAL_VEHICLE_LAB,
  electricalSeniorEngineering,
} from "@/lib/electrical-progress";

const FORBIDDEN = ["lorem ipsum", "todo add", "placeholder", "tbd", "coming soon"];

describe("Electrical vehicles", () => {
  it("publishes 11 Level 11 lessons and the vehicle lab without Rank 9", () => {
    const level11 = ELECTRICAL_LESSONS.filter((lesson) => lesson.id.startsWith("EL-L11"));
    expect(level11).toHaveLength(11);
    expect(level11.at(-1)?.id).toBe(ELECTRICAL_VEHICLE_CAPSTONE);
    const published = new Set(ELECTRICAL_LESSONS.map((lesson) => lesson.id));
    const slugs = ELECTRICAL_LESSONS.map((lesson) => lesson.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const lesson of level11) {
      expect(lesson.parts).toHaveLength(20);
      for (const prerequisite of lesson.prerequisites) expect(published.has(prerequisite)).toBe(true);
      const blob = JSON.stringify(lesson).toLowerCase();
      for (const word of FORBIDDEN) expect(blob.includes(word)).toBe(false);
    }
    const capstone = JSON.stringify(level11.at(-1));
    expect(capstone).toContain("Rank 9");
    expect(capstone.toLowerCase()).toContain("does not award rank 9");
    expect(ELECTRICAL_LESSONS.some((lesson) => lesson.id.startsWith("EL-L12"))).toBe(false);
    expect(ELECTRICAL_LABS.map((lab) => lab.id)).toContain("EL-LAB-EV");
    expect(
      electricalSeniorEngineering(
        [ELECTRICAL_BUILDING_CAPSTONE, ELECTRICAL_VEHICLE_CAPSTONE],
        [ELECTRICAL_FEEDER_LAB, ELECTRICAL_VEHICLE_LAB],
      ),
    ).toBe(false);
    expect(
      electricalSeniorEngineering(
        [ELECTRICAL_BUILDING_CAPSTONE, ELECTRICAL_VEHICLE_CAPSTONE, "EL-L12-M06-L01", ELECTRICAL_GENERALIST_CAPSTONE, "PREP-PVA-01"],
        [ELECTRICAL_FEEDER_LAB, ELECTRICAL_VEHICLE_LAB],
      ),
    ).toBe(false);
    const questions = ELECTRICAL_QUESTIONS.filter((question) => question.lessonId.startsWith("EL-L11"));
    for (const question of questions) {
      expect(question.stem.trim().length).toBeGreaterThan(8);
      expect(question.correct).toEqual(["a"]);
      expect(new Set(question.choices.map((choice) => choice.text)).size).toBe(question.choices.length);
    }
  });
});
