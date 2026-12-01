import { buildLesson, elQuestion, type ElLab, type ElLesson, type ElQuestion, type Prose } from "./model";

type Wrong = { text: string; why: string };

function conceptual(
  lessonId: string,
  conceptId: string,
  items: { stem: string; correct: string; correctWhy: string; wrong: Wrong[]; explanation: string }[],
): ElQuestion[] {
  return items.map((item, index) =>
    elQuestion({
      lessonId,
      part: "p13",
      n: index + 1,
      conceptId,
      stem: item.stem,
      correct: { text: item.correct, why: item.correctWhy },
      wrong: item.wrong,
      explanation: item.explanation,
    }),
  );
}

function graded(
  lessonId: string,
  conceptId: string,
  items: { stem: string; correct: string; correctWhy: string; wrong: Wrong[]; explanation: string }[],
): ElQuestion[] {
  return items.map((item, index) =>
    elQuestion({
      lessonId,
      part: "p17",
      n: index + 1,
      conceptId,
      stem: item.stem,
      correct: { text: item.correct, why: item.correctWhy },
      wrong: item.wrong,
      explanation: item.explanation,
    }),
  );
}

function retrieval(
  lessonId: string,
  conceptId: string,
  stem: string,
  correct: string,
  correctWhy: string,
  wrong: Wrong[],
  explanation: string,
): ElQuestion {
  return elQuestion({
    lessonId,
    part: "p20",
    n: 1,
    conceptId,
    stem,
    correct: { text: correct, why: correctWhy },
    wrong,
    explanation,
  });
}

function prose(bodies: string[], figures: (Prose["figure"] | undefined)[] = []): Prose[] {
  if (bodies.length !== 18) throw new Error(`prose count ${bodies.length}`);
  return bodies.map((body, index) => ({ body, figure: figures[index] }));
}

const W = (text: string, why: string): Wrong => ({ text, why });

const lessons: ElLesson[] = [];
const questions: ElQuestion[] = [];

function add(input: {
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
  conceptual: Parameters<typeof conceptual>[2];
  graded: Parameters<typeof graded>[2];
  retrieval: [string, string, string, { text: string; why: string }[], string];
}) {
  const conceptualQs = conceptual(input.id, input.conceptId, input.conceptual);
  const gradedQs = graded(input.id, input.conceptId, input.graded);
  const retrievalQ = retrieval(
    input.id,
    input.conceptId,
    input.retrieval[0],
    input.retrieval[1],
    input.retrieval[2],
    input.retrieval[3],
    input.retrieval[4],
  );
  questions.push(...conceptualQs, ...gradedQs, retrievalQ);
  lessons.push(
    buildLesson({
      id: input.id,
      slug: input.slug,
      title: input.title,
      moduleTitle: input.moduleTitle,
      prerequisites: input.prerequisites,
      objectiveIds: input.objectiveIds,
      conceptIds: [input.conceptId],
      estimatedMinutes: input.minutes,
      prose: prose(input.bodies, input.figures),
      conceptualIds: conceptualQs.map((q) => q.id),
      gradedIds: gradedQs.map((q) => q.id),
      labId: input.labId,
      retrievalId: retrievalQ.id,
    }),
  );
}

