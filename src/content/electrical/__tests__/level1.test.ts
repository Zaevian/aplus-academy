import { describe, expect, it } from "vitest";
import { ELECTRICAL_LABS, ELECTRICAL_LESSONS, ELECTRICAL_QUESTIONS } from "@/content/electrical";

const FORBIDDEN = ["lorem ipsum", "todo add", "placeholder", "tbd", "coming soon"];

describe("Electrical Level 1 authoring", () => {
  it("publishes 15 lessons, each with 20 parts and a real prerequisite graph", () => {
    const level1 = ELECTRICAL_LESSONS.filter((lesson) => lesson.id.startsWith("EL-L01"));
    expect(level1).toHaveLength(15);
    const ids = new Set(level1.map((lesson) => lesson.id));
    expect(ids.size).toBe(15);
    for (const lesson of level1) {
      expect(lesson.parts).toHaveLength(20);
      lesson.parts.forEach((part, index) => {
        expect(part.id.endsWith(`-p${String(index + 1).padStart(2, "0")}`)).toBe(true);
      });
      const conceptual = lesson.parts[12];
      const graded = lesson.parts[16];
      expect(conceptual?.kind).toBe("check");
      expect(graded?.kind).toBe("check");
      if (conceptual?.kind === "check") expect(conceptual.questionIds.length).toBeGreaterThanOrEqual(3);
      if (graded?.kind === "check") expect(graded.questionIds.length).toBeGreaterThanOrEqual(6);
      for (const prerequisite of lesson.prerequisites) expect(ids.has(prerequisite)).toBe(true);
      const blob = JSON.stringify(lesson).toLowerCase();
      for (const word of FORBIDDEN) expect(blob.includes(word)).toBe(false);
    }
    const capstone = level1.find((lesson) => lesson.id === "EL-L01-M05-L01");
    expect(capstone?.prerequisites).toEqual([
      "EL-L01-M01-L04",
      "EL-L01-M02-L03",
      "EL-L01-M03-L04",
      "EL-L01-M04-L03",
    ]);
  });

  it("points every check at a unique question with one keyed answer", () => {
    const ids = ELECTRICAL_QUESTIONS.map((question) => question.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const question of ELECTRICAL_QUESTIONS) {
      expect(question.choices.length).toBeGreaterThanOrEqual(4);
      expect(question.correct).toEqual(["a"]);
      expect(question.stem.trim().length).toBeGreaterThan(8);
      const texts = question.choices.map((choice) => choice.text);
      expect(new Set(texts).size).toBe(texts.length);
    }
    const referenced = ELECTRICAL_LESSONS.flatMap((lesson) =>
      lesson.parts.flatMap((part) => {
        if (part.kind === "check") return part.questionIds;
        if (part.kind === "retrieval") return [part.questionId];
        return [];
      }),
    );
    for (const id of referenced) {
      expect(ELECTRICAL_QUESTIONS.some((question) => question.id === id)).toBe(true);
    }
  });

  it("publishes the three Level 1 labs and no placeholder component", () => {
    expect(ELECTRICAL_LABS.map((lab) => lab.id)).toEqual(
      expect.arrayContaining(["EL-LAB-OHM", "EL-LAB-SERIES-PARALLEL", "EL-LAB-KCL"]),
    );
    for (const lab of ELECTRICAL_LABS) {
      expect(lab.component).not.toBe("InteractiveSimLab");
    }
  });
});
