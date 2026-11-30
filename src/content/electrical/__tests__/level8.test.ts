import { describe, expect, it } from "vitest";
import { ELECTRICAL_LABS, ELECTRICAL_LESSONS, ELECTRICAL_QUESTIONS } from "@/content/electrical";
import { PREP_ITEMS } from "@/content/electrical/prep";
import {
  electricalPowerSystemsSpecialist,
  ELECTRICAL_CONVERTER_CAPSTONE,
  ELECTRICAL_STORAGE_CAPSTONE,
} from "@/lib/electrical-progress";

const FORBIDDEN = ["lorem ipsum", "todo add", "placeholder", "tbd", "coming soon"];

describe("Electrical storage and converters", () => {
  it("publishes Levels 8 and 9, four labs, and no later level", () => {
    const level8 = ELECTRICAL_LESSONS.filter((lesson) => lesson.id.startsWith("EL-L08"));
    const level9 = ELECTRICAL_LESSONS.filter((lesson) => lesson.id.startsWith("EL-L09"));
    expect(level8.map((lesson) => lesson.id)).toHaveLength(15);
    expect(level9.map((lesson) => lesson.id)).toHaveLength(15);
    expect(level8.at(-1)?.id).toBe(ELECTRICAL_STORAGE_CAPSTONE);
    expect(level9.at(-1)?.id).toBe(ELECTRICAL_CONVERTER_CAPSTONE);
    const published = new Set(ELECTRICAL_LESSONS.map((lesson) => lesson.id));
    const slugs = ELECTRICAL_LESSONS.map((lesson) => lesson.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const lesson of [...level8, ...level9]) {
      expect(lesson.parts).toHaveLength(20);
      for (const prerequisite of lesson.prerequisites) expect(published.has(prerequisite)).toBe(true);
      const blob = JSON.stringify(lesson).toLowerCase();
      for (const word of FORBIDDEN) expect(blob.includes(word)).toBe(false);
    }
    expect(JSON.stringify(level8.at(-1))).toContain("Power Systems Engineering Specialist");
    expect(JSON.stringify(level9.at(-1)).toLowerCase()).toContain("storage capstone");
    expect(ELECTRICAL_LESSONS.some((lesson) => lesson.id.startsWith("EL-L10"))).toBe(false);
    expect(ELECTRICAL_LABS.map((lab) => lab.id)).toEqual(
      expect.arrayContaining(["EL-LAB-BATTERY", "EL-LAB-BUCK", "EL-LAB-INVERTER", "EL-LAB-PV"]),
    );
    expect(ELECTRICAL_LABS.some((lab) => lab.id === "EL-LAB-FEEDER")).toBe(false);
  });

  it("records Rank 8 only from both capstones and ignores the prep center", () => {
    expect(electricalPowerSystemsSpecialist([ELECTRICAL_STORAGE_CAPSTONE])).toBe(false);
    expect(electricalPowerSystemsSpecialist([ELECTRICAL_CONVERTER_CAPSTONE])).toBe(false);
    expect(
      electricalPowerSystemsSpecialist([ELECTRICAL_STORAGE_CAPSTONE, ELECTRICAL_CONVERTER_CAPSTONE]),
    ).toBe(true);
    expect(electricalPowerSystemsSpecialist(["PREP-PVA-01", "PREP-ESIP-01"])).toBe(false);
    const questions = ELECTRICAL_QUESTIONS.filter(
      (question) => question.lessonId.startsWith("EL-L08") || question.lessonId.startsWith("EL-L09"),
    );
    for (const question of questions) {
      expect(question.stem.trim().length).toBeGreaterThan(8);
      expect(question.correct).toEqual(["a"]);
      expect(new Set(question.choices.map((choice) => choice.text)).size).toBe(question.choices.length);
    }
  });

  it("tags original PVA and ESIP items without making them a rank gate", () => {
    expect(PREP_ITEMS.length).toBeGreaterThanOrEqual(4);
    for (const item of PREP_ITEMS) {
      expect(item.relationship).toBe("prep-item");
      expect(item.specificationUrl.startsWith("https://www.nabcep.org/")).toBe(true);
      expect(ELECTRICAL_LESSONS.some((lesson) => lesson.id === item.lessonId)).toBe(true);
      expect(item.stem.trim().length).toBeGreaterThan(8);
      expect(new Set(item.choices).size).toBe(4);
      const blob = JSON.stringify(item).toLowerCase();
      for (const word of FORBIDDEN) expect(blob.includes(word)).toBe(false);
    }
    expect(PREP_ITEMS.some((item) => item.program === "nabcep-pva")).toBe(true);
    expect(PREP_ITEMS.some((item) => item.program === "nabcep-esip")).toBe(true);
    const copy = JSON.stringify(PREP_ITEMS).toLowerCase();
    expect(copy).toContain("not a license to install");
  });
});
