/**
 * Lengthen one distractor on items where the correct choice was strictly the
 * longest, using the reviewed clauses in longest-choice-edits.json.
 *
 * The correct choice text is never edited. Holdout and practice keys stay
 * the same strings. A second run is a no-op.
 *
 *   pnpm exec tsx scripts/reduce-longest-choice-tell.ts
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import ts from "typescript";

type Edit = { id: string; choiceText: string; append: string };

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

const edits = JSON.parse(
  readFileSync(path.join(ROOT, "scripts/longest-choice-edits.json"), "utf8"),
) as Edit[];
const pending = new Map(edits.map((edit) => [edit.id, edit]));

function prop(obj: ts.ObjectLiteralExpression, name: string): ts.PropertyAssignment | undefined {
  for (const property of obj.properties) {
    if (!ts.isPropertyAssignment(property)) continue;
    const propertyName = property.name;
    const text = ts.isIdentifier(propertyName) || ts.isStringLiteral(propertyName) ? propertyName.text : "";
    if (text === name) return property;
  }
  return undefined;
}

let applied = 0;
let already = 0;

for (const relative of FILES) {
  const absolute = path.join(ROOT, relative);
  const source = readFileSync(absolute, "utf8");
  const sourceFile = ts.createSourceFile(absolute, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  const replacements: { start: number; end: number; text: string }[] = [];

  const visit = (node: ts.Node) => {
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && node.expression.text === "q") {
      const arg = node.arguments[0];
      if (!arg || !ts.isObjectLiteralExpression(arg)) return;
      const idProp = prop(arg, "id");
      const choicesProp = prop(arg, "choices");
      const correctProp = prop(arg, "correct");
      if (!idProp || !choicesProp || !correctProp) return;
      if (!ts.isStringLiteral(idProp.initializer) || !ts.isArrayLiteralExpression(choicesProp.initializer)) return;
      const edit = pending.get(idProp.initializer.text);
      if (!edit) return;
      if (!ts.isStringLiteral(correctProp.initializer)) {
        throw new Error(`${edit.id} is not a single-answer item`);
      }
      const correctId = correctProp.initializer.text;
      let matched = false;
      for (const element of choicesProp.initializer.elements) {
        if (!ts.isObjectLiteralExpression(element)) continue;
        const id = prop(element, "id");
        const text = prop(element, "text");
        if (!id || !text || !ts.isStringLiteral(id.initializer) || !ts.isStringLiteral(text.initializer)) continue;
        const value = text.initializer.text;
        if (value !== edit.choiceText && value !== edit.choiceText + edit.append) continue;
        if (id.initializer.text === correctId) throw new Error(`${edit.id} edit targets the correct choice`);
        matched = true;
        if (value === edit.choiceText + edit.append) {
          already += 1;
          pending.delete(edit.id);
          continue;
        }
        const others = choicesProp.initializer.elements
          .filter((candidate): candidate is ts.ObjectLiteralExpression => ts.isObjectLiteralExpression(candidate))
          .map((candidate) => prop(candidate, "text"))
          .filter((candidate): candidate is ts.PropertyAssignment => !!candidate && ts.isStringLiteral(candidate.initializer))
          .map((candidate) => candidate.initializer.text);
        const next = edit.choiceText + edit.append;
        if (others.includes(next)) throw new Error(`${edit.id} append duplicates another choice`);
        replacements.push({
          start: text.initializer.getStart(sourceFile),
          end: text.initializer.getEnd(),
          text: JSON.stringify(next),
        });
        applied += 1;
        pending.delete(edit.id);
      }
      if (!matched) throw new Error(`${edit.id} distractor text was not found`);
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);

  if (replacements.length === 0) continue;
  let next = source;
  for (const replacement of replacements.sort((a, b) => b.start - a.start)) {
    next = `${next.slice(0, replacement.start)}${replacement.text}${next.slice(replacement.end)}`;
  }
  writeFileSync(absolute, next);
  console.log(`${relative}: ${replacements.length}`);
}

if (pending.size > 0) {
  throw new Error(`Unapplied edits: ${[...pending.keys()].slice(0, 12).join(", ")}`);
}
console.log(`Applied ${applied}. Already present ${already}.`);