add({
  id: "EL-L01-M01-L01",
  slug: "charge-and-the-coulomb",
  title: "Charge and the coulomb",
  moduleTitle: "Charge and current",
  prerequisites: [],
  objectiveIds: ["EL-L01-M01-O01"],
  conceptId: "EL-L01-M01-O01-CHARGE",
  minutes: 25,
  figures: [undefined, undefined, undefined, undefined, undefined, undefined, "charge"],
  bodies: [
    "A balloon sticks to a wall after you rub it on your hair, and two strips of tape that you peeled from the same roll fly apart. Both events are charge, not glue and not wind.",
    "No earlier lesson is required. Read the sentences in order. The conceptual check locks the calculation that follows.",
    "You can name the coulomb, say which charges attract, and compute the force between two point charges with Coulomb's law when the distance is not zero.",
    "Charge is a property of matter that comes in positive and negative kinds. Like charges push apart. Opposite charges pull together. The amount we count is the coulomb.",
    "The coulomb (C) is the SI unit of charge. An electron carries about −1.602×10⁻¹⁹ C. A proton carries the same magnitude with a positive sign. k in Coulomb's law is about 8.99×10⁹ N·m²/C².",
    "Coulomb's law for two point charges is F = k |q1 q2| / r². The direction is along the line that joins them. The absolute value keeps the magnitude positive; you decide attraction or repulsion from the signs.",
    "Draw the two charges, the distance r between their centers, and an arrow for the force on each. The arrows point outward for like signs and inward for opposite signs. The lengths match because the forces are a pair.",
    "Two charges of +2 μC and +3 μC sit 0.20 m apart. q1 q2 = 6×10⁻¹² C². r² = 0.04 m². F = 8.99×10⁹ × 6×10⁻¹² / 0.04 ≈ 1.35 N. They repel because both signs are positive.",
    "The inverse-square form is the measured force law for stationary point charges in air or vacuum. It is not a definition of the coulomb. The coulomb is defined from the ampere and the second; the force law then tells you how hard those coulombs push.",
    "The point-charge formula fails when the charges are spread over a large object, when r is zero, or when the charges are moving fast enough that magnetic forces matter. A charged balloon is only approximately a point.",
    "This lesson adds no shock hazard beyond the safety floor in EL-L01-M04. Rubbing a balloon is not a reason to touch a live conductor. Static charge on a person can still destroy a circuit board.",
    "Calling every sticky object charged. Dropping the square on r, which makes a far charge look stronger than a near one. Treating a negative charge as a smaller force rather than as a reversed direction.",
    "Two 4 μC charges are 0.10 m apart. q1 q2 = 16×10⁻¹². r² = 0.01. F ≈ 8.99×10⁹ × 1.6×10⁻¹¹ / 0.01 ≈ 14.4 N. Halving the distance multiplies the force by four, not by two.",
    "There is no lab yet. EL-LAB-COULOMB is reserved for Level 3, when the field picture is formal. This lesson's numbers are the ones that lab will reuse.",
    "You meet this when a comb lifts paper scraps, when toner jumps to a drum in a printer, and when a charged hose sprays powder onto a part. The same inverse-square push is doing the work.",
    "Charge comes in two signs. The coulomb measures how much. Force between point charges falls with the square of distance, and the signs decide push or pull.",
    "Passing this lesson unlocks EL-L01-M01-L02, current as charge in motion.",
    "One retrieval item. Answer it without looking back, then let the review queue bring it back later.",
  ],
  conceptual: [
    {
      stem: "Two balloons both become negatively charged. What do they do to each other?",
      correct: "They repel.",
      correctWhy: "Like signs repel. Both balloons carry extra electrons.",
      wrong: [
        W("They attract, because charge always pulls.", "Opposite signs attract. These signs match."),
        W("Nothing, because charge only acts on metal.", "The force acts through air. The balloons are not metal."),
        W("They attract until the distance is squared.", "Distance changes the magnitude, not the sign of the force."),
      ],
      explanation: "Like charges repel. Two negative balloons push apart.",
    },
    {
      stem: "What does the coulomb measure?",
      correct: "An amount of electric charge.",
      correctWhy: "The coulomb is the SI unit of charge, not of force or of current by itself.",
      wrong: [
        W("The force between any two objects.", "Force is in newtons. Coulomb's law uses charge to find force."),
        W("How fast electrons are moving.", "Speed is not charge. Current, later, is charge per time."),
        W("The resistance of a wire.", "Resistance is in ohms and is not introduced by the coulomb."),
      ],
      explanation: "A coulomb is a quantity of charge. Current and force are different quantities.",
    },
    {
      stem: "You double the distance between two point charges and change nothing else. The force becomes",
      correct: "one quarter of what it was.",
      correctWhy: "F depends on 1/r². Doubling r multiplies r² by four.",
      wrong: [
        W("half of what it was.", "That would be a 1/r law, not 1/r²."),
        W("twice what it was.", "A larger gap weakens the force."),
        W("unchanged, because k is constant.", "k is constant. r is not."),
      ],
      explanation: "Inverse-square: double the distance, divide the force by four.",
    },
  ],
  graded: [
    {
      stem: "q1 = +1 μC and q2 = −1 μC, separated by 1 m. Which description of the force is right? Use k ≈ 9×10⁹.",
      correct: "About 9×10⁻³ N, attractive.",
      correctWhy: "F = 9e9 × 1e-12 / 1 = 9e-3 N, and opposite signs attract.",
      wrong: [
        W("About 9×10⁻³ N, repulsive.", "The magnitude is right and the direction is not. Opposite signs attract."),
        W("About 9 N, attractive.", "That forgets that each microcoulomb is 10⁻⁶ C, so the product is 10⁻¹²."),
        W("Zero, because the charges cancel in the formula.", "The formula uses the product of the magnitudes for the size of F. The signs set the direction."),
      ],
      explanation: "Product of charges is 10⁻¹² C². Divide by r² = 1. Multiply by k. Attraction follows from the opposite signs.",
    },
    {
      stem: "A calculation of Coulomb's law returns a huge force because the student set r = 0. What should they do?",
      correct: "Refuse the point-charge formula. Zero separation is outside the model.",
      correctWhy: "Division by r² is undefined at r = 0. Real charges also cannot occupy the same point.",
      wrong: [
        W("Report an infinite force as the physical answer.", "Infinity here is the model breaking, not a measured force."),
        W("Replace r with 1, because meters must be positive.", "Inventing a distance invents a force."),
        W("Drop k so the force becomes finite.", "k is not the source of the blow-up. r is."),
      ],
      explanation: "The point-charge law is not defined at zero distance.",
    },
    {
      stem: "Which change increases the force the most, starting from two equal charges a distance r apart?",
      correct: "Halving the distance.",
      correctWhy: "Halving r multiplies the force by four. Doubling one charge only doubles the force.",
      wrong: [
        W("Doubling one charge.", "The product doubles, so the force doubles, which is less than a factor of four."),
        W("Doubling both the distance and both charges.", "Distance squared grows by four and the product grows by four, so the force is unchanged."),
        W("Changing both signs from positive to negative.", "Like signs still repel. The magnitude is the same."),
      ],
      explanation: "Force scales with the product of charges and with 1/r². The distance change wins.",
    },
    {
      stem: "About how much charge is 6.24×10¹⁸ electrons, in magnitude?",
      correct: "1 C.",
      correctWhy: "1 / 1.602×10⁻¹⁹ ≈ 6.24×10¹⁸ elementary charges per coulomb.",
      wrong: [
        W("1 μC.", "A microcoulomb is a millionth of a coulomb, far fewer electrons."),
        W("1 A.", "The ampere is a current, coulombs per second, not a pile of electrons sitting still."),
        W("1 N.", "The newton is a force."),
      ],
      explanation: "One coulomb is the magnitude of about 6.24×10¹⁸ elementary charges.",
    },
    {
      stem: "Two charges repel. You flip the sign of only one of them. The magnitude of q1, q2, and r stay the same. The force",
      correct: "keeps the same magnitude and reverses direction, from push to pull.",
      correctWhy: "The product of magnitudes is unchanged. The relative sign is not.",
      wrong: [
        W("becomes zero.", "Neither charge was removed."),
        W("doubles, because a negative sign adds energy.", "The sign does not multiply the magnitude by two."),
        W("falls with the square of the new sign.", "Signs are not distances."),
      ],
      explanation: "Magnitude follows |q1 q2|/r². Direction follows whether the signs match.",
    },
    {
      stem: "Why is a charged balloon only approximately a point charge?",
      correct: "Its charge is spread over a surface, not piled at one point.",
      correctWhy: "Coulomb's law as written here is for point charges. A spread-out charge needs a sum over pieces.",
      wrong: [
        W("Rubber has no electrons.", "The balloon became charged by moving electrons."),
        W("Air sets k to zero.", "k is not zero in air. The force still acts."),
        W("Balloons use coulombs of current, not charge.", "A stuck balloon is not a steady current."),
      ],
      explanation: "Point-charge Coulomb's law is a model. Extended objects need a richer sum.",
    },
  ],
  retrieval: [
    "Two positive point charges are moved farther apart. What happens to the repulsive force?",
    "It decreases with the square of the distance.",
    "F = k|q1 q2|/r², so a larger r makes a smaller force.",
    [
      W("It increases, because they have more room.", "More room is a larger r, which weakens the force."),
      W("It stays the same, because charge is conserved.", "Charge can stay the same while force changes."),
      W("It becomes attractive.", "Both signs are still positive."),
    ],
    "Separation weakens the repulsion by the square of the distance. The signs still repel.",
  ],
});

