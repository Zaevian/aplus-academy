import { describe, expect, it } from "vitest";
import { ELECTRICAL_LABS, ELECTRICAL_LESSONS, ELECTRICAL_QUESTIONS } from "@/content/electrical";
import { electricalPowerSystemsSpecialist } from "@/lib/electrical-progress";

const FORBIDDEN = ["lorem ipsum", "todo add", "placeholder", "tbd", "coming soon"];

describe("Electrical building", () => {
  it("publishes 16 Level 10 lessons and the feeder lab without Rank 9", () => {
    const level10 = ELECTRICAL_LESSONS.filter((lesson) => lesson.id.startsWith("EL-L10"));
    expect(level10).toHaveLength(16);
    expect(level10.at(-1)?.id).toBe("EL-L10-M06-L01");
    const published = new Set(ELECTRICAL_LESSONS.map((lesson) => lesson.id));
    for (const lesson of level10) {
      expect(lesson.parts).toHaveLength(20);
      for (const prerequisite of lesson.prerequisites) expect(published.has(prerequisite)).toBe(true);
      const blob = JSON.stringify(lesson).toLowerCase();
      for (const word of FORBIDDEN) expect(blob.includes(word)).toBe(false);
    }
    const capstone = JSON.stringify(level10.at(-1));
    expect(capstone).toContain("does not award Rank 9");
    expect(capstone.toLowerCase()).toContain("not qualify the learner to install");
    expect(capstone.toLowerCase()).toContain("classify a hazardous location");
    expect(capstone).toContain("NFPA 70");
    expect(capstone).toContain("NFPA 70E");
    expect(capstone).toContain("NFPA 497");
    expect(capstone).toContain("NFPA 499");
    expect(capstone).toContain("NFPA 70-2020");
    expect(ELECTRICAL_LESSONS.some((lesson) => lesson.id.startsWith("EL-L11"))).toBe(false);
    expect(ELECTRICAL_LABS.map((lab) => lab.id)).toContain("EL-LAB-FEEDER");
    expect(electricalPowerSystemsSpecialist(["EL-L10-M06-L01"])).toBe(false);
    const questions = ELECTRICAL_QUESTIONS.filter((question) => question.lessonId.startsWith("EL-L10"));
    expect(questions.length).toBeGreaterThan(0);
    for (const question of questions) {
      expect(question.stem.trim().length).toBeGreaterThan(8);
      expect(question.correct).toEqual(["a"]);
      expect(new Set(question.choices.map((choice) => choice.text)).size).toBe(question.choices.length);
    }
  });
});
