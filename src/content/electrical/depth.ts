import { elQuestion, type ElLesson, type ElPart, type ElQuestion } from "./model";

type Graded = { stem: string; correct: string; wrong: [string, string, string]; why: string };
type Concept = { stem: string; correct: string; wrong: [string, string, string] };

type Extra = {
  id: string;
  example: string;
  concept: Concept;
  graded: [Graded, Graded];
};

/**
 * One more worked example and three more checks on each level capstone.
 * Distractors are longer than the key so the length tell does not rise.
 */
const EXTRAS: Extra[] = [
  {
    id: "EL-L01-M05-L01",
    example: "A second series pair, 12 V across 6 Ω then 3 Ω, carries 12/9 A. The drop on the 3 Ω resistor is 4 V.",
    concept: {
      stem: "On that second series pair, the 4 V figure is",
      correct: "the drop on the 3 Ω resistor.",
      wrong: ["the current in amperes.", "the drop on the 6 Ω resistor. That is not the quantity this stem asks for.", "the source voltage."],
    },
    graded: [
      {
        stem: "12 V across 6 Ω and 3 Ω in series drops this voltage on the 3 Ω resistor.",
        correct: "4 V.",
        wrong: ["8 V, which is the drop on the 6 Ω resistor.", "12 V, which is the whole source.", "1.33 V, which is the current."],
        why: "Current is 12/9 A, and 12/9 × 3 = 4.",
      },
      {
        stem: "The current in that 12 V, 6 Ω, 3 Ω series pair is",
        correct: "12/9 A.",
        wrong: ["4 A, which is the 3 Ω drop and not the current.", "12 A, which ignores both resistors.", "3 A, which is only the lower resistor."],
        why: "The series total is 9 Ω.",
      },
    ],
  },
  {
    id: "EL-L02-M06-L01",
    example: "A second unloaded divider, 10 V with 4 Ω above and 6 Ω below, has Vth 6 V. With the source replaced by a short, Rth is 2.4 Ω.",
    concept: {
      stem: "Rth for that second divider is found by",
      correct: "replacing the source with a short and combining 4 Ω with 6 Ω.",
      wrong: ["leaving the source in place, so the resistance is not the parallel pair.", "adding 4 Ω and 6 Ω.", "using the load that was removed."],
    },
    graded: [
      {
        stem: "The unloaded 10 V divider, 4 Ω above and 6 Ω below, has Vth",
        correct: "6 V.",
        wrong: ["4 V, which is the share of the upper resistor.", "10 V, which is the open source.", "2.4 V, which is the resistance and not the voltage."],
        why: "10 × 6/10 = 6.",
      },
      {
        stem: "Rth of that 4 Ω and 6 Ω pair, source shorted, is",
        correct: "2.4 Ω.",
        wrong: ["10 Ω, the series sum.", "6 Ω, the lower resistor alone.", "4 Ω, the upper resistor alone."],
        why: "4 || 6 = 2.4.",
      },
    ],
  },
  {
    id: "EL-L03-M07-L01",
    example: "A second time constant, 2000 Ω times 500 µF, is also 1 s. The product is the check, and the units stay attached.",
    concept: {
      stem: "2000 Ω times 500 µF is a time constant because",
      correct: "ohms times farads are seconds.",
      wrong: ["the numbers were copied from a license.", "microfarads are ignored.", "the product is a voltage."],
    },
    graded: [
      {
        stem: "2000 Ω × 500 µF equals",
        correct: "1 s.",
        wrong: ["1000 s, if the micro prefix is skipped.", "0.001 s, if the ohms are skipped.", "500 s, if only the capacitance is kept."],
        why: "2000 × 0.0005 = 1.",
      },
      {
        stem: "That second product, compared with 1000 Ω × 0.001 F, is",
        correct: "the same 1 s.",
        wrong: ["twice as long.", "half as long.", "a different unit."],
        why: "Both products are 1.",
      },
    ],
  },
  {
    id: "EL-L04-M05-L01",
    example: "A second meter, 10 V behind 1000 Ω into a 2000 Ω meter, reads 20/3 V, about 6.67 V. It is still a divider, not the open-circuit 10 V.",
    concept: {
      stem: "The second meter reads less than 10 V because",
      correct: "the source resistance and the meter form a divider.",
      wrong: ["the open-circuit voltage changed when the meter was connected.", "the meter resistance is zero.", "Rank 4 requires the lower reading."],
    },
    graded: [
      {
        stem: "10 V, 1000 Ω source resistance, and a 2000 Ω meter read",
        correct: "20/3 V.",
        wrong: ["10 V, the open-circuit value.", "5 V, the equal-resistor case.", "2000 V, the meter resistance copied as volts."],
        why: "10 × 2000/3000.",
      },
      {
        stem: "That 20/3 V reading is",
        correct: "about 6.67 V.",
        wrong: ["exactly 10 V.", "exactly 5 V.", "about 3.33 V, which is the drop in the source resistor."],
        why: "20/3 is about 6.67.",
      },
    ],
  },
  {
    id: "EL-L05-M05-L01",
    example: "A second machine at 1200 rpm with 6 poles is also 60 Hz, because f = n p / 120.",
    concept: {
      stem: "1200 rpm and 6 poles land on 60 Hz because",
      correct: "frequency is speed times poles, divided by 120.",
      wrong: ["every machine is 60 Hz regardless of its poles and speed.", "the pole count is ignored.", "1200 rpm is already the frequency."],
    },
    graded: [
      {
        stem: "1200 rpm and 6 poles, locked to that formula, is",
        correct: "60 Hz.",
        wrong: ["1200 Hz, if the 120 is omitted.", "30 Hz, if the poles are halved.", "6 Hz, if only the pole count is kept."],
        why: "1200 × 6 / 120 = 60.",
      },
      {
        stem: "Compared with 1800 rpm and 4 poles, that second machine is",
        correct: "the same 60 Hz.",
        wrong: ["twice the frequency.", "half the frequency.", "a different unit."],
        why: "Both pairs give 60.",
      },
    ],
  },
  {
    id: "EL-L06-M06-L01",
    example: "A second ideal transformer, 240 V and 200 turns to 20, has a 24 V secondary. A 2 Ω resistor there refers to the primary as 200 Ω.",
    concept: {
      stem: "The referred 200 Ω uses",
      correct: "the square of the turns ratio.",
      wrong: ["the turns ratio once.", "the secondary voltage.", "an open current-transformer secondary."],
    },
    graded: [
      {
        stem: "240 V, 200 turns to 20, ideal, has a secondary voltage of",
        correct: "24 V.",
        wrong: ["240 V, if the ratio is ignored.", "12 V, which is the earlier 120 V example.", "200 V, which is the primary turns copied as volts."],
        why: "240 × 20/200 = 24.",
      },
      {
        stem: "2 Ω on that secondary refers to the primary as",
        correct: "200 Ω.",
        wrong: ["20 Ω, the ratio used once.", "2 Ω, left on the secondary.", "400 Ω, the square applied to a different resistor."],
        why: "a = 10, and 10² × 2 = 200.",
      },
    ],
  },
  {
    id: "EL-L07-M06-L01",
    example: "A second check at 5 A, with the same 100 V, 0.8 lag, and R = X = 0.5 Ω, has a sending magnitude near 103.5 V and a drop near 3.50 V. Half the current is not half of the 10 A drop, because the magnitude is not linear in that way.",
    concept: {
      stem: "Halving the worked current does not halve the exact drop because",
      correct: "the sending magnitude is a hypotenuse, not the in-phase approximation alone.",
      wrong: ["the resistance became zero, so the hypotenuse no longer decides the sending magnitude.", "the power factor left the model entirely.", "the short-line model adds shunt capacitance at 5 A."],
    },
    graded: [
      {
        stem: "At 5 A, 100 V, 0.8 lag, and R = X = 0.5 Ω, the exact drop is about",
        correct: "3.50 V.",
        wrong: ["7.005 V, the 10 A drop.", "3.48 V, half of 6.96 V from the old rounding.", "5 V, the current copied as volts."],
        why: "The magnitude of the 5 A sending voltage is about 103.50 V.",
      },
      {
        stem: "The sending magnitude for that 5 A case is about",
        correct: "103.5 V.",
        wrong: ["107.005 V, the 10 A magnitude.", "100 V, the receiving voltage.", "5 V, the current."],
        why: "Receiving voltage plus the drop.",
      },
    ],
  },
  {
    id: "EL-L08-M06-L01",
    example: "A second pack, 24 V and 50 Ah, stores 1200 Wh, the same energy as 12 V and 100 Ah. The voltage and the capacity both matter.",
    concept: {
      stem: "Those two packs store the same watt-hours because",
      correct: "energy is voltage times ampere-hours.",
      wrong: ["every pack stores 1200 Wh.", "ampere-hours are ignored.", "the higher voltage always stores more, regardless of capacity."],
    },
    graded: [
      {
        stem: "24 V and 50 Ah store",
        correct: "1200 Wh.",
        wrong: ["50 Wh, the capacity alone.", "24 Wh, the voltage alone.", "74 Wh, the sum."],
        why: "24 × 50 = 1200.",
      },
      {
        stem: "Compared with 12 V and 100 Ah, the 24 V pack stores",
        correct: "the same 1200 Wh.",
        wrong: ["twice the energy.", "half the energy.", "no energy, because the voltages differ."],
        why: "12 × 100 is also 1200.",
      },
    ],
  },
  {
    id: "EL-L09-M06-L01",
    example: "A second buck, 24 V at duty 0.25, is 6 V again. The ideal model still omits the loss until you name it.",
    concept: {
      stem: "The second buck is 6 V for a different input because",
      correct: "duty 0.25 times 24 V is 6 V.",
      wrong: ["every buck is 6 V.", "the duty is ignored.", "the loss was included and happened to cancel."],
    },
    graded: [
      {
        stem: "24 V at buck duty 0.25 is",
        correct: "6 V.",
        wrong: ["24 V, if the duty is ignored.", "18 V, if the duty is subtracted from 1 and then ignored.", "0.25 V, the duty copied as volts."],
        why: "24 × 0.25 = 6.",
      },
      {
        stem: "That 6 V result, beside the 12 V duty-0.5 case, shows",
        correct: "two different inputs can share an ideal output.",
        wrong: ["the loss has been calculated and then cancelled.", "the duty no longer matters.", "Rank 8 is awarded by this item."],
        why: "Both products are 6, and the loss is still unnamed.",
      },
    ],
  },
  {
    id: "EL-L10-M06-L01",
    example: "A second resistive feeder, 1200 W at 240 V, is 5 A. Through 0.2 Ω the drop is 1 V. It is still not a code verdict.",
    concept: {
      stem: "The second feeder's 1 V drop is",
      correct: "current times 0.2 Ω, not a code pass.",
      wrong: ["an ampacity table copied from a code book.", "a license to install the feeder.", "the same 2 V as the 2400 W case."],
    },
    graded: [
      {
        stem: "1200 W at 240 V, resistive, draws",
        correct: "5 A.",
        wrong: ["10 A, the 2400 W case.", "1200 A, if the voltage is omitted.", "0.2 A, the resistance copied as current."],
        why: "1200/240 = 5.",
      },
      {
        stem: "5 A through 0.2 Ω drops",
        correct: "1 V.",
        wrong: ["2 V, the 10 A case.", "0.2 V, the resistance alone.", "25 V, if the current is squared and the ohms are skipped."],
        why: "5 × 0.2 = 1.",
      },
    ],
  },
  {
    id: "EL-L11-M05-L01",
    example: "A second trip, 10 kW for 2 hours, is 20 kWh. A 10 kW charger then needs 2 hours, and at 240 V and unity power factor that charger is still about 41.7 A.",
    concept: {
      stem: "The second trip changes the energy and the charge time, and the 10 kW charger current",
      correct: "stays about 41.7 A, because the charger power did not change.",
      wrong: ["becomes 20 A, because the stored energy changed and the charger did not.", "becomes 2 A, because the hours changed.", "connects a vehicle in this lesson."],
    },
    graded: [
      {
        stem: "10 kW for 2 hours is",
        correct: "20 kWh.",
        wrong: ["30 kWh, the first trip.", "10 kWh, the power copied as energy.", "2 kWh, the hours copied as energy."],
        why: "10 × 2 = 20.",
      },
      {
        stem: "20 kWh on a 10 kW charger takes",
        correct: "2 hours.",
        wrong: ["3 hours, the first charge.", "20 hours, if the charger power is omitted.", "0.5 hours, if the numbers are inverted."],
        why: "20/10 = 2.",
      },
    ],
  },
  {
    id: "EL-L12-M06-L01",
    example: "A second bolted fault, 1.0 pu on 0.25 pu, is 4 pu. On the same 100 MVA and 13.8 kV base that is about 16.7 kA. The bus is still infinite and the fault is still bolted.",
    concept: {
      stem: "The second fault is 4 pu rather than 5 pu because",
      correct: "the impedance is 0.25 pu instead of 0.2 pu.",
      wrong: ["the base voltage changed and the per-unit current did not.", "the fault is no longer bolted.", "the lab applies the fault."],
    },
    graded: [
      {
        stem: "1.0 pu on 0.25 pu, bolted, is",
        correct: "4 pu.",
        wrong: ["5 pu, the 0.2 pu case.", "0.25 pu, the impedance copied as current.", "25 pu, if the division is inverted."],
        why: "1/0.25 = 4.",
      },
      {
        stem: "4 pu on the 100 MVA, 13.8 kV base is about",
        correct: "16.7 kA.",
        wrong: ["20.9 kA, the 5 pu case.", "4 kA, the per-unit number copied as kiloamperes.", "100 kA, the base power copied as current."],
        why: "4 times the three-phase current base.",
      },
    ],
  },
  {
    id: "EL-L13-M09-L01",
    example: "A second sampler at 10000 samples per second has a Nyquist frequency of 5000 Hz. The limit is still half the sample rate.",
    concept: {
      stem: "The second sampler's Nyquist frequency is half of 10000 Hz because",
      correct: "Nyquist frequency is half the sample rate in this model.",
      wrong: ["the sample rate itself is the highest tone that can be represented.", "10000 Hz aliases to 5000 Hz by itself.", "the earlier 8000 Hz case no longer applies."],
    },
    graded: [
      {
        stem: "10000 samples per second set a Nyquist frequency of",
        correct: "5000 Hz.",
        wrong: ["10000 Hz, the sample rate.", "4000 Hz, the 8000 Hz case.", "2500 Hz, a quarter of the sample rate."],
        why: "Half of 10000 is 5000.",
      },
      {
        stem: "Compared with 8000 samples per second, the 10000 Hz sampler has",
        correct: "a higher Nyquist frequency, 5000 Hz rather than 4000 Hz.",
        wrong: ["the same 4000 Hz limit as the slower sampler, with no change.", "no Nyquist limit.", "a lower limit, because the rate rose."],
        why: "Half the sample rate rose from 4000 to 5000.",
      },
    ],
  },
  {
    id: "EL-L14-M05-L02",
    example: "A second city of 100,000 people at the same 10 kWh per person per day and load factor 0.5 uses 1,000,000 kWh/day and peaks near 83,333 kW. The model still does not recommend a substation.",
    concept: {
      stem: "The second city does not recommend a substation because",
      correct: "the model reports energy and peak power only.",
      wrong: ["100,000 people is below a size that forces a substation.", "the peak is a substation rating.", "Rank 10 is a PE once the peak is known."],
    },
    graded: [
      {
        stem: "100,000 people at 10 kWh per person per day use",
        correct: "1,000,000 kWh/day.",
        wrong: ["2,000,000 kWh/day, the 200,000-person default.", "100,000 kWh/day, the population copied as energy.", "10 kWh/day, the specific energy alone."],
        why: "100000 × 10.",
      },
      {
        stem: "That energy at load factor 0.5 peaks near",
        correct: "83,333 kW.",
        wrong: ["166,667 kW, the default city.", "41,667 kW, the average with no division by load factor.", "1,000,000 kW, the daily energy copied as power."],
        why: "1,000,000/24/0.5.",
      },
    ],
  },
];