add({
  id: "EL-L01-M01-L02",
  slug: "current-as-charge-in-motion",
  title: "Current as charge in motion",
  moduleTitle: "Charge and current",
  prerequisites: ["EL-L01-M01-L01"],
  objectiveIds: ["EL-L01-M01-O01"],
  conceptId: "EL-L01-M01-O01-CURRENT",
  minutes: 25,
  figures: [undefined, undefined, undefined, undefined, undefined, undefined, "current"],
  bodies: [
    "A flashlight that is on is not a new kind of charge. Charge is moving through the filament, and the motion is what we call current.",
    "You need EL-L01-M01-L01: charge and the coulomb. This lesson does not re-teach Coulomb's law.",
    "You can compute current as charge per time, name the ampere, and refuse to treat a pile of stationary charge as a current.",
    "Current is charge passing a point per unit time. One ampere is one coulomb per second. The symbol I is traditional.",
    "I = Δq / Δt. q is in coulombs, t is in seconds, I is in amperes (A). A milliampere is 0.001 A. Direction for this course is the direction positive charge would move.",
    "If 6 C pass a point in 2 s, the current is 3 A. The charges may be electrons drifting slowly the other way. We still report the conventional current in the positive-charge direction.",
    "Sketch a wire, a dashed window across it, and arrows through the window. Count the charge that crosses the window, then divide by the time you counted.",
    "A charger moves 180 C through a cable in 60 s. I = 180 / 60 = 3 A. In one minute that is 3 coulombs each second, not 180 amperes.",
    "The definition is a ratio, not a force law. It does not say why the charge moved. Voltage, in the next lesson, is the energy reason. Current is only the rate.",
    "A steady average current hides pulses. A spark can move a small charge in a tiny time and still be a large momentary current. I = Δq/Δt with a long Δt will understate that spark.",
    "Computing a current on paper does not make a circuit safe. EL-L01-M04 is the safety floor. Do not measure current by putting your body in the path.",
    "Calling stored charge on a balloon a current. Forgetting to convert minutes to seconds. Reporting electron drift speed as if it were the current.",
    "A 2 A current for 10 s moves q = I t = 20 C. A 500 mA current is 0.5 A, so in 4 s it moves 2 C.",
    "No lab in this lesson. The ohm lab, EL-LAB-OHM, will ask for current once voltage and resistance exist. The definition here is what that lab divides.",
    "You meet current on every charger label, in a fuse rating, and on a multimeter's A socket. The number is always charge per time, even when the label says amps.",
    "Current is coulombs per second. The ampere is that rate. Stationary charge is not a current.",
    "This unlocks EL-L01-M01-L03, voltage as energy per charge, and also EL-L01-M04-L01, because the safety lesson needs the idea of current through a body.",
    "Retrieval: say what an ampere is, in coulombs and seconds.",
  ],
  conceptual: [
    {
      stem: "Which situation is an electric current?",
      correct: "Charge moving past a point in a wire.",
      correctWhy: "Current is a rate of charge passing a place.",
      wrong: [
        W("A balloon holding still on a wall. That charge is not passing a point. It is stuck.", "That charge is not passing a point. It is stuck."),
        W("A battery sitting in a drawer.", "A battery can push current later. Sitting still, it is not a current."),
        W("The voltage printed on a supply.", "Voltage is energy per charge, not charge per time."),
      ],
      explanation: "Current requires charge in motion past a place.",
    },
    {
      stem: "One ampere is",
      correct: "one coulomb per second.",
      correctWhy: "That is the definition used in this course.",
      wrong: [
        W("one newton per coulomb. That would be an electric field strength, not a current.", "That would be an electric field strength, not a current."),
        W("one joule per second.", "A joule per second is a watt, which is power."),
        W("one ohm per volt.", "Ohm's law is not this lesson, and that ratio is not an ampere."),
      ],
      explanation: "The ampere is coulombs per second.",
    },
    {
      stem: "Conventional current in a metal wire",
      correct: "is drawn in the direction positive charge would move, opposite the electron drift.",
      correctWhy: "Electrons are negative, so they drift against the conventional arrow.",
      wrong: [
        W("is the speed of the electrons in meters per second.", "Drift speed is not the current."),
        W("must point the same way as the electron drift.", "The sign of the electron flips that arrow."),
        W("is zero in metals, because electrons are free.", "Free electrons are why a metal can carry current."),
      ],
      explanation: "Conventional current follows positive charge. Electrons drift the other way.",
    },
  ],
  graded: [
    {
      stem: "12 C pass a point in 4 s. The current is",
      correct: "3 A.",
      correctWhy: "I = 12/4 = 3 C/s = 3 A.",
      wrong: [
        W("48 A.", "That multiplies charge by time instead of dividing."),
        W("0.33 A.", "That inverts the ratio."),
        W("12 A.", "That ignores the 4 seconds."),
      ],
      explanation: "Divide coulombs by seconds.",
    },
    {
      stem: "A 0.25 A current runs for 20 s. How much charge passes?",
      correct: "5 C.",
      correctWhy: "q = I t = 0.25 × 20 = 5 C.",
      wrong: [
        W("80 C.", "That divides 20 by 0.25."),
        W("0.25 C.", "That stops before multiplying by time."),
        W("5 A.", "The question asked for charge, not a new current."),
      ],
      explanation: "Charge is current times time.",
    },
    {
      stem: "A label says 150 mA. In amperes that is",
      correct: "0.15 A.",
      correctWhy: "1 mA = 0.001 A, so 150 mA = 0.15 A.",
      wrong: [
        W("150 A.", "That drops the milli prefix."),
        W("15 A.", "Milli is a thousandth, not a tenth."),
        W("0.015 A.", "That would be 15 mA."),
      ],
      explanation: "Move the decimal three places from milliamperes to amperes.",
    },
    {
      stem: "Two minutes of a steady 2 A current move how much charge?",
      correct: "240 C.",
      correctWhy: "Two minutes are 120 s. q = 2 × 120 = 240 C.",
      wrong: [
        W("4 C.", "That multiplies 2 A by 2 minutes and forgets that the second is the SI time unit."),
        W("120 C. That is the time in seconds, not the charge.", "That is the time in seconds, not the charge."),
        W("2 C.", "That is the current, not the charge."),
      ],
      explanation: "Convert minutes to seconds before using q = I t.",
    },
    {
      stem: "A spark moves 0.002 C in 0.0001 s. The average current during the spark is",
      correct: "20 A.",
      correctWhy: "I = 0.002 / 0.0001 = 20 A.",
      wrong: [
        W("0.0000002 A.", "That multiplies the tiny numbers instead of dividing."),
        W("0.002 A.", "That ignores how short the time was."),
        W("500 A.", "0.002/0.0001 is 20, not 500."),
      ],
      explanation: "A small charge in a very short time is a large current.",
    },
    {
      stem: "Which quantity is not a current?",
      correct: "8 C stored on an isolated sphere.",
      correctWhy: "Stored charge has no time in it. It is not a rate.",
      wrong: [
        W("8 C passing a point each second. That is 8 A.", "That is 8 A."),
        W("800 mA in a motor lead.", "That is 0.8 A."),
        W("0.5 C every 2 s.", "That is 0.25 A."),
      ],
      explanation: "Without a per-time, charge is not current.",
    },
  ],
  retrieval: [
    "What is 4 A in coulombs per second?",
    "4 C/s.",
    "The ampere is defined as a coulomb per second.",
    [
      W("4 J/s.", "That is 4 watts."),
      W("4 C.", "That omits the per second."),
      W("4 V.", "Voltage is not current."),
    ],
    "4 A means 4 coulombs pass each second.",
  ],
});

