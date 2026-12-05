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
});
