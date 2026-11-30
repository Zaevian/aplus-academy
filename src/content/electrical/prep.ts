export type ObjectiveAlignment = {
  academyId: "electrical";
  objectiveId: string;
  program: "nabcep-pva" | "nabcep-esip";
  programObjective: string;
  relationship: "prep-item";
  specificationUrl: string;
};

export type PrepItem = ObjectiveAlignment & {
  id: string;
  stem: string;
  choices: [string, string, string, string];
  correct: "a";
  explanation: string;
  lessonId: string;
};

const PVA = "https://www.nabcep.org/certifications/nabcep-associate-program/";
const ESIP = "https://www.nabcep.org/certifications/energy-storage-installation-professional-esip/";

/**
 * Original study items for published lessons. These are not copies of live exam questions.
 * The academic rank functions do not read this module.
 */
export const PREP_ITEMS: readonly PrepItem[] = [
  {
    id: "PREP-PVA-01",
    academyId: "electrical",
    objectiveId: "EL-L09-M05-O01",
    program: "nabcep-pva",
    programObjective: "PVA associate program: the credential is knowledge, not a license to install",
    relationship: "prep-item",
    specificationUrl: PVA,
    lessonId: "EL-L09-M05-L03",
    stem: "How should a learner describe the NABCEP PV Associate credential after reading the public associate page?",
    choices: [
      "A voluntary knowledge credential. It is not a license to install and not a permit.",
      "A state electrical license that authorizes rooftop work.",
      "The same credential as PV Installation Professional.",
      "An internal academy rank that replaces the converter capstone.",
    ],
    correct: "a",
    explanation: "The associate page describes a voluntary knowledge credential. This academy does not treat it as a license to install.",
  },
  {
    id: "PREP-PVA-02",
    academyId: "electrical",
    objectiveId: "EL-L09-M05-O01",
    program: "nabcep-pva",
    programObjective: "PVA Domain II: inverter placement relative to the modules",
    relationship: "prep-item",
    specificationUrl: PVA,
    lessonId: "EL-L09-M05-L03",
    stem: "Shade covers one module in an array that shares a single tracker. Which statement matches the topology lesson?",
    choices: [
      "A shared tracker sees a mixed curve, so one shaded module can pull the search off the unshaded modules.",
      "A microinverter and a central inverter always track the same single module.",
      "Rapid shutdown is performed by typing a voltage into this item.",
      "The academic rank requires a passing score on this item.",
    ],
    correct: "a",
    explanation: "Shared tracking mixes modules. Rapid shutdown stays a code topic to look up, and the rank does not read this item.",
  },
  {
    id: "PREP-PVA-03",
    academyId: "electrical",
    objectiveId: "EL-L05-M03-O01",
    program: "nabcep-pva",
    programObjective: "PVA Domain II: photovoltaic effect as a current with a voltage limit",
    relationship: "prep-item",
    specificationUrl: PVA,
    lessonId: "EL-L05-M03-L01",
    stem: "Which model of a cell is the one this academy already published for generation?",
    choices: [
      "A current source with a voltage limit, not a finished array layout.",
      "A manufacturer wattage that replaces the current-source lesson.",
      "A license to interconnect.",
      "A six-pulse rectifier average.",
    ],
    correct: "a",
    explanation: "The generation lesson is a current source with a voltage limit. The later diode curve is a different published model, and neither is an installation license.",
  },
  {
    id: "PREP-ESIP-01",
    academyId: "electrical",
    objectiveId: "EL-L08-M01-O01",
    program: "nabcep-esip",
    programObjective: "ESIP Domain 1: C-rate is not the same number as capacity",
    relationship: "prep-item",
    specificationUrl: ESIP,
    lessonId: "EL-L08-M01-L02",
    stem: "A 100 Ah cell discharges at 20 A. Which pair matches the capacity lesson?",
    choices: [
      "The rate is 0.2C, and the capacity is still 100 Ah.",
      "The capacity becomes 0.2 Ah because the rate replaced it.",
      "20 A for any duration is 1C.",
      "Passing this item licenses the learner to install the battery.",
    ],
    correct: "a",
    explanation: "C-rate is current divided by ampere-hour capacity. ESIP is a voluntary certification, not a license to install.",
  },
  {
    id: "PREP-ESIP-02",
    academyId: "electrical",
    objectiveId: "EL-L08-M05-O01",
    program: "nabcep-esip",
    programObjective: "ESIP Domain 1: temperature and thermal runaway as a mechanism",
    relationship: "prep-item",
    specificationUrl: ESIP,
    lessonId: "EL-L08-M05-L01",
    stem: "What does this academy claim about thermal runaway?",
    choices: [
      "It is a heat-driven feedback. The lesson does not open a pack and does not give an onset temperature.",
      "It begins at a temperature this page measured on a brand.",
      "Opening the pack is the way to finish the lesson.",
      "The storage capstone is withheld until this prep item is answered.",
    ],
    correct: "a",
    explanation: "The mechanism is taught. No pack is opened, and the capstone does not wait on this item.",
  },
  {
    id: "PREP-ESIP-03",
    academyId: "electrical",
    objectiveId: "EL-L08-M04-O01",
    program: "nabcep-esip",
    programObjective: "ESIP installation tasks cite standards the learner looks up; NFPA 855 is not shipped here",
    relationship: "prep-item",
    specificationUrl: ESIP,
    lessonId: "EL-L08-M04-L01",
    stem: "A prep note mentions NFPA 855 next to a storage installation task. What should the learner do with that citation?",
    choices: [
      "Treat it as a standard to open. This academy does not ship the standard and does not claim the adopted edition.",
      "Memorize an article number from this item and install from it.",
      "Treat the citation as a license from the authority having jurisdiction.",
      "Skip the storage lessons, because the standard replaces the watt-hour arithmetic.",
    ],
    correct: "a",
    explanation: "The curriculum map tells the prep center to teach the learner to look the standard up. The academic energy arithmetic stays in the lesson.",
  },
];
