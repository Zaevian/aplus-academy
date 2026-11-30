import { describe, expect, it } from "vitest";
import { ELECTRICAL_LABS, ELECTRICAL_LESSONS, ELECTRICAL_QUESTIONS } from "@/content/electrical";
import { PREP_ITEMS } from "@/content/electrical/prep";
import { cityModel, CITY_DEFAULTS } from "@/lib/electrical/city";
import {
  ELECTRICAL_CITY_DEFENSE,
  ELECTRICAL_CITY_LAB,
  ELECTRICAL_CITY_PLAN,
  electricalSystemsMastery,
} from "@/lib/electrical-progress";

const FORBIDDEN = ["lorem ipsum", "todo add", "placeholder", "tbd", "coming soon"];

describe("Judgment, sandbox, and Rank 10", () => {
  it("publishes Level 14 and awards Rank 10 only with the defense and the lab", () => {
    const level14 = ELECTRICAL_LESSONS.filter((lesson) => lesson.id.startsWith("EL-L14"));
    expect(level14).toHaveLength(10);
    expect(level14.map((lesson) => lesson.id)).toContain(ELECTRICAL_CITY_DEFENSE);
    const published = new Set(ELECTRICAL_LESSONS.map((lesson) => lesson.id));
    const slugs = ELECTRICAL_LESSONS.map((lesson) => lesson.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const lesson of level14) {
      expect(lesson.parts).toHaveLength(20);
      for (const prerequisite of lesson.prerequisites) expect(published.has(prerequisite)).toBe(true);
      const blob = JSON.stringify(lesson).toLowerCase();
      for (const word of FORBIDDEN) expect(blob.includes(word)).toBe(false);
    }
    const plan = JSON.stringify(level14.find((lesson) => lesson.id === ELECTRICAL_CITY_PLAN));
    expect(plan).toContain("does not recommend a substation");
    expect(ELECTRICAL_LABS.map((lab) => lab.id)).toContain("EL-LAB-CITY");
    expect(electricalSystemsMastery([ELECTRICAL_CITY_PLAN], [ELECTRICAL_CITY_LAB])).toBe(false);
    expect(electricalSystemsMastery([ELECTRICAL_CITY_PLAN, ELECTRICAL_CITY_DEFENSE], [])).toBe(false);
    expect(
      electricalSystemsMastery([ELECTRICAL_CITY_PLAN, ELECTRICAL_CITY_DEFENSE], [ELECTRICAL_CITY_LAB]),
    ).toBe(true);
    const questions = ELECTRICAL_QUESTIONS.filter((question) => question.lessonId.startsWith("EL-L14"));
    for (const question of questions) {
      expect(question.stem.trim().length).toBeGreaterThan(8);
      expect(question.correct).toEqual(["a"]);
      expect(new Set(question.choices.map((choice) => choice.text)).size).toBe(question.choices.length);
    }
  });

  it("reaches Rank 10 with the prep center untouched", () => {
    expect(
      electricalSystemsMastery(
        [ELECTRICAL_CITY_PLAN, ELECTRICAL_CITY_DEFENSE],
        [ELECTRICAL_CITY_LAB],
      ),
    ).toBe(true);
    expect(electricalSystemsMastery(PREP_ITEMS.map((item) => item.id), PREP_ITEMS.map((item) => item.id))).toBe(false);
    const programs = new Set(PREP_ITEMS.map((item) => item.program));
    expect(programs).toEqual(
      new Set(["nabcep-pva", "nabcep-esip", "ceta", "ncees-fe-electrical-computer", "ncees-pe-power"]),
    );
    const city = JSON.stringify(cityModel(CITY_DEFAULTS));
    expect(city.toLowerCase()).not.toContain("substation");
    const retrievalIds = ELECTRICAL_LESSONS.flatMap((lesson) =>
      lesson.parts.flatMap((part) => (part.kind === "retrieval" ? [part.questionId] : [])),
    );
    expect(retrievalIds).toHaveLength(ELECTRICAL_LESSONS.length);
    for (const id of retrievalIds) {
      expect(ELECTRICAL_QUESTIONS.some((question) => question.id === id)).toBe(true);
    }
  });
});
