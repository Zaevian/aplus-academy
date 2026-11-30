import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { QUESTIONS } from "@/content/questions";
import { saltFromId, shuffle } from "@/lib/questions";
import type { Question } from "@/content/schema";

const LETTERS = ["a", "b", "c", "d"] as const;

function domainOf(objectiveId: string): string {
  const match = objectiveId.match(/^(?:C[12]-D\d+|FND-D\d+)/);
  return match?.[0] ?? objectiveId;
}

function singleFour(questions: Question[]): Question[] {
  return questions.filter((q) => q.correct.length === 1 && q.choices.length === 4);
}

function sourceLetter(q: Question): string {
  const index = q.choices.findIndex((c) => c.id === q.correct[0]);
  return LETTERS[index] ?? "?";
}

function displayedLetter(q: Question): string {
  const order = shuffle(q.choices, saltFromId(q.id));
  const index = order.findIndex((c) => c.id === q.correct[0]);
  return LETTERS[index] ?? "?";
}

function shares(questions: Question[], letterOf: (q: Question) => string) {
  const counts: Record<string, number> = { a: 0, b: 0, c: 0, d: 0 };
  for (const q of questions) {
    const letter = letterOf(q);
    counts[letter] = (counts[letter] ?? 0) + 1;
  }
  return counts;
}

describe("answer letter balance", () => {
  const bank = singleFour(QUESTIONS);
  const domains = [...new Set(bank.map((q) => domainOf(q.objectiveId)))].sort();

  it("saltFromId uses the whole id, so equal-length ids do not share a shuffle", () => {
    const a = "C2-D2-O1-AAAA-Q001";
    const b = "C2-D2-O1-BBBB-Q001";
    expect(a.length).toBe(b.length);
    expect(saltFromId(a)).not.toBe(saltFromId(b));
    const orderA = shuffle(["a", "b", "c", "d"], saltFromId(a)).join("");
    const orderB = shuffle(["a", "b", "c", "d"], saltFromId(b)).join("");
    expect(orderA).not.toBe(orderB);
  });

  it("practice and the mock exam both salt with saltFromId", () => {
    const root = process.cwd();
    const practice = readFileSync(
      path.join(root, "src/components/lesson/knowledge-check.tsx"),
      "utf8",
    );
    const mock = readFileSync(path.join(root, "src/app/a-plus/exam/[core]/page.tsx"), "utf8");
    const lab = readFileSync(
      path.join(root, "src/components/labs/ticket-shift-lab.tsx"),
      "utf8",
    );
    expect(practice).toContain("saltFromId(question.id)");
    expect(practice).not.toContain("function saltFromId");
    expect(mock).toContain("saltFromId(q.id)");
    expect(mock).not.toMatch(/\.length\s*\/\s*100/);
    expect(lab).toContain("saltFromId(lab.id)");
    expect(lab).not.toMatch(/\.length\s*\/\s*50/);
  });

  it("stored single-answer keys sit within 3 points of 25% in every domain", () => {
    for (const domain of domains) {
      const items = bank.filter((q) => domainOf(q.objectiveId) === domain);
      const counts = shares(items, sourceLetter);
      for (const letter of LETTERS) {
        const pct = (counts[letter] ?? 0) / items.length;
        expect(Math.abs(pct - 0.25), `${domain} source ${letter}`).toBeLessThanOrEqual(0.03);
      }
    }
  });

  it.each(["practice", "mock"] as const)(
    "%s display puts each letter between 20% and 30% in every domain",
    (mode) => {
      for (const domain of domains) {
        const items = bank.filter((q) => domainOf(q.objectiveId) === domain);
        const counts = shares(items, displayedLetter);
        for (const letter of LETTERS) {
          const pct = (counts[letter] ?? 0) / items.length;
          expect(pct, `${mode} ${domain} ${letter}`).toBeGreaterThanOrEqual(0.2);
          expect(pct, `${mode} ${domain} ${letter}`).toBeLessThanOrEqual(0.3);
        }
      }
    },
  );
});