add({
  id: "EL-L01-M01-L03",
  slug: "voltage-as-energy-per-charge",
  title: "Voltage as energy per charge",
  moduleTitle: "Charge and current",
  prerequisites: ["EL-L01-M01-L02"],
  objectiveIds: ["EL-L01-M01-O01"],
  conceptId: "EL-L01-M01-O01-VOLTAGE",
  minutes: 25,
  figures: [undefined, undefined, undefined, undefined, undefined, undefined, "voltage"],
  bodies: [
    "A 9 V battery and a 9 A current are not the same kind of number. The battery's 9 V says how much energy each coulomb can hand off. It does not say how many coulombs are moving.",
    "You need current from EL-L01-M01-L02. Charge from the first lesson is already inside that idea.",
    "You can state voltage as joules per coulomb, convert a given energy and charge into volts, and refuse to call voltage a current.",
    "Voltage is energy difference per charge. A positive charge loses energy when it moves from higher voltage to lower voltage through a resistor, lamp, or motor.",
    "1 volt = 1 joule per coulomb. V = W / q when W is the energy in joules given to or taken from charge q. A volt is not an ampere and not an ohm.",
    "If a battery gives 18 J to 2 C of charge as that charge passes through the battery, the battery voltage is 18/2 = 9 V. The charge then spends that energy in the rest of the circuit.",
    "Draw a high side and a low side. Label the difference in joules per coulomb. An arrow for conventional current leaves the high side and returns to the low side outside the source.",
    "A charger does 36 J of work on 3 C. V = 36/3 = 12 V. If that same 3 C later falls through 12 V in a lamp, the lamp receives 36 J. Energy is accounted for, not created.",
    "The definition is work divided by charge. It is how we turn the push of a source into a number. It does not, by itself, tell you the current. Current still depends on the path the charge has to take.",
    "A voltage can exist with almost no current, as on an open switch. A current number without a path and a voltage is not a complete story. Ideal voltage sources, later, pretend the voltage never sags.",
    "Nine volts on a dry cell is not a promise that the cell cannot start a fire. Energy and available current together do the damage. The safety floor is EL-L01-M04, not this definition.",
    "Reading 9 V as 9 A. Dividing charge by energy and calling the result volts. Saying a higher voltage always means a higher current, before any path is named.",
    "A particle of charge 0.5 C drops through 4 V and loses 2 J. A 1.5 V cell gives 1.5 J to each coulomb that passes through it. A 120 V outlet gives 120 J to each coulomb.",
    "The ohm lab uses voltage as one of its inputs. This lesson does not open that lab. You need resistance first.",
    "You meet voltage on batteries, USB ports, outlet ratings, and the supply rails of a circuit board. Every one of those labels is energy per charge, not a current rating.",
    "Voltage is joules per coulomb. It can be present with little current. It is not a synonym for amperes.",
    "This unlocks EL-L01-M01-L04, conductors and insulators.",
    "Retrieval: say what a volt measures, in joules and coulombs.",
  ],
  conceptual: [
    {
      stem: "A 12 V battery gives how much energy to each coulomb that passes through it?",
      correct: "12 J.",
      correctWhy: "One volt is one joule per coulomb, so 12 V is 12 J/C.",
      wrong: [
        W("12 C.", "That confuses the charge with the energy per charge."),
        W("12 A. The battery label is not a current.", "The battery label is not a current."),
        W("12 W.", "A watt is a joule per second, which needs a rate."),
      ],
      explanation: "Volts are joules per coulomb.",
    },
    {
      stem: "An open switch can still have a voltage across it. That means",
      correct: "energy per charge is defined even when almost no charge is moving.",
      correctWhy: "Voltage does not require a current.",
      wrong: [
        W("the current equals the voltage.", "They are different quantities."),
        W("the switch is failed closed.", "An open switch is exactly when current is near zero and voltage can still appear."),
        W("charge is being destroyed in the gap.", "Charge is not destroyed. It is not crossing."),
      ],
      explanation: "Voltage can exist across an open path.",
    },
    {
      stem: "Which statement confuses voltage with current?",
      correct: "This 5 V phone charger pushes 5 A because the label says 5.",
      correctWhy: "The 5 is volts, energy per charge, unless the label also states a current.",
      wrong: [
        W("This wire carries 2 C each second, so the current is 2 A. That is the definition of current.", "That is the definition of current."),
        W("This cell is 1.5 V, so each coulomb receives 1.5 J.", "That is the definition of voltage."),
        W("A higher voltage does not, by itself, name the current.", "That is the lesson's own warning."),
      ],
      explanation: "A voltage number is not an ampere number.",
    },
  ],
  graded: [
    {
      stem: "A source does 50 J of work on 2 C. Its voltage is",
      correct: "25 V.",
      correctWhy: "V = W/q = 50/2 = 25 V.",
      wrong: [
        W("100 V.", "That multiplies energy by charge."),
        W("48 V.", "That subtracts instead of dividing."),
        W("2 V.", "That is the charge, not the ratio."),
      ],
      explanation: "Divide joules by coulombs.",
    },
    {
      stem: "How much energy does 4 C lose while falling through 9 V in a heater?",
      correct: "36 J.",
      correctWhy: "W = V q = 9 × 4 = 36 J.",
      wrong: [
        W("2.25 J.", "That divides voltage by charge."),
        W("13 J.", "That adds the numbers."),
        W("36 V.", "The result is energy, in joules."),
      ],
      explanation: "Energy is voltage times charge.",
    },
    {
      stem: "A USB port is labeled 5 V and 3 A. Which reading of the label is right?",
      correct: "Each coulomb can receive 5 J, and the port is rated to pass 3 C each second.",
      correctWhy: "The two numbers are different quantities, both printed because both matter.",
      wrong: [
        W("The port is 5 A, and the 3 is only a marketing volt.", "The units are written. Volts are not amperes."),
        W("The port supplies 15 C of charge and then stops.", "3 A is a rate, not a total charge, and 5×3 is watts if both limits are met."),
        W("The port is safe to short because 5 is a small number.", "A rating is not a safety clearance, and a short is outside this lesson's model."),
      ],
      explanation: "5 V is energy per charge. 3 A is a current rating. Their product, 15 W, is a power rating when both apply.",
    },
    {
      stem: "0.2 C passes through a 1.5 V cell. The energy the cell gives that charge is",
      correct: "0.3 J.",
      correctWhy: "W = 1.5 × 0.2 = 0.3 J.",
      wrong: [
        W("7.5 J.", "That divides 1.5 by 0.2."),
        W("1.7 J.", "That adds."),
        W("0.2 J. That ignores the voltage.", "That ignores the voltage."),
      ],
      explanation: "Multiply volts by coulombs to get joules.",
    },
    {
      stem: "Which pair names the same quantity?",
      correct: "1 V and 1 J/C.",
      correctWhy: "That is the definition.",
      wrong: [
        W("1 V and 1 C/s. C/s is an ampere.", "C/s is an ampere."),
        W("1 V and 1 J/s.", "J/s is a watt."),
        W("1 V and 1 N.", "A newton is a force."),
      ],
      explanation: "The volt is the joule per coulomb.",
    },
    {
      stem: "A lamp converts 120 J while 2 C pass through it. The voltage across the lamp is",
      correct: "60 V.",
      correctWhy: "V = 120/2 = 60 V.",
      wrong: [
        W("240 V.", "That multiplies."),
        W("60 A.", "The units of the ratio of joules to coulombs are volts."),
        W("2 V.", "That is the charge."),
      ],
      explanation: "Voltage is the energy converted per coulomb.",
    },
  ],
  retrieval: [
    "A volt is one",
    "joule per coulomb.",
    "V = W/q, with W in joules and q in coulombs.",
    [
      W("coulomb per second.", "That is an ampere."),
      W("joule per second.", "That is a watt."),
      W("ohm per ampere.", "That is not the definition of the volt."),
    ],
    "Voltage measures energy per charge.",
  ],
});

