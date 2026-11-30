import { ELECTRICAL_LESSONS } from "@/content/electrical";

export type EncyclopediaEntry = {
  conceptId: string;
  lessonId: string;
  lessonTitle: string;
  href: string;
  definition: string;
};

/** One entry per published concept, using the lesson's own definitions part. */
export function encyclopediaEntries(): EncyclopediaEntry[] {
  const entries: EncyclopediaEntry[] = [];
  for (const lesson of ELECTRICAL_LESSONS) {
    const definitions = lesson.parts.find((part) => part.kind === "prose" && part.id.endsWith("-p05"));
    const body = definitions && definitions.kind === "prose" ? definitions.body : lesson.title;
    for (const conceptId of lesson.conceptIds) {
      entries.push({
        conceptId,
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        href: `/electrical/lessons/${lesson.slug}`,
        definition: body,
      });
    }
  }
  return entries;
}
