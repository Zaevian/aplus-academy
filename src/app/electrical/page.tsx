"use client";

import Link from "next/link";
import { ELECTRICAL_LABS, ELECTRICAL_LESSONS, electricalLessonHref } from "@/content/electrical";
import { useAcademy } from "@/components/academy-provider";
import { electricalNovice, lessonUnlocked } from "@/lib/electrical-progress";

export default function ElectricalHome() {
  const { electricalProgress } = useAcademy();
  const done = electricalProgress?.completedLessons ?? [];
  const modules = [...new Map(ELECTRICAL_LESSONS.map((lesson) => [lesson.moduleId, lesson.moduleTitle]))];
  return (
    <main className="mx-auto max-w-3xl space-y-8 px-4 py-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold">Electrical Academy</h1>
        <p className="text-sm leading-6 text-muted-foreground">
          Level 1 is electricity basics. The DC slice of Level 2 adds Kirchhoff&apos;s laws,
          equivalents, and first-order transients. AC lessons are not published, and Rank 2 is not
          awarded. {ELECTRICAL_LESSONS.length} lessons and {ELECTRICAL_LABS.length} labs are published.
        </p>
        {electricalNovice(done) ? (
          <p className="rounded-md border p-3 text-sm">
            Internal achievement rank: Electrical Novice. Not a job title, license, or certification.
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            The Level 1 capstone, passed without a hinted attempt, records the internal rank
            Electrical Novice. That rank is not a job title, license, or certification.
          </p>
        )}
      </header>
      {modules.map(([moduleId, title]) => (
        <section key={moduleId} className="space-y-2">
          <h2 className="font-semibold">{title}</h2>
          <ul className="space-y-2">
            {ELECTRICAL_LESSONS.filter((lesson) => lesson.moduleId === moduleId).map((lesson) => {
              const open = lessonUnlocked(lesson.id, done);
              const finished = done.includes(lesson.id);
              return (
                <li key={lesson.id} className="rounded-lg border p-3 text-sm">
                  {open ? (
                    <Link className="font-medium underline" href={electricalLessonHref(lesson)}>
                      {lesson.title}
                    </Link>
                  ) : (
                    <span className="font-medium">{lesson.title}</span>
                  )}
                  <p className="text-muted-foreground">
                    {finished ? "Complete" : open ? "Open" : `Locked until ${lesson.prerequisites.join(", ")}`}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      <section className="space-y-2">
        <h2 className="font-semibold">Labs and formulas</h2>
        <ul className="space-y-2 text-sm">
          {ELECTRICAL_LABS.map((lab) => (
            <li key={lab.id}>
              <Link className="underline" href={`/electrical/labs/${lab.slug}`}>{lab.title}</Link>
            </li>
          ))}
        </ul>
        <p className="text-sm leading-6">
          V = I R. P = I² R. Series resistances add. V_bottom = V_source × R_bottom / (R_top + R_bottom).
          Two clockwise meshes sharing r3: (r1 + r3) I1 − r3 I2 = v1 and −r3 I1 + (r2 + r3) I2 = v2.
        </p>
      </section>
    </main>
  );
}
