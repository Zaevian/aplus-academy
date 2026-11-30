import Link from "next/link";
import { ELECTRICAL_LESSONS, electricalLessonHref } from "@/content/electrical";

const NOTES = [
  "The algebra on-ramp, EL-L03-M01-L01, opens from the Level 1 resistance lesson. Level 2 is not required.",
  "The first AC lesson, EL-L02-M04-L01, waits on the RL transient and on complex multiplication, EL-L03-M03-L02.",
  "Instrument transformers, EL-L04-M04-L01, wait on meter placement and on referred impedance. They are not a prerequisite of the Level 4 capstone.",
  "Rank 8 waits on both EL-L08-M06-L01 and EL-L09-M06-L01. The prep center is not a prerequisite of either capstone.",
  "Rank 9 waits on the Level 10, 11, 12, and 13 capstones and on the feeder, vehicle, and fault labs. The vehicle capstone does not award it alone.",
  "Rank 10 waits on EL-L14-M05-L01, EL-L14-M05-L02, and EL-LAB-CITY. The sandbox does not recommend a substation, and the prep center is not a prerequisite.",
];

export default function KnowledgeTreePage() {
  const modules = [...new Map(ELECTRICAL_LESSONS.map((lesson) => [lesson.moduleId, lesson.moduleTitle]))];
  return (
    <main className="mx-auto max-w-3xl space-y-6 px-4 py-8">
      <header className="space-y-2">
        <p className="text-sm">
          <Link className="underline" href="/electrical">Back to Electrical Academy</Link>
        </p>
        <h1 className="text-2xl font-semibold">Knowledge tree</h1>
        <p className="text-sm leading-6 text-muted-foreground">
          Each published lesson lists the lessons that must be complete before it opens. Level
          numbers are not a total order.
        </p>
      </header>
      <ul className="space-y-2 text-sm leading-6">
        {NOTES.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
      {modules.map(([moduleId, title]) => (
        <section key={moduleId} className="space-y-2">
          <h2 className="font-semibold">{title}</h2>
          <ul className="space-y-2 text-sm">
            {ELECTRICAL_LESSONS.filter((lesson) => lesson.moduleId === moduleId).map((lesson) => (
              <li key={lesson.id} className="rounded-lg border p-3">
                <Link className="font-medium underline" href={electricalLessonHref(lesson)}>{lesson.title}</Link>
                <p className="text-muted-foreground">
                  {lesson.prerequisites.length === 0
                    ? "No prerequisite."
                    : `Requires ${lesson.prerequisites.join(", ")}.`}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
