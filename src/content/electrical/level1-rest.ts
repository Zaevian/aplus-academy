import { buildLesson, elQuestion, type ElLesson, type ElQuestion, type Prose } from "./model";

type Item = {
  stem: string;
  correct: string;
  correctWhy: string;
  wrong: { text: string; why: string }[];
  explanation: string;
};
const W = (text: string, why: string) => ({ text, why });

function pack(input: {
  id: string;
  slug: string;
  title: string;
  moduleTitle: string;
  prerequisites: string[];
  objectiveIds: string[];
  conceptId: string;
  minutes: number;
  bodies: string[];
  figures?: (Prose["figure"] | undefined)[];
  labId?: string;
  conceptual: Item[];
  graded: Item[];
  retrieval: [string, string, string, { text: string; why: string }[], string];
}): { lesson: ElLesson; questions: ElQuestion[] } {
  if (input.bodies.length !== 18) throw new Error(input.id);
  const conceptualQs = input.conceptual.map((item, index) =>
    elQuestion({
      lessonId: input.id,
      part: "p13",
      n: index + 1,
      conceptId: input.conceptId,
      stem: item.stem,
      correct: { text: item.correct, why: item.correctWhy },
      wrong: item.wrong,
      explanation: item.explanation,
    }),
  );
  const gradedQs = input.graded.map((item, index) =>
    elQuestion({
      lessonId: input.id,
      part: "p17",
      n: index + 1,
      conceptId: input.conceptId,
      stem: item.stem,
      correct: { text: item.correct, why: item.correctWhy },
      wrong: item.wrong,
      explanation: item.explanation,
    }),
  );
  const retrievalQ = elQuestion({
    lessonId: input.id,
    part: "p20",
    n: 1,
    conceptId: input.conceptId,
    stem: input.retrieval[0],
    correct: { text: input.retrieval[1], why: input.retrieval[2] },
    wrong: input.retrieval[3],
    explanation: input.retrieval[4],
  });
  const lesson = buildLesson({
    id: input.id,
    slug: input.slug,
    title: input.title,
    moduleTitle: input.moduleTitle,
    prerequisites: input.prerequisites,
    objectiveIds: input.objectiveIds,
    conceptIds: [input.conceptId],
    estimatedMinutes: input.minutes,
    prose: input.bodies.map((body, index) => ({ body, figure: input.figures?.[index] })),
    conceptualIds: conceptualQs.map((q) => q.id),
    gradedIds: gradedQs.map((q) => q.id),
    labId: input.labId,
    retrievalId: retrievalQ.id,
  });
  return { lesson, questions: [...conceptualQs, ...gradedQs, retrievalQ] };
}

function three(a: Item, b: Item, c: Item): Item[] {
  return [a, b, c];
}

