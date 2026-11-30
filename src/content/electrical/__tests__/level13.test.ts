import { describe, expect, it } from "vitest";
import { ELECTRICAL_LESSONS, ELECTRICAL_QUESTIONS } from "@/content/electrical";
import {
  ELECTRICAL_ADVANCED_POWER_CAPSTONE,
  ELECTRICAL_BUILDING_CAPSTONE,
  ELECTRICAL_FAULT_LAB,
  ELECTRICAL_FEEDER_LAB,
  ELECTRICAL_GENERALIST_CAPSTONE,
  ELECTRICAL_VEHICLE_CAPSTONE,
  ELECTRICAL_VEHICLE_LAB,
  electricalSeniorEngineering,
} from "@/lib/electrical-progress";

const FORBIDDEN = ["lorem ipsum", "todo add", "placeholder", "tbd", "coming soon"];
const GATES = [
  ELECTRICAL_BUILDING_CAPSTONE,
  ELECTRICAL_VEHICLE_CAPSTONE,
  ELECTRICAL_ADVANCED_POWER_CAPSTONE,
  ELECTRICAL_GENERALIST_CAPSTONE,
];
const LABS = [ELECTRICAL_FEEDER_LAB, ELECTRICAL_VEHICLE_LAB, ELECTRICAL_FAULT_LAB];

describe("Level 13 and Rank 9", () => {
  it("publishes 23 lessons and awards Rank 9 only when every gate is complete", () => {
    const level13 = ELECTRICAL_LESSONS.filter((lesson) => lesson.id.startsWith("EL-L13"));
    expect(level13).toHaveLength(23);
    expect(level13.at(-1)?.id).toBe(ELECTRICAL_GENERALIST_CAPSTONE);
    const published = new Set(ELECTRICAL_LESSONS.map((lesson) => lesson.id));
    for (const lesson of level13) {
      expect(lesson.parts).toHaveLength(20);
      for (const prerequisite of lesson.prerequisites) expect(published.has(prerequisite)).toBe(true);
      const blob = JSON.stringify(lesson).toLowerCase();
      for (const word of FORBIDDEN) expect(blob.includes(word)).toBe(false);
    }
    const capstone = JSON.stringify(level13.at(-1));
    expect(capstone).toContain("Senior Engineering Knowledge");
    expect(JSON.stringify(level13)).toContain("A+ Academy");
    expect(ELECTRICAL_LESSONS.some((lesson) => lesson.id.startsWith("EL-L14"))).toBe(false);
    expect(electricalSeniorEngineering(GATES, LABS)).toBe(true);
    expect(electricalSeniorEngineering(GATES.slice(0, 3), LABS)).toBe(false);
    expect(electricalSeniorEngineering(GATES, LABS.slice(0, 2))).toBe(false);
    expect(electricalSeniorEngineering([...GATES, "PREP-PVA-01"], [])).toBe(false);
    const questions = ELECTRICAL_QUESTIONS.filter((question) => question.lessonId.startsWith("EL-L13"));
    for (const question of questions) {
      expect(question.stem.trim().length).toBeGreaterThan(8);
      expect(question.correct).toEqual(["a"]);
      expect(new Set(question.choices.map((choice) => choice.text)).size).toBe(question.choices.length);
    }
  });
});
