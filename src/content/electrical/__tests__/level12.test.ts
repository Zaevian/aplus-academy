import { describe, expect, it } from "vitest";
import { ELECTRICAL_LABS, ELECTRICAL_LESSONS, ELECTRICAL_QUESTIONS } from "@/content/electrical";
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

describe("Advanced power", () => {
  it("publishes 16 Level 12 lessons and the fault lab without Rank 9", () => {
    const level12 = ELECTRICAL_LESSONS.filter((lesson) => lesson.id.startsWith("EL-L12"));
    expect(level12).toHaveLength(16);
    expect(level12.at(-1)?.id).toBe(ELECTRICAL_ADVANCED_POWER_CAPSTONE);
    const published = new Set(ELECTRICAL_LESSONS.map((lesson) => lesson.id));
    for (const lesson of level12) {
      expect(lesson.parts).toHaveLength(20);
      for (const prerequisite of lesson.prerequisites) expect(published.has(prerequisite)).toBe(true);
      const blob = JSON.stringify(lesson).toLowerCase();
      for (const word of FORBIDDEN) expect(blob.includes(word)).toBe(false);
    }
    const capstone = JSON.stringify(level12.at(-1));
    expect(capstone).toContain("does not award Rank 9");
    expect(capstone.toLowerCase()).toContain("relay");
    expect(ELECTRICAL_LABS.map((lab) => lab.id)).toContain("EL-LAB-FAULT");
    expect(
      electricalSeniorEngineering(
        [
          ELECTRICAL_BUILDING_CAPSTONE,
          ELECTRICAL_VEHICLE_CAPSTONE,
          ELECTRICAL_ADVANCED_POWER_CAPSTONE,
        ],
        [ELECTRICAL_FEEDER_LAB, ELECTRICAL_VEHICLE_LAB, ELECTRICAL_FAULT_LAB],
      ),
    ).toBe(false);
    const protection = ELECTRICAL_QUESTIONS.filter((question) => question.lessonId.startsWith("EL-L12-M04"));
    const filler = ["is the lab.", "set Rank 9.", "is 10 Ω.", "awards Rank 9."];
    for (const question of protection) {
      for (const choice of question.choices) {
        expect(filler.includes(choice.text), `${question.id} ${choice.text}`).toBe(false);
      }
    }
    const fuse = protection.filter((question) => question.lessonId === "EL-L12-M04-L04");
    const stems = fuse.map((question) => question.stem);
    expect(new Set(stems).size).toBe(stems.length);
    expect(stems.some((stem) => /how many times/i.test(stem))).toBe(true);
    expect(stems.some((stem) => /before the recloser's last shot/i.test(stem))).toBe(true);
    const questions = ELECTRICAL_QUESTIONS.filter((question) => question.lessonId.startsWith("EL-L12"));
    for (const question of questions) {
      expect(question.stem.trim().length).toBeGreaterThan(8);
      expect(question.correct).toEqual(["a"]);
      expect(new Set(question.choices.map((choice) => choice.text)).size).toBe(question.choices.length);
    }
  });
});