const specs = [
  pack({
    id: "EL-L01-M02-L01",
    slug: "resistance-and-resistivity",
    title: "Resistance and resistivity",
    moduleTitle: "Resistance, Ohm's law, and power",
    prerequisites: ["EL-L01-M01-L03"],
    objectiveIds: ["EL-L01-M02-O01"],
    conceptId: "EL-L01-M02-O01-RESIST",
    minutes: 25,
    figures: [undefined, undefined, undefined, undefined, undefined, undefined, "ohm"],
    bodies: [
      "A long thin nichrome wire in a toaster gets hot. A short thick copper wire feeding the toaster does not, even though the same current idea applies. The difference is resistance.",
      "You need voltage as energy per charge, EL-L01-M01-L03. Conductors and insulators from the previous lesson tell you which objects even have a path.",
      "You can compute resistance from resistivity, length, and area, and you can say what raising the temperature does to a metal's resistance in the ordinary model.",
      "Resistance says how much voltage you need to push a given current through a piece of material. Resistivity is the material's own contribution, before you choose the shape.",
      "R = ρ L / A. ρ is resistivity in ohm-meters, L is length in meters, A is cross-sectional area in square meters, and R is in ohms (Ω). A longer path resists more. A fatter path resists less.",
      "Copper's resistivity is about 1.7×10⁻⁸ Ω·m. Nichrome is much higher, which is why a short heater element can still have a useful resistance. The shape formula does not care about the name of the appliance.",
      "Draw a cylinder of length L and area A. The charges travel L. They have A worth of parallel paths. Stretching L or shrinking A raises R.",
      "A copper wire 2 m long with area 1×10⁻⁶ m² has R = 1.7×10⁻⁸ × 2 / 10⁻⁶ = 0.034 Ω. The same length of wire with half the area has twice the resistance, 0.068 Ω.",
      "The formula treats the material as uniform and the current as spread evenly over A. Resistivity is measured for that material at a stated temperature. The ohm, later, is also V/I. This lesson is the shape story.",
      "The formula fails at a sharp contact, a cracked strand, or a high frequency where current hugs the surface. It also fails if you mix millimeters and meters in L and A.",
      "A small resistance can still carry a dangerous current if the voltage is large. Heating in a resistive element is a burn hazard. The body-current lesson is EL-L01-M04. This formula does not qualify you to size a building conductor.",
      "Using diameter where the formula wants area. Forgetting that area grows with the square of diameter. Quoting resistivity in ohm-meters and length in millimeters without converting.",
      "Double the length and R doubles. Double the diameter and the area becomes four times larger, so R falls to a quarter if ρ and L stay fixed. A 1 mm diameter compared with a 2 mm diameter is that factor of four.",
      "EL-LAB-OHM uses R as an input. It does not ask you to derive R from ρ. This lesson is where that input comes from when the object is a uniform wire.",
      "You meet this in heater elements, extension-cord thickness, and the reason a long thin cable warms up. The cable's resistance is a shape, not a moral property of copper.",
      "Resistance rises with length and resistivity and falls with area. The ohm is the unit. Shape and material are different knobs.",
      "This unlocks EL-L01-M02-L02, Ohm's law, which connects R to V and I.",
      "Retrieval: if you double a wire's length and change nothing else, what happens to R?",
    ],
    conceptual: three(
      {
        stem: "Which change increases the resistance of a uniform wire?",
        correct: "Making it longer.",
        correctWhy: "R is proportional to L.",
        wrong: [
          W("Making it fatter.", "A larger area lowers R."),
          W("Cutting ρ in half.", "A smaller resistivity lowers R."),
          W("Shortening it.", "Less length, less resistance."),
        ],
        explanation: "Length and resistivity raise R. Area lowers it.",
      },
      {
        stem: "Resistivity and resistance differ because",
        correct: "resistivity belongs to the material, and resistance also depends on shape.",
        correctWhy: "ρ is per material. R = ρL/A adds the geometry.",
        wrong: [
          W("they are two names for the ohm.", "Only R is in ohms. ρ is in ohm-meters."),
          W("resistivity is voltage and resistance is current.", "Neither definition is right."),
          W("resistance ignores length.", "Length is in the formula."),
        ],
        explanation: "Same metal, different shape, different resistance.",
      },
      {
        stem: "A student enters diameter as A. The resistance they compute is",
        correct: "not trustworthy, because A must be an area.",
        correctWhy: "Area depends on diameter squared, times π/4 for a round wire.",
        wrong: [
          W("exact, because diameter and area are the same unit.", "They are not the same unit."),
          W("too small by a fixed 10 percent for every metal.", "The error depends on the number they typed."),
          W("the resistivity.", "Resistivity was not what they mistyped."),
        ],
        explanation: "The formula's A is an area, in square meters.",
      },
    ),
    graded: [
      {
        stem: "ρ = 2×10⁻⁸ Ω·m, L = 5 m, A = 2×10⁻⁶ m². R is",
        correct: "0.05 Ω.",
        correctWhy: "R = 2e-8 × 5 / 2e-6 = 0.05 Ω.",
        wrong: [
          W("0.5 Ω.", "That is ten times the ratio."),
          W("5×10⁻¹⁴ Ω.", "That multiplies by A instead of dividing."),
          W("50 Ω.", "That drops an order of magnitude."),
        ],
        explanation: "Multiply resistivity by length and divide by area.",
      },
      {
        stem: "The wire in the previous item is replaced by one of the same material and length with twice the area. The new R is",
        correct: "0.025 Ω.",
        correctWhy: "Doubling A halves R.",
        wrong: [
          W("0.10 Ω.", "That would be half the area, not twice the area."),
          W("0.05 Ω.", "The area changed, so R changes."),
          W("0.0125 Ω.", "That would be four times the area."),
        ],
        explanation: "R is inversely proportional to area.",
      },
      {
        stem: "A round wire's diameter doubles. Its length and metal stay the same. R becomes",
        correct: "one quarter.",
        correctWhy: "Area scales with diameter squared, so A grows by four and R falls by four.",
        wrong: [
          W("one half.", "That would be true if R depended on diameter, not on area."),
          W("twice.", "A fatter wire is an easier path."),
          W("four times. That inverts the area change.", "That inverts the area change."),
        ],
        explanation: "Double diameter, four times area, quarter resistance.",
      },
      {
        stem: "Which unit matches resistivity in R = ρL/A when R is in ohms and L and A are in meters and square meters?",
        correct: "Ω·m.",
        correctWhy: "ρ = R A / L has units ohm × m² / m = ohm·m.",
        wrong: [
          W("Ω.", "That is resistance."),
          W("Ω/m. That would not cancel to ohms when multiplied by L/A.", "That would not cancel to ohms when multiplied by L/A."),
          W("V.", "Volts are not resistivity."),
        ],
        explanation: "Resistivity in this formula is ohm-meters.",
      },
      {
        stem: "Two copper wires are identical except one is twice as long. The longer wire",
        correct: "has twice the resistance.",
        correctWhy: "R is proportional to L.",
        wrong: [
          W("has half the resistance.", "Length works the other way."),
          W("has the same resistance because both are copper.", "Material matches. Shape does not."),
          W("has four times the resistance.", "That factor belongs to a doubled diameter's area."),
        ],
        explanation: "Same metal, same area, double length, double R.",
      },
      {
        stem: "Why might this formula mislead you about a frayed cable?",
        correct: "A few remaining strands have a smaller area than the printed cable size.",
        correctWhy: "The formula is only as good as the area that is actually carrying current.",
        wrong: [
          W("Copper stops having a resistivity when it is damaged.", "ρ is still there. A changed."),
          W("Fraying increases length to zero.", "Fraying removes strands. It does not set L to zero."),
          W("The formula already includes sparks.", "It does not."),
        ],
        explanation: "Use the area that remains, not the area on the jacket printing.",
      },
    ],
    retrieval: [
      "A uniform wire is stretched to twice its length without a change in area or material. Its resistance",
      "doubles.",
      "R is proportional to length.",
      [W("halves.", "Longer means more resistance."), W("stays the same.", "Length is in the formula."), W("quadruples.", "That would be a squared length, which this formula does not do.")],
      "Double the length, double R, if area and resistivity stay put.",
    ],
  }),
];

export const EL_LEVEL1_REST_LESSONS: ElLesson[] = specs.map((s) => s.lesson);
export const EL_LEVEL1_REST_QUESTIONS: ElQuestion[] = specs.flatMap((s) => s.questions);
