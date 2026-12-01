import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ELECTRICAL_QUESTIONS } from "@/content/electrical";
import { displayedChoices } from "@/lib/choice-order";

const LETTERS = ["a", "b", "c", "d"] as const;

function displayedLetter(question: (typeof ELECTRICAL_QUESTIONS)[number]): string {
  const order = displayedChoices(question.id, question.choices);
  const index = order.findIndex((choice) => choice.id === question.correct[0]);
  return LETTERS[index] ?? "?";
}

function shares() {
  const counts: Record<string, number> = { a: 0, b: 0, c: 0, d: 0 };
  for (const question of ELECTRICAL_QUESTIONS) {
    const letter = displayedLetter(question);
    counts[letter] = (counts[letter] ?? 0) + 1;
  }
  return counts;
}

describe("Electrical displayed choice order", () => {
  const counts = shares();
  const total = ELECTRICAL_QUESTIONS.length;

  it("lesson and exam both shuffle with displayedChoices, not the XOR sort", () => {
    const root = process.cwd();
    const lesson = readFileSync(
      path.join(root, "src/components/electrical/lesson-view.tsx"),
      "utf8",
    );
    const exam = readFileSync(path.join(root, "src/app/electrical/exam/page.tsx"), "utf8");
    const prep = readFileSync(path.join(root, "src/app/electrical/prep/page.tsx"), "utf8");
    const helper = readFileSync(path.join(root, "src/lib/choice-order.ts"), "utf8");
    expect(lesson).toContain("displayedChoices(question.id, question.choices)");
    expect(exam).toContain("displayedChoices(question.id, question.choices)");
    expect(prep).toContain("displayedChoices(item.id, tagged)");
    expect(lesson).not.toContain("^ salt(");
    expect(helper).toContain("saltFromId(questionId)");
    expect(helper).toContain("shuffle(");
    expect(helper).not.toContain("function saltFromId");
  });

  it("stored order still puts the key first, which is why display must shuffle", () => {
    for (const question of ELECTRICAL_QUESTIONS) {
      expect(question.choices[0]?.id).toBe(question.correct[0]);
    }
  });

  it.each(["lesson", "exam"] as const)(
    "%s display puts each letter between 20% and 30%",
    (view) => {
      for (const letter of LETTERS) {
        const count = counts[letter] ?? 0;
        const pct = count / total;
        expect(pct, `${view} ${letter} ${count}/${total}`).toBeGreaterThanOrEqual(0.2);
        expect(pct, `${view} ${letter} ${count}/${total}`).toBeLessThanOrEqual(0.3);
      }
    },
  );

  it("the key is the longest choice on about a quarter of questions", () => {
    let longest = 0;
    for (const question of ELECTRICAL_QUESTIONS) {
      const key = question.choices.find((choice) => choice.id === question.correct[0]);
      const others = question.choices.filter((choice) => choice.id !== question.correct[0]);
      const maxOther = Math.max(...others.map((choice) => choice.text.length));
      if ((key?.text.length ?? 0) >= maxOther) longest += 1;
    }
    const pct = longest / total;
    expect(pct, `${longest}/${total}`).toBeGreaterThanOrEqual(0.22);
    expect(pct, `${longest}/${total}`).toBeLessThanOrEqual(0.28);
  });

  it("the first displayed option is not the key on every item", () => {
    let first = 0;
    for (const question of ELECTRICAL_QUESTIONS) {
      const shown = displayedChoices(question.id, question.choices);
      if (shown[0]?.id === question.correct[0]) first += 1;
    }
    expect(first).toBeGreaterThan(0);
    expect(first).toBeLessThan(total);
    expect(first / total).toBeLessThan(0.35);
  });
});
