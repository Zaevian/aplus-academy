export type ElChoice = { id: string; text: string; rationale: string };

export type ElQuestion = {
  id: string;
  lessonId: string;
  conceptIds: string[];
  stem: string;
  choices: ElChoice[];
  correct: string[];
  explanation: string;
};

export type ElFigure =
  | "charge"
  | "current"
  | "voltage"
  | "ohm"
  | "series"
  | "parallel"
  | "divider"
  | "mesh";

export type ElPart =
  | { id: string; kind: "prose"; title: string; body: string; figure?: ElFigure }
  | { id: string; kind: "check"; role: "conceptual" | "graded"; title: string; questionIds: string[] }
  | { id: string; kind: "lab"; title: string; body: string; labId?: string }
  | { id: string; kind: "retrieval"; title: string; body: string; questionId: string };

export type ElLesson = {
  id: string;
  slug: string;
  title: string;
  moduleId: string;
  moduleTitle: string;
  prerequisites: string[];
  objectiveIds: string[];
  conceptIds: string[];
  estimatedMinutes: number;
  parts: ElPart[];
};

export type ElLab = {
  id: string;
  slug: string;
  title: string;
  component:
  | "OhmLab"
  | "SeriesParallelLab"
  | "KclLab"
  | "TheveninLab"
  | "TransientLab"
  | "CoulombLab"
  | "PhasorLab"
  | "RlcLab"
  | "MeterLab"
  | "ScopeLab"
  | "GeneratorLab"
  | "TransformerLab"
  | "MotorLab"
  | "LineLab"
  | "BatteryLab"
  | "BuckLab"
  | "InverterLab"
  | "PvLab"
  | "FeederLab"
  | "EvLab"
  | "FaultLab"
  | "CityLab";
  description: string;
  solution: string;
  estimatedMinutes: number;
};

const PART_TITLES = [
  "Why this exists",
  "What you already need",
  "What mastery looks like",
  "A plain model",
  "Definitions",
  "The core idea",
  "The picture",
  "A worked example",
  "Where the relation comes from",
  "Where the model stops",
  "Safety boundary",
  "Named mistakes",
  "Conceptual check",
  "Calculation set",
  "Lab connection",
  "Where you meet this",
  "Graded check",
  "Summary",
  "What this unlocks",
  "Retrieval",
] as const;

export function elQuestion(input: {
  lessonId: string;
  part: "p13" | "p17" | "p20";
  n: number;
  conceptId: string;
  stem: string;
  correct: { text: string; why: string };
  wrong: { text: string; why: string }[];
  explanation: string;
}): ElQuestion {
  const choices = [
    { id: "a", text: input.correct.text, rationale: input.correct.why },
    ...input.wrong.map((choice, index) => ({
      id: String.fromCharCode(98 + index),
      text: choice.text,
      rationale: choice.why,
    })),
  ];
  return {
    id: `${input.lessonId}-${input.part}-Q${String(input.n).padStart(3, "0")}`,
    lessonId: input.lessonId,
    conceptIds: [input.conceptId],
    stem: input.stem,
    choices,
    correct: ["a"],
    explanation: input.explanation,
  };
}

export type Prose = { title?: string; body: string; figure?: ElFigure };

export function buildLesson(input: {
  id: string;
  slug: string;
  title: string;
  moduleTitle: string;
  prerequisites: string[];
  objectiveIds: string[];
  conceptIds: string[];
  estimatedMinutes: number;
  /** Eighteen prose slots: p01–p12, p14, p15, p16, p18, p19, p20. */
  prose: Prose[];
  conceptualIds: string[];
  gradedIds: string[];
  labId?: string;
  retrievalId: string;
}): ElLesson {
  if (input.prose.length !== 18) {
    throw new Error(`${input.id} expected 18 prose slots, got ${input.prose.length}`);
  }
  const id = (suffix: string) => `${input.id}-${suffix}`;
  const prosePart = (index: number, suffix: string): ElPart => ({
    id: id(suffix),
    kind: "prose",
    title: input.prose[index]?.title ?? PART_TITLES[Number(suffix.slice(1)) - 1] ?? suffix,
    body: input.prose[index]!.body,
    figure: input.prose[index]?.figure,
  });
  const parts: ElPart[] = [];
  for (let n = 1; n <= 12; n++) {
    parts.push(prosePart(n - 1, `p${String(n).padStart(2, "0")}`));
  }
  parts.push({
    id: id("p13"),
    kind: "check",
    role: "conceptual",
    title: "Conceptual check",
    questionIds: input.conceptualIds,
  });
  parts.push(prosePart(12, "p14"));
  parts.push({
    id: id("p15"),
    kind: "lab",
    title: input.prose[13]?.title ?? "Lab connection",
    body: input.prose[13]!.body,
    labId: input.labId,
  });
  parts.push(prosePart(14, "p16"));
  parts.push({
    id: id("p17"),
    kind: "check",
    role: "graded",
    title: "Graded check",
    questionIds: input.gradedIds,
  });
  parts.push(prosePart(15, "p18"));
  parts.push(prosePart(16, "p19"));
  parts.push({
    id: id("p20"),
    kind: "retrieval",
    title: input.prose[17]?.title ?? "Retrieval",
    body: input.prose[17]!.body,
    questionId: input.retrievalId,
  });
  return {
    id: input.id,
    slug: input.slug,
    title: input.title,
    moduleId: input.id.slice(0, 10),
    moduleTitle: input.moduleTitle,
    prerequisites: input.prerequisites,
    objectiveIds: input.objectiveIds,
    conceptIds: input.conceptIds,
    estimatedMinutes: input.estimatedMinutes,
    parts,
  };
}
