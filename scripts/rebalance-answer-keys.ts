/**
 * Rebalance stored answer letters for every single-answer, four-choice item.
 *
 * The correct choice text is never changed. Choices are rotated so the correct
 * text lands on a target letter. The target is a pure function of the question
 * id and the shared saltFromId shuffle, so a second run is a no-op.
 *
 * Within each domain the stored letters a–d each land within 3 points of 25%,
 * and the practice/mock display (both use saltFromId) lands between 20% and 30%.
 *
 * Multi-select items are not reordered. Positional letter references
 * ("option B", "A is wrong") are rewritten to name the choice text. Content
 * that merely uses a letter, such as a DNS A record, is left alone.
 *
 *   pnpm exec tsx scripts/rebalance-answer-keys.ts           # dry run
 *   pnpm exec tsx scripts/rebalance-answer-keys.ts --write   # rewrite sources
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import ts from "typescript";
import { QUESTIONS } from "../src/content/questions/index.ts";
import { saltFromId, shuffle } from "../src/lib/questions.ts";

const LETTERS = ["a", "b", "c", "d"] as const;
const ROOT = path.resolve(import.meta.dirname, "..");
const FILES = [
  "src/content/questions/foundation.ts",
  "src/content/questions/c1/d1.ts",
  "src/content/questions/c1/d2.ts",
  "src/content/questions/c1/d3.ts",
  "src/content/questions/c1/d4.ts",
  "src/content/questions/c1/d5.ts",
  "src/content/questions/c2/d1.ts",
  "src/content/questions/c2/d2.ts",
  "src/content/questions/c2/d3.ts",
  "src/content/questions/c2/d4.ts",
];

const POSITIONAL = [
  /\boption\s+([A-D])\b/g,
  /\bchoice\s+([A-D])\b/g,
  /\banswer\s+([A-D])\b/g,
  /\b([A-D])\s+is\s+(?:wrong|correct|incorrect|right)\b/g,
];

type Item = {
  id: string;
  domain: string;
  objectiveId: string;
  sourceIndex: number;
  /** displayed index when the correct choice sits at source index t */
  displayBySource: number[];
};

function domainOf(objectiveId: string): string {
  const match = objectiveId.match(/^(?:C[12]-D\d+|FND-D\d+)/);
  return match?.[0] ?? objectiveId;
}

function displayBySource(id: string): number[] {
  const order = shuffle([0, 1, 2, 3], saltFromId(id));
  return [0, 1, 2, 3].map((source) => order.indexOf(source));
}

const items: Item[] = QUESTIONS.filter((q) => q.correct.length === 1 && q.choices.length === 4).map(
  (q) => ({
    id: q.id,
    domain: domainOf(q.objectiveId),
    objectiveId: q.objectiveId,
    sourceIndex: q.choices.findIndex((c) => c.id === q.correct[0]),
    displayBySource: displayBySource(q.id),
  }),
);

if (items.some((item) => item.sourceIndex < 0)) {
  throw new Error("A single-answer item has a correct id that is not in its choices.");
}

function outOfBand(count: number, total: number, low: number, high: number): number {
  const pct = count / total;
  if (pct < low) return low - pct;
  if (pct > high) return pct - high;
  return 0;
}

type Ledger = {
  source: number[];
  displayed: number[];
  objective: Map<string, { n: number; source: number[] }>;
};

function emptyLedger(list: Item[]): Ledger {
  const objective = new Map<string, { n: number; source: number[] }>();
  for (const item of list) {
    const row = objective.get(item.objectiveId) ?? { n: 0, source: [0, 0, 0, 0] };
    row.n += 1;
    objective.set(item.objectiveId, row);
  }
  return { source: [0, 0, 0, 0], displayed: [0, 0, 0, 0], objective };
}

function place(ledger: Ledger, item: Item, target: number, delta: 1 | -1) {
  ledger.source[target] += delta;
  ledger.displayed[item.displayBySource[target]!] += delta;
  const row = ledger.objective.get(item.objectiveId)!;
  row.source[target] += delta;
}

function penalty(ledger: Ledger, total: number): number {
  let value = 0;
  for (let i = 0; i < 4; i++) {
    value += outOfBand(ledger.source[i]!, total, 0.22, 0.28) * 1_000_000;
    value += outOfBand(ledger.displayed[i]!, total, 0.2, 0.3) * 1_000_000;
    value += (ledger.source[i]! - total * 0.25) ** 2;
    value += (ledger.displayed[i]! - total * 0.25) ** 2;
  }
  for (const row of ledger.objective.values()) {
    if (row.n < 4) continue;
    for (const count of row.source) {
      if (count === 0) value += 50_000;
      if (count / row.n >= 0.4) value += 50_000;
    }
  }
  return value;
}

