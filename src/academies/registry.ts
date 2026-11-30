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
      "From no knowledge of electricity through advanced, multidisciplinary electrical engineering: circuits, machines, power systems, and the judgment to know which model applies. Level 1 is not published yet.",
    difficulty: "No prior study through senior-level theory",
    href: null,
    status: "in-development",
  },
];

export function getAcademy(id: AcademyId): AcademyDefinition {
  const academy = ACADEMIES.find((entry) => entry.id === id);
  if (!academy) throw new Error(`Unknown academy ${id}`);
  return academy;
}
