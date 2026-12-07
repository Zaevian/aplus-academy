import { describe, expect, it } from "vitest";
import { ELECTRICAL_LESSONS, ELECTRICAL_QUESTIONS } from "@/content/electrical";

// Filler choices removed in the 2026-12-05 audit pass. Written as patterns so
// a plain-text search of the content folder stays clean.
const FILLER = [
  /\bis Rank 9\.$/,
  /\ba license\.$/,
  /\bearns a credential\.$/,
  /\bis the lab\.$/,
  /\bis the trip\.$/,
];
const TELL = /That is not the quantity this stem asks for\./;

describe("Electrical distractor quality", () => {
  it("no choice is a filler phrase or carries the giveaway tail", () => {
    for (const question of ELECTRICAL_QUESTIONS) {
      for (const choice of question.choices) {
        for (const pattern of FILLER) {
          expect(pattern.test(choice.text), `${question.id}: ${choice.text}`).toBe(false);
        }
        expect(TELL.test(choice.text), `${question.id}: ${choice.text}`).toBe(false);
      }
    }
  });

  it("the rewritten thin lessons keep 20 parts and no bare lab line", () => {
    for (const id of ["EL-L09-M03-L01", "EL-L11-M03-L03", "EL-L13-M06-L01"]) {
      const lesson = ELECTRICAL_LESSONS.find((entry) => entry.id === id);
      expect(lesson, id).toBeDefined();
      expect(lesson!.parts).toHaveLength(20);
      for (const part of lesson!.parts) {
        if ("body" in part) {
          expect(part.body.trim(), `${part.id}`).not.toBe("No lab.");
          expect(part.body.length, `${part.id}`).toBeGreaterThan(40);
        }
      }
    }
  });

  it("the 2026-12-07 depth pass keeps worked parts and no bare lab line", () => {
    for (const id of [
      "EL-L08-M03-L03",
      "EL-L09-M05-L01",
      "EL-L09-M06-L01",
      "EL-L10-M05-L03",
      "EL-L13-M01-L03",
    ]) {
      const lesson = ELECTRICAL_LESSONS.find((entry) => entry.id === id);
      expect(lesson, id).toBeDefined();
      expect(lesson!.parts).toHaveLength(20);
      for (const part of lesson!.parts) {
        if ("body" in part) {
          expect(part.body.trim(), `${part.id}`).not.toBe("No lab.");
          expect(part.body.length, `${part.id}`).toBeGreaterThan(40);
        }
      }
    }
  });

  it("Level 8 to 13 graded keys are not bare negations", () => {
    const negation = /^(is|are|was|were|does|do|has|stays|remains|would)\s+(not|no)\b|^(is|are) (absent|omitted|refused)|^there is none/i;
    const scoped = ELECTRICAL_QUESTIONS.filter((question) => /^EL-L(0[89]|1[0-3])-/.test(question.lessonId));
    expect(scoped.length).toBeGreaterThan(0);
    for (const question of scoped) {
      const key = question.choices.find((choice) => choice.id === question.correct[0]);
      expect(key, question.id).toBeDefined();
      expect(negation.test(key!.text), `${question.id}: ${key!.text}`).toBe(false);
    }
  });
});
