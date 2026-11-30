import { buildLesson, elQuestion, type ElLesson, type ElQuestion } from "./model";

type W = { text: string; why: string };
const w = (text: string, why: string): W => ({ text, why });

export type Authored = {
  id: string;
  slug: string;
  title: string;
  moduleTitle: string;
  prerequisites: string[];
  minutes: number;
  labId?: string;
  bodies: string[];
  concepts: [{ stem: string; correct: string; wrong: [string, string, string] }, { stem: string; correct: string; wrong: [string, string, string] }, { stem: string; correct: string; wrong: [string, string, string] }];
  calc: { stem: string; correct: string; wrong: [string, string, string]; why: string }[];
  recall: { stem: string; correct: string };
};

export function authorLesson(spec: Authored): { lesson: ElLesson; questions: ElQuestion[] } {
  if (spec.bodies.length !== 18) throw new Error(`${spec.id} prose ${spec.bodies.length}`);
  if (spec.calc.length !== 6) throw new Error(`${spec.id} calc`);
  const conceptId = `${spec.id}-C`;
  const conceptual = spec.concepts.map((row, index) =>
    elQuestion({
      lessonId: spec.id, part: "p13", n: index + 1, conceptId, stem: row.stem,
      correct: { text: row.correct, why: "This matches the lesson." },
      wrong: row.wrong.map((text) => w(text, "That does not follow the lesson.")),
      explanation: row.correct,
    }),
  );
  const graded = spec.calc.map((row, index) =>
    elQuestion({
      lessonId: spec.id, part: "p17", n: index + 1, conceptId, stem: row.stem,
      correct: { text: row.correct, why: row.why },
      wrong: row.wrong.map((text) => w(text, "That does not follow the equation.")),
      explanation: `${row.why} Answer: ${row.correct}`,
    }),
  );
  const retrieval = elQuestion({
    lessonId: spec.id, part: "p20", n: 1, conceptId, stem: spec.recall.stem,
    correct: { text: spec.recall.correct, why: "This is the retrieval sentence." },
    wrong: [
      w("The opposite sentence.", "Check the definition."),
      w("A license to install or to open a pack.", "This lesson does not grant that."),
      w("A voluntary certification such as PVA or ESIP.", "Prep does not gate the academic rank."),
    ],
    explanation: spec.recall.correct,
  });
  const lesson = buildLesson({
    id: spec.id, slug: spec.slug, title: spec.title, moduleTitle: spec.moduleTitle,
    prerequisites: spec.prerequisites, objectiveIds: [`${spec.id.slice(0, 10)}-O01`],
    conceptIds: [conceptId], estimatedMinutes: spec.minutes,
    prose: spec.bodies.map((body) => ({ body })),
    conceptualIds: conceptual.map((q) => q.id), gradedIds: graded.map((q) => q.id),
    labId: spec.labId, retrievalId: retrieval.id,
  });
  return { lesson, questions: [...conceptual, ...graded, retrieval] };
}
