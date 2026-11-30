export type AcademyId = "a-plus" | "electrical";

export type AcademyStatus = "open" | "in-development";

export type AcademyDefinition = {
  id: AcademyId;
  name: string;
  description: string;
  difficulty: string;
  /** Null until the academy has a published first lesson. */
  href: string | null;
  status: AcademyStatus;
};

export const ACADEMIES: readonly AcademyDefinition[] = [
  {
    id: "a-plus",
    name: "A+ Academy",
    description:
      "CompTIA A+ Core 1 (220-1201) and Core 2 (220-1202). Textbook lessons, required checks, labs, spaced review, and exam-style mocks. Scores here are this academy's own measures, not CompTIA's 100–900 scale.",
    difficulty: "Core 1 and Core 2",
    href: "/a-plus",
    status: "open",
  },
  {
    id: "electrical",
    name: "Electrical Academy",
    description:
      "Level 1 and the DC circuit slice are published: charge, Ohm's law, Kirchhoff's laws, Thévenin and Norton equivalents, and first-order RC and RL transients. AC lessons are not published. Nothing here is a license to do electrical work.",
    difficulty: "No prior study through DC transients. AC is not published.",
    href: "/electrical",
    status: "open",
  },
];

export function getAcademy(id: AcademyId): AcademyDefinition {
  const academy = ACADEMIES.find((entry) => entry.id === id);
  if (!academy) throw new Error(`Unknown academy ${id}`);
  return academy;
}
