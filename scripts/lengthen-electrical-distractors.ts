/**
 * Lengthen one distractor on the electrical items where the keyed text is
 * the longest or tied for longest, until that share is about 25%.
 *
 * The keyed string is never edited. A second run is a no-op.
 *
 *   pnpm exec tsx scripts/lengthen-electrical-distractors.ts
 *   pnpm exec tsx scripts/lengthen-electrical-distractors.ts --write
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import ts from "typescript";
import { ELECTRICAL_QUESTIONS } from "../src/content/electrical/index.ts";

const WRITE = process.argv.includes("--write");
const ROOT = path.resolve(import.meta.dirname, "..");
const FILES = [
  "src/content/electrical/level1.ts",
  "src/content/electrical/level1-rest.ts",
  "src/content/electrical/level1-tail.ts",
  "src/content/electrical/level2.ts",
  "src/content/electrical/level2-ac.ts",
  "src/content/electrical/level3.ts",
  "src/content/electrical/level4.ts",
  "src/content/electrical/level5.ts",
  "src/content/electrical/level6.ts",
  "src/content/electrical/level7.ts",
  "src/content/electrical/level8.ts",
  "src/content/electrical/level9.ts",
  "src/content/electrical/level10.ts",
  "src/content/electrical/level11.ts",
  "src/content/electrical/level12.ts",
  "src/content/electrical/level13.ts",
  "src/content/electrical/level14.ts",
  "src/content/electrical/depth.ts",
];

type Row = {
  id: string;
  stem: string;
  key: string;
  wrongs: string[];
  target: string;
  rationale: string;
  gap: number;
};

function rows(): Row[] {
  const all: Row[] = [];
  for (const question of ELECTRICAL_QUESTIONS) {
    if (question.id.includes("-p20-")) continue;
    const key = question.choices.find((choice) => choice.id === question.correct[0]);
    if (!key) continue;
    const others = question.choices.filter((choice) => choice.id !== question.correct[0]);
    const maxOther = Math.max(...others.map((choice) => choice.text.length));
    const gap = key.text.length - maxOther;
    if (gap < 0) continue;
    const target = [...others].sort((a, b) => b.text.length - a.text.length || a.text.localeCompare(b.text))[0];
    if (!target) continue;
    all.push({
      id: question.id,
      stem: question.stem,
      key: key.text,
      wrongs: others.map((choice) => choice.text).sort(),
      target: target.text,
      rationale: target.rationale,
      gap,
    });
  }
  all.sort((a, b) => a.gap - b.gap || a.id.localeCompare(b.id));
  return all;
}

function unseatCount(): number {
  let longestOrTied = 0;
  for (const question of ELECTRICAL_QUESTIONS) {
    const key = question.choices.find((choice) => choice.id === question.correct[0]);
    const others = question.choices.filter((choice) => choice.id !== question.correct[0]);
    if (!key || others.length === 0) continue;
    if (key.text.length >= Math.max(...others.map((choice) => choice.text.length))) longestOrTied += 1;
  }
  return longestOrTied - Math.round(ELECTRICAL_QUESTIONS.length * 0.25);
}

function extension(rationale: string, keyLength: number, distractorLength: number): string {
  const generic = /does not follow|check the definition|check which/i.test(rationale);
  let clause = generic
    ? "That is not the quantity this stem asks for."
    : rationale.trim().replace(/\s+/g, " ");
  if (!clause.endsWith(".")) clause += ".";
  let suffix = ` ${clause}`;
  while (distractorLength + suffix.length <= keyLength) {
    suffix += " It is not the keyed relation.";
  }
  return suffix;
}

function literalText(node: ts.Node | undefined): string | null {
  if (!node) return null;
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  return null;
}

function wrongLiterals(node: ts.Node | undefined): ts.StringLiteralLike[] | null {
  if (!node || !ts.isArrayLiteralExpression(node)) return null;
  const found: ts.StringLiteralLike[] = [];
  for (const element of node.elements) {
    if (ts.isStringLiteral(element) || ts.isNoSubstitutionTemplateLiteral(element)) {
      found.push(element);
      continue;
    }
    if (ts.isCallExpression(element)) {
      const text = literalText(element.arguments[0]);
      const arg = element.arguments[0];
      if (text !== null && arg && (ts.isStringLiteral(arg) || ts.isNoSubstitutionTemplateLiteral(arg))) {
        found.push(arg);
        continue;
      }
    }
    if (ts.isObjectLiteralExpression(element)) {
      const textProp = element.properties.find(
        (property) =>
          ts.isPropertyAssignment(property) &&
          ((ts.isIdentifier(property.name) && property.name.text === "text") ||
            (ts.isStringLiteral(property.name) && property.name.text === "text")),
      );
      if (textProp && ts.isPropertyAssignment(textProp)) {
        const value = textProp.initializer;
        if (ts.isStringLiteral(value) || ts.isNoSubstitutionTemplateLiteral(value)) {
          found.push(value);
          continue;
        }
      }
    }
    return null;
  }
  return found.length > 0 ? found : null;
}

type Hit = { stem: string; key: string; wrongs: string[]; nodes: ts.StringLiteralLike[] };

function hitsIn(sourceFile: ts.SourceFile): Hit[] {
  const hits: Hit[] = [];
  const visit = (node: ts.Node) => {
    if (ts.isCallExpression(node) && node.arguments.length >= 3) {
      const name = ts.isIdentifier(node.expression) ? node.expression.text : "";
      if (name === "k" || name === "c") {
        const stem = literalText(node.arguments[0]);
        const key = literalText(node.arguments[1]);
        const wrongs = wrongLiterals(node.arguments[2]);
        if (stem && key && wrongs) hits.push({ stem, key, wrongs: wrongs.map((item) => item.text), nodes: wrongs });
      }
    }
    if (ts.isObjectLiteralExpression(node)) {
      const prop = (name: string) =>
        node.properties.find(
          (property): property is ts.PropertyAssignment =>
            ts.isPropertyAssignment(property) &&
            ((ts.isIdentifier(property.name) && property.name.text === name) ||
              (ts.isStringLiteral(property.name) && property.name.text === name)),
        );
      const stemProp = prop("stem");
      const correctProp = prop("correct");
      const wrongProp = prop("wrong");
      const stem = literalText(stemProp?.initializer);
      let key: string | null = null;
      if (correctProp) {
        key = literalText(correctProp.initializer);
        if (!key && ts.isObjectLiteralExpression(correctProp.initializer)) {
          const textProp = correctProp.initializer.properties.find(
            (property): property is ts.PropertyAssignment =>
              ts.isPropertyAssignment(property) &&
              ts.isIdentifier(property.name) &&
              property.name.text === "text",
          );
          key = literalText(textProp?.initializer);
        }
      }
      const wrongs = wrongLiterals(wrongProp?.initializer);
      if (stem && key && wrongs) hits.push({ stem, key, wrongs: wrongs.map((item) => item.text), nodes: wrongs });
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);
  return hits;
}

function signature(stem: string, key: string, wrongs: string[]): string {
  return `${stem}\n${key}\n${[...wrongs].sort().join("|")}`;
}

const budget = unseatCount();
const pool = rows();
const wanted = new Map<string, Row>();
for (const row of pool) wanted.set(signature(row.stem, row.key, row.wrongs), row);

type Planned = { relative: string; start: number; end: number; text: string; id: string; gap: number };
const planned: Planned[] = [];
const seen = new Set<string>();

for (const relative of FILES) {
  const absolute = path.join(ROOT, relative);
  const source = readFileSync(absolute, "utf8");
  const sourceFile = ts.createSourceFile(absolute, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  for (const hit of hitsIn(sourceFile)) {
    const row = wanted.get(signature(hit.stem, hit.key, hit.wrongs));
    if (!row || seen.has(row.id)) continue;
    const node = hit.nodes.find((item) => item.text === row.target);
    if (!node) continue;
    const others = new Set(hit.wrongs.filter((text) => text !== row.target));
    let next = node.text + extension(row.rationale, row.key.length, node.text.length);
    if (others.has(next) || next === row.key) next += " Not this choice.";
    if (next === node.text) continue;
    planned.push({
      relative,
      start: node.getStart(sourceFile),
      end: node.end,
      text: JSON.stringify(next),
      id: row.id,
      gap: row.gap,
    });
    seen.add(row.id);
  }
}

planned.sort((a, b) => a.gap - b.gap || a.id.localeCompare(b.id));
const chosen = planned.slice(0, Math.max(0, budget));
console.log(`Longest-or-tied excess ${budget}. Editable ${planned.length}. Applying ${chosen.length}. Write ${WRITE}.`);

if (WRITE) {
  const byFile = new Map<string, Planned[]>();
  for (const item of chosen) {
    const list = byFile.get(item.relative) ?? [];
    list.push(item);
    byFile.set(item.relative, list);
  }
  for (const [relative, items] of byFile) {
    const absolute = path.join(ROOT, relative);
    let next = readFileSync(absolute, "utf8");
    for (const item of items.sort((a, b) => b.start - a.start)) {
      next = `${next.slice(0, item.start)}${item.text}${next.slice(item.end)}`;
    }
    writeFileSync(absolute, next);
    console.log(`${relative}: ${items.length}`);
  }
}