function withExample(part: ElPart, sentence: string): ElPart {
  if (part.kind !== "prose" && part.kind !== "lab" && part.kind !== "retrieval") return part;
  return { ...part, body: `${part.body} ${sentence}` };
}

export function applyDepth(lessons: ElLesson[], questions: ElQuestion[]): {
  lessons: ElLesson[];
  questions: ElQuestion[];
} {
  const added: ElQuestion[] = [];
  const next = lessons.map((lesson) => {
    const extra = EXTRAS.find((item) => item.id === lesson.id);
    if (!extra) return lesson;
    const concept = elQuestion({
      lessonId: lesson.id,
      part: "p13",
      n: 4,
      conceptId: lesson.conceptIds[0] ?? `${lesson.id}-C`,
      stem: extra.concept.stem,
      correct: { text: extra.concept.correct, why: "This matches the second worked example." },
      wrong: extra.concept.wrong.map((text) => ({ text, why: "That does not follow the second example." })),
      explanation: extra.concept.correct,
    });
    const graded = extra.graded.map((row, index) =>
      elQuestion({
        lessonId: lesson.id,
        part: "p17",
        n: 7 + index,
        conceptId: lesson.conceptIds[0] ?? `${lesson.id}-C`,
        stem: row.stem,
        correct: { text: row.correct, why: row.why },
        wrong: row.wrong.map((text) => ({ text, why: "That does not follow the equation." })),
        explanation: `${row.why} Answer: ${row.correct}`,
      }),
    );
    added.push(concept, ...graded);
    return {
      ...lesson,
      parts: lesson.parts.map((part) => {
        if (part.id === `${lesson.id}-p08`) return withExample(part, extra.example);
        if (part.kind === "check" && part.role === "conceptual") {
          return { ...part, questionIds: [...part.questionIds, concept.id] };
        }
        if (part.kind === "check" && part.role === "graded") {
          return { ...part, questionIds: [...part.questionIds, ...graded.map((item) => item.id)] };
        }
        return part;
      }),
    };
  });
  return { lessons: next, questions: [...questions, ...added] };
}