add({
  id: "EL-L01-M01-L04",
  slug: "conductors-and-insulators",
  title: "Conductors, insulators, and what a semiconductor is not yet",
  moduleTitle: "Charge and current",
  prerequisites: ["EL-L01-M01-L03"],
  objectiveIds: ["EL-L01-M01-O01"],
  conceptId: "EL-L01-M01-O01-MATERIAL",
  minutes: 20,
  bodies: [
    "A copper wire carries a lamp current. The plastic jacket around it does not. The difference is the material, not a different kind of coulomb.",
    "You need voltage and current from the previous two lessons. Charge signs from the first lesson still matter when charge sits on a surface.",
    "You can sort a material as a conductor or an insulator for this course, and you can say what this lesson is not claiming about semiconductors.",
    "In a conductor, some charges move when a voltage is applied. In an insulator, those charges stay put for ordinary voltages. The same coulomb is involved either way.",
    "Metals such as copper and aluminum are conductors used for wires. Glass, dry air, and most plastics are insulators used to keep those wires from touching. A semiconductor, such as silicon, is neither a plain wire nor a plain jacket. This lesson does not build a diode.",
    "A conductor gives charge a path. An insulator blocks that path at the voltages this level uses. If you raise the voltage enough, an insulator can fail. That failure is a breakdown, not a sudden decision by the material to become copper.",
    "Draw a copper core, a plastic sheath, and a voltage from the core to a neighboring core. The arrow for current stays in the copper until the sheath fails.",
    "A 12 V battery connected through a copper wire to a lamp lights the lamp. The same battery connected only through a dry plastic rod does not light it. The voltage is still 12 V. The path is not.",
    "Conductors have charges that are free to drift. Insulators bind those charges. The words are about whether a path exists, not about whether charge exists.",
    "Wet dirty plastic can conduct. Air conducts when it sparks. A semiconductor's behavior depends on how it is made. Calling every non-metal an insulator will fail you the first time you meet graphite, salt water, or silicon.",
    "The jacket on a wire is not a license to grab a conductor. Insulation has a voltage limit. EL-L01-M04 states the body hazard. This lesson only names materials.",
    "Saying insulators contain no charge. Saying semiconductors are just weak conductors and stopping there. Assuming household plastic survives any voltage because it survived 12 V.",
    "Sort these at ordinary low voltage: copper wire, conductor; dry glass rod, insulator; aluminum bus bar, conductor; rubber glove rated for the voltage, insulator. Silicon is left for a later level.",
    "No lab. When the ohm lab asks for resistance, a conductor is the small-resistance path and an insulator is the huge-resistance path.",
    "You meet this every time a cable has a copper core and a plastic jacket, and every time a connector's plastic body keeps two pins apart.",
    "Conductors give charge a path. Insulators refuse that path until they break down. Semiconductors are a later topic, not a third word for plastic.",
    "This completes the charge module. EL-L01-M02-L01, resistance, needs the voltage lesson more directly. The safety module can already use current.",
    "Retrieval: at ordinary voltage, does dry plastic around a wire carry the lamp current?",
  ],
  conceptual: [
    {
      stem: "At a few volts, which material is the conductor?",
      correct: "Copper.",
      correctWhy: "Metals used for wire carry current easily at ordinary voltage.",
      wrong: [
        W("Dry polyethylene jacket.", "That jacket is there to stop current, not to carry it."),
        W("A rubber glove.", "The glove is an insulator when it is used within its rating."),
        W("Dry air in a small gap.", "Dry air insulates until it breaks down."),
      ],
      explanation: "Copper is the conductor in this set.",
    },
    {
      stem: "An insulator fails at a high enough voltage. That event is",
      correct: "breakdown. The insulator did not become a metal by definition.",
      correctWhy: "The path appears because the material could not hold the voltage, not because its name changed.",
      wrong: [
        W("Ohm's law starting to work.", "Ohm's law is the next module. Breakdown is a failure of insulation."),
        W("current becoming voltage.", "The quantities do not swap names."),
        W("proof that the object never had charge.", "Breakdown is about a path forming, not about charge vanishing."),
      ],
      explanation: "Insulation has a limit. Past that limit it breaks down.",
    },
    {
      stem: "What does this lesson refuse to teach?",
      correct: "How a semiconductor diode conducts one way.",
      correctWhy: "Silicon devices are later. This lesson only says they are not plain wires or plain jackets.",
      wrong: [
        W("That copper carries current.", "That is the lesson."),
        W("That plastic is used as a jacket.", "That is the lesson."),
        W("That air can spark.", "The lesson names breakdown, including air."),
      ],
      explanation: "Diodes and transistor physics are not this level.",
    },
  ],
  graded: [
    {
      stem: "A lamp lights through a strip of aluminum and stays dark through a dry glass rod, from the same battery. The best statement is",
      correct: "Aluminum is acting as a conductor and dry glass as an insulator at this voltage.",
      correctWhy: "The path, not a different coulomb, explains the lamp.",
      wrong: [
        W("The battery changed its voltage when the glass was connected.", "The lesson's comparison holds the source fixed."),
        W("Glass stores amperes and aluminum stores volts.", "Materials are being sorted by whether they provide a path."),
        W("Aluminum is a semiconductor because it is shiny.", "Shiny is not the definition, and aluminum wire is a conductor."),
      ],
      explanation: "Same source, different path. The metal conducts. The dry glass does not.",
    },
    {
      stem: "Why can a damp salty rope be a bad insulator?",
      correct: "The water and dissolved ions provide a path that dry fiber did not.",
      correctWhy: "Condition changes the path. The name on the material does not freeze the behavior.",
      wrong: [
        W("Salt removes all charge from the universe.", "Charge is not deleted."),
        W("Water has no molecules.", "Water is why the path appeared."),
        W("Dampness converts current into voltage.", "The quantities are not renamed by moisture."),
      ],
      explanation: "Moisture and ions can turn an intended insulator into a conductor.",
    },
    {
      stem: "A student says insulators contain no electrons. The correction is",
      correct: "They contain electrons that are not free to drift at ordinary voltage.",
      correctWhy: "Bound charge is still charge.",
      wrong: [
        W("Insulators are made only of neutrons.", "That is not matter as wires and plastics are made."),
        W("Electrons exist only in copper.", "Every ordinary material is full of electrons."),
        W("Insulators contain coulombs of current.", "Current is not something a material contains while sitting still."),
      ],
      explanation: "Insulation is about mobility of charge, not about the absence of charge.",
    },
    {
      stem: "Which job is the plastic jacket doing?",
      correct: "Keeping the copper path from touching a neighboring copper path.",
      correctWhy: "The jacket is insulation between conductors.",
      wrong: [
        W("Carrying the lamp current so the copper can stay cool.", "The copper carries the current."),
        W("Setting the battery voltage.", "Voltage is set by the source, not by the jacket color."),
        W("Measuring the current.", "A jacket is not a meter."),
      ],
      explanation: "The jacket separates conductors.",
    },
    {
      stem: "Graphite in a pencil mark can conduct a little. What should you not conclude?",
      correct: "That every black non-metal is an insulator.",
      correctWhy: "Carbon materials are a counterexample to a lazy metal-only rule.",
      wrong: [
        W("That copper still conducts.", "Copper does."),
        W("That you should look at the path, not only the color.", "That is the right habit."),
        W("That breakdown is still possible in air.", "Sparks still happen."),
      ],
      explanation: "Conductor versus insulator is a behavior, not a color.",
    },
    {
      stem: "Silicon is introduced in this lesson as",
      correct: "a material this level will not treat as a simple wire or a simple jacket.",
      correctWhy: "The lesson draws a boundary on purpose.",
      wrong: [
        W("a perfect insulator at every voltage.", "That is the claim the lesson refuses."),
        W("identical to copper.", "The lesson separates them."),
        W("a unit of current.", "Silicon is a material, not an ampere."),
      ],
      explanation: "Semiconductors are named and postponed.",
    },
  ],
  retrieval: [
    "At a few volts, which carries the current in a normal cable: the copper core or the dry plastic jacket?",
    "The copper core.",
    "The core is the conductor. The jacket is the insulator.",
    [
      W("The plastic jacket.", "The jacket is there to prevent that."),
      W("Both equally.", "They are not equal paths."),
      W("Neither. Cables carry voltage instead of current.", "A working cable carries current in the conductor."),
    ],
    "Current uses the conductor. The jacket separates conductors.",
  ],
});