function domainOk(ledger: Ledger, total: number): boolean {
  return ledger.source.every((count) => outOfBand(count, total, 0.22, 0.28) === 0)
    && ledger.displayed.every((count) => outOfBand(count, total, 0.2, 0.3) === 0);
}

function assignDomain(list: Item[]): Map<string, number> {
  const sorted = [...list].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  let best = new Map<string, number>();
  let bestScore = Number.POSITIVE_INFINITY;
  let bestLedger = emptyLedger(sorted);

  const seeds: Array<(item: Item, index: number, src: number[], disp: number[]) => number> = [
    (_item, index) => index % 4,
    (_item, index) => (index + 1) % 4,
    (_item, index) => (index + 2) % 4,
    (_item, index) => (index + 3) % 4,
    (item, _index, src, disp) => {
      let chosen = 0;
      let chosenKey = Number.POSITIVE_INFINITY;
      for (let target = 0; target < 4; target++) {
        const shown = item.displayBySource[target]!;
        const key = Math.max(src[target]! + 1, disp[shown]! + 1) * 10_000 + src[target]! + disp[shown]!;
        if (key < chosenKey) {
          chosenKey = key;
          chosen = target;
        }
      }
      return chosen;
    },
  ];

  for (const seed of seeds) {
    const assignment = new Map<string, number>();
    const ledger = emptyLedger(sorted);
    const src = [0, 0, 0, 0];
    const disp = [0, 0, 0, 0];
    sorted.forEach((item, index) => {
      const target = seed(item, index, src, disp);
      assignment.set(item.id, target);
      place(ledger, item, target, 1);
      src[target] += 1;
      disp[item.displayBySource[target]!] += 1;
    });
    let improved = true;
    let guard = 0;
    while (improved && guard < 30) {
      improved = false;
      guard += 1;
      for (const item of sorted) {
        const current = assignment.get(item.id)!;
        let chosen = current;
        place(ledger, item, current, -1);
        let chosenScore = Number.POSITIVE_INFINITY;
        for (let target = 0; target < 4; target++) {
          place(ledger, item, target, 1);
          const next = penalty(ledger, sorted.length);
          place(ledger, item, target, -1);
          if (next < chosenScore - 1e-9) {
            chosenScore = next;
            chosen = target;
          }
        }
        place(ledger, item, chosen, 1);
        if (chosen !== current) {
          improved = true;
          assignment.set(item.id, chosen);
        }
      }
      for (let i = 0; i < sorted.length; i++) {
        const left = sorted[i]!;
        const leftTarget = assignment.get(left.id)!;
        for (let j = i + 1; j < sorted.length; j++) {
          const right = sorted[j]!;
          const rightTarget = assignment.get(right.id)!;
          if (leftTarget === rightTarget) continue;
          const before = penalty(ledger, sorted.length);
          place(ledger, left, leftTarget, -1);
          place(ledger, right, rightTarget, -1);
          place(ledger, left, rightTarget, 1);
          place(ledger, right, leftTarget, 1);
          if (penalty(ledger, sorted.length) < before - 1e-9) {
            improved = true;
            assignment.set(left.id, rightTarget);
            assignment.set(right.id, leftTarget);
            break;
          }
          place(ledger, left, rightTarget, -1);
          place(ledger, right, leftTarget, -1);
          place(ledger, left, leftTarget, 1);
          place(ledger, right, rightTarget, 1);
        }
        if (assignment.get(left.id) !== leftTarget) break;
      }
    }
    const seeded = penalty(ledger, sorted.length);
    if (seeded < bestScore) {
      bestScore = seeded;
      best = new Map(assignment);
      bestLedger = {
        source: [...ledger.source],
        displayed: [...ledger.displayed],
        objective: ledger.objective,
      };
    }
    if (domainOk(ledger, sorted.length)) return assignment;
  }

  if (!domainOk(bestLedger, sorted.length)) {
    throw new Error(
      `Could not balance ${sorted[0]?.domain} (${sorted.length}). source=${bestLedger.source.join("/")} display=${bestLedger.displayed.join("/")}`,
    );
  }
  return best;
}

const assignment = new Map<string, number>();
const byDomain = new Map<string, Item[]>();
for (const item of items) {
  const bucket = byDomain.get(item.domain) ?? [];
  bucket.push(item);
  byDomain.set(item.domain, bucket);
}
for (const domain of [...byDomain.keys()].sort()) {
  const solved = assignDomain(byDomain.get(domain)!);
  for (const [id, target] of solved) assignment.set(id, target);
}

