export type ObjectiveAlignment = {
  academyId: "electrical";
  objectiveId: string;
  program:
    | "nabcep-pva"
    | "nabcep-esip"
    | "ceta"
    | "ncees-fe-electrical-computer"
    | "ncees-pe-power";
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
const CETA = "https://www.etai.org/electronics.html";
const FE = "https://ncees.org/exams/fe-exam/";
const PE = "https://ncees.org/exams/pe-exam/electrical-and-computer/";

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
  {
    id: "PREP-CETA-01",
    academyId: "electrical",
    objectiveId: "EL-L13-M09-O01",
    program: "ceta",
    programObjective: "CETa categories 5, 7, 16, 18, 19, and 20 are prep outlines, not academic modules",
    relationship: "prep-item",
    specificationUrl: CETA,
    lessonId: "EL-L13-M09-L01",
    stem: "How does this academy treat soldering, cabling, audio and video, deep radio plant work, telecommunications plant, and shop procedure?",
    choices: [
      "They are prep-center outlines. They are not academic modules and they do not authorize live shop work.",
      "They are Level 13 lessons with a joint you should solder.",
      "Passing this item earns CETa.",
      "They replace the electrical safety lesson.",
    ],
    correct: "a",
    explanation: "The map keeps those CETa categories out of the academic spine. This item is original and does not confer CETa.",
  },
  {
    id: "PREP-FE-01",
    academyId: "electrical",
    objectiveId: "EL-L14-M02-O01",
    program: "ncees-fe-electrical-computer",
    programObjective: "FE Engineering Economics: present worth. Original arithmetic, not an NCEES item",
    relationship: "prep-item",
    specificationUrl: FE,
    lessonId: "EL-L14-M02-L01",
    stem: "Using this course's teaching rate, what is the present worth of 121 due in two years at 10 percent per year?",
    choices: [
      "100. This item is original. It is not a copy of an NCEES question.",
      "121, because time does not change money in this model.",
      "133, the amount grown forward two years.",
      "A passing FE score.",
    ],
    correct: "a",
    explanation: "121 / 1.21 = 100. The public FE page is cited. The item is not an NCEES question, and it does not confer EIT status.",
  },
  {
    id: "PREP-FE-02",
    academyId: "electrical",
    objectiveId: "EL-L13-M08-O01",
    program: "ncees-fe-electrical-computer",
    programObjective: "FE area 14 computer networks: study them in A+ Academy",
    relationship: "prep-item",
    specificationUrl: FE,
    lessonId: "EL-L13-M08-L02",
    stem: "Where does this academy send a learner who needs the computer-network topics on the FE Electrical and Computer specification?",
    choices: [
      "A+ Academy. Electrical Level 13 does not clone that networking course.",
      "A second networking course written inside Level 14.",
      "An NCEES item reproduced here.",
      "The city sandbox.",
    ],
    correct: "a",
    explanation: "Area 14 stays in A+ Academy. This item is original and cites the public FE exam page.",
  },
  {
    id: "PREP-PE-01",
    academyId: "electrical",
    objectiveId: "EL-L14-M04-O01",
    program: "ncees-pe-power",
    programObjective: "PE Power: open the named standard. Original item, not an NCEES question",
    relationship: "prep-item",
    specificationUrl: PE,
    lessonId: "EL-L14-M04-L01",
    stem: "The public PE Electrical and Computer Power specification names NFPA 70-2020. What does this academy tell the learner to do with that edition?",
    choices: [
      "Treat 2020 as the edition named on the specification, and open the edition a jurisdiction has adopted, which can differ. This item is not an NCEES question.",
      "Assume every city adopted 2020 and design from memory.",
      "Use NFPA 70E as the installation code.",
      "Skip the standard because Rank 10 replaces it.",
    ],
    correct: "a",
    explanation: "The specification names NFPA 70-2020. Adoption is local. The item is original and does not confer a PE.",
  },
  {
    id: "PREP-PE-02",
    academyId: "electrical",
    objectiveId: "EL-L14-M02-O01",
    program: "ncees-pe-power",
    programObjective: "PE engineering economics: compare lives with annual worth. Original arithmetic",
    relationship: "prep-item",
    specificationUrl: PE,
    lessonId: "EL-L14-M02-L02",
    stem: "At a teaching rate of 10 percent and with no salvage, how do 100 over 2 years and 180 over 4 years compare?",
    choices: [
      "The 180 design has the lower annual worth. The smaller invoice is not automatically the better design. This item is original.",
      "Always pick 100 because it costs less today.",
      "The annual worths are equal.",
      "The comparison awards a PE.",
    ],
    correct: "a",
    explanation: "Annual worth of 100 over 2 years is about 57.62. Annual worth of 180 over 4 years is lower. The item is not an NCEES question.",
  },
];