export const EL_LEVEL1_LESSONS: ElLesson[] = lessons;
export const EL_LEVEL1_QUESTIONS: ElQuestion[] = questions;

export const EL_LABS: ElLab[] = [
  {
    id: "EL-LAB-OHM",
    slug: "ohm",
    title: "Ohm's law bench",
    component: "OhmLab",
    description:
      "Given a current and a resistance, enter the voltage and the power. The checker uses V = IR and P = I²R.",
    solution: "V = I R. P = I² R. A zero resistance is rejected as a short, not returned as an infinite current.",
    estimatedMinutes: 15,
  },
  {
    id: "EL-LAB-SERIES-PARALLEL",
    slug: "series-parallel",
    title: "Series-parallel reduction",
    component: "SeriesParallelLab",
    description:
      "Combine two series resistors, then find the voltage across the lower resistor of a divider.",
    solution:
      "Series resistances add. In a divider, V_bottom = V_source × R_bottom / (R_top + R_bottom).",
    estimatedMinutes: 15,
  },
  {
    id: "EL-LAB-KCL",
    slug: "two-loop",
    title: "Two-loop currents",
    component: "KclLab",
    description:
      "A 10 V source, a 4 Ω resistor, a shared 2 Ω resistor, and a 6 Ω return with no second source. Enter both mesh currents.",
    solution:
      "Clockwise meshes: (4+2) I1 − 2 I2 = 10 and −2 I1 + (6+2) I2 = 0. I1 = 80/44 A and I2 = 20/44 A.",
    estimatedMinutes: 20,
  },
];