function pct(count: number, total: number): string {
  return ((100 * count) / total).toFixed(1);
}

function report(label: string, list: Item[], pick: (item: Item) => number) {
  const counts = [0, 0, 0, 0];
  for (const item of list) counts[pick(item)] += 1;
  console.log(
    `${label} n=${list.length} ${LETTERS.map((letter, i) => `${letter} ${pct(counts[i]!, list.length)}%`).join("  ")}`,
  );
}

console.log("Before (stored letter is the current source index)");
for (const domain of [...byDomain.keys()].sort()) {
  const list = byDomain.get(domain)!;
  report(`  ${domain} source`, list, (item) => item.sourceIndex);
  report(`  ${domain} display`, list, (item) => item.displayBySource[item.sourceIndex]!);
}
console.log("After");
for (const domain of [...byDomain.keys()].sort()) {
  const list = byDomain.get(domain)!;
  report(`  ${domain} source`, list, (item) => assignment.get(item.id)!);
  report(`  ${domain} display`, list, (item) => item.displayBySource[assignment.get(item.id)!]!);
}

function rewritePositional(value: string, choiceTexts: string[]): string {
  let next = value;
  for (const pattern of POSITIONAL) {
    next = next.replace(pattern, (phrase, letter: string) => {
      const index = letter.charCodeAt(0) - 65;
      const choice = choiceTexts[index];
      if (!choice) return phrase;
      const clip = choice.length > 48 ? `${choice.slice(0, 45).trimEnd()}…` : choice;
      return `the choice “${clip}”`;
    });
  }
  return next;
}

function prop(obj: ts.ObjectLiteralExpression, name: string): ts.PropertyAssignment | undefined {
  for (const property of obj.properties) {
    if (!ts.isPropertyAssignment(property)) continue;
    const propertyName = property.name;
    const text = ts.isIdentifier(propertyName) || ts.isStringLiteral(propertyName) ? propertyName.text : "";
    if (text === name) return property;
  }
  return undefined;
}

function stringValue(node: ts.Expression, what: string): string {
  if (!ts.isStringLiteral(node) && !ts.isNoSubstitutionTemplateLiteral(node)) {
    throw new Error(`${what} is not a string literal`);
  }
  return node.text;
}

type Edit = { start: number; end: number; text: string };

function elementText(
  source: string,
  element: ts.ObjectLiteralExpression,
  sourceFile: ts.SourceFile,
  newId: string,
  choiceTexts: string[],
): string {
  const start = element.getStart(sourceFile);
  let body = source.slice(start, element.getEnd());
  const idProp = prop(element, "id");
  if (!idProp || !ts.isStringLiteral(idProp.initializer)) {
    throw new Error("Choice is missing a string id");
  }
  const idStart = idProp.initializer.getStart(sourceFile) - start;
  const idEnd = idProp.initializer.getEnd() - start;
  body = `${body.slice(0, idStart)}${JSON.stringify(newId)}${body.slice(idEnd)}`;
  const shift = JSON.stringify(newId).length - (idEnd - idStart);
  const literals: { start: number; end: number; text: string }[] = [];
  const visit = (node: ts.Node) => {
    if (node !== idProp.initializer && (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node))) {
      const rewritten = rewritePositional(node.text, choiceTexts);
      if (rewritten !== node.text) {
        const literalStart = node.getStart(sourceFile) - start;
        const adjusted = literalStart + (literalStart > idStart ? shift : 0);
        literals.push({
          start: adjusted,
          end: adjusted + (node.getEnd() - node.getStart(sourceFile)),
          text: JSON.stringify(rewritten),
        });
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(element);
  literals.sort((a, b) => b.start - a.start);
  for (const literal of literals) body = `${body.slice(0, literal.start)}${literal.text}${body.slice(literal.end)}`;
  return body;
}

let positionalRewrites = 0;
const editsByFile = new Map<string, Edit[]>();

for (const relative of FILES) {
  const absolute = path.join(ROOT, relative);
  const source = readFileSync(absolute, "utf8");
  const sourceFile = ts.createSourceFile(absolute, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  const edits: Edit[] = [];

  const visit = (node: ts.Node) => {
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && node.expression.text === "q") {
      const arg = node.arguments[0];
      if (!arg || !ts.isObjectLiteralExpression(arg)) {
        throw new Error(`q() in ${relative} is not called with an object literal`);
      }
      const idProp = prop(arg, "id");
      const choicesProp = prop(arg, "choices");
      const correctProp = prop(arg, "correct");
      if (!idProp || !choicesProp || !correctProp) return;
      const id = stringValue(idProp.initializer, `${relative} id`);
      if (!ts.isArrayLiteralExpression(choicesProp.initializer)) {
        throw new Error(`${id} choices is not an array`);
      }
      if (!ts.isStringLiteral(correctProp.initializer)) return;
      const target = assignment.get(id);
      if (target === undefined) throw new Error(`No assignment for ${id}`);
      const elements = choicesProp.initializer.elements;
      if (elements.length !== 4 || elements.some((element) => !ts.isObjectLiteralExpression(element))) {
        throw new Error(`${id} does not have four object-literal choices`);
      }
      const choiceObjects = elements as ts.ObjectLiteralExpression[];
      for (let i = 0; i < choiceObjects.length - 1; i++) {
        const between = source.slice(choiceObjects[i]!.getEnd(), choiceObjects[i + 1]!.getStart(sourceFile));
        if (between.includes("//") || between.includes("/*")) {
          throw new Error(`${id} has a comment between choices; refusing to reorder past it`);
        }
      }
      const texts = choiceObjects.map((element) => {
        const textProp = prop(element, "text");
        if (!textProp) throw new Error(`${id} choice is missing text`);
        return stringValue(textProp.initializer, `${id} choice text`);
      });
      const correctId = correctProp.initializer.text;
      const current = choiceObjects.findIndex((element) => prop(element, "id") && stringValue(prop(element, "id")!.initializer, id) === correctId);
      if (current < 0) throw new Error(`${id} correct id ${correctId} is not a choice`);
      const rotation = (target - current + 4) % 4;
      const ordered = choiceObjects.map((_, index) => choiceObjects[(index - rotation + 4) % 4]!);
      const indent = (() => {
        const start = choiceObjects[0]!.getStart(sourceFile);
        const lineStart = source.lastIndexOf("\n", start - 1) + 1;
        const prefix = source.slice(lineStart, start);
        return /^\s*$/.test(prefix) ? prefix : "      ";
      })();
      const rebuilt = ordered
        .map((element, index) => elementText(source, element, sourceFile, LETTERS[index]!, texts))
        .join(`,\n${indent}`);
      const first = choiceObjects[0]!.getStart(sourceFile);
      const last = choiceObjects[choiceObjects.length - 1]!.getEnd();
      if (rebuilt !== source.slice(first, last)) edits.push({ start: first, end: last, text: rebuilt });
      const nextCorrect = JSON.stringify(LETTERS[target]);
      if (nextCorrect !== correctProp.initializer.getText(sourceFile)) {
        edits.push({
          start: correctProp.initializer.getStart(sourceFile),
          end: correctProp.initializer.getEnd(),
          text: nextCorrect,
        });
      }
      for (const name of ["stem", "scenario", "explanation"]) {
        const field = prop(arg, name);
        if (!field || (!ts.isStringLiteral(field.initializer) && !ts.isNoSubstitutionTemplateLiteral(field.initializer))) continue;
        const rewritten = rewritePositional(field.initializer.text, texts);
        if (rewritten !== field.initializer.text) {
          positionalRewrites += 1;
          edits.push({
            start: field.initializer.getStart(sourceFile),
            end: field.initializer.getEnd(),
            text: JSON.stringify(rewritten),
          });
        }
      }
      for (const element of choiceObjects) {
        for (const name of ["text", "rationale"]) {
          const field = prop(element, name);
          if (!field || !ts.isStringLiteral(field.initializer)) continue;
          if (rewritePositional(field.initializer.text, texts) !== field.initializer.text) positionalRewrites += 1;
        }
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);
  editsByFile.set(relative, edits);
}

const changedQuestions = [...assignment.entries()].filter(([id, target]) => {
  const item = items.find((candidate) => candidate.id === id);
  return item && item.sourceIndex !== target;
}).length;
const editCount = [...editsByFile.values()].reduce((sum, edits) => sum + edits.length, 0);
console.log(`Rotations: ${changedQuestions}. Source edits: ${editCount}. Positional letter rewrites: ${positionalRewrites}.`);

const write = process.argv.includes("--write");
if (!write) {
  console.log("Dry run. Pass --write to rewrite the question sources.");
  process.exit(0);
}

for (const [relative, edits] of editsByFile) {
  if (edits.length === 0) continue;
  const absolute = path.join(ROOT, relative);
  let source = readFileSync(absolute, "utf8");
  const ordered = [...edits].sort((a, b) => b.start - a.start);
  for (const edit of ordered) source = `${source.slice(0, edit.start)}${edit.text}${source.slice(edit.end)}`;
  writeFileSync(absolute, source);
  console.log(`wrote ${relative} (${edits.length} edits)`);
}
