"use client";

import Link from "next/link";
import { ELECTRICAL_LABS, ELECTRICAL_LESSONS, electricalLessonHref } from "@/content/electrical";
import { useAcademy } from "@/components/academy-provider";
import { electricalNovice, electricalTechnician, lessonUnlocked } from "@/lib/electrical-progress";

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
          equivalents, and first-order transients. Level 3 adds the algebra on-ramp, vectors,
          complex numbers, the RC derivative, fields, and a first look at samples. The algebra
          on-ramp opens from the resistance lesson without Level 2. AC lessons are not published,
          and Rank 2 is not awarded. {ELECTRICAL_LESSONS.length} lessons and {ELECTRICAL_LABS.length}{" "}
          labs are published.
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
        {electricalTechnician(done) ? (
          <p className="rounded-md border p-3 text-sm">
            Internal achievement rank: Electronics Technician. Not a job title, license, or certification.
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            The Level 3 capstone, passed without a hinted attempt, records the internal rank
            Electronics Technician. Rank 2 stays locked until the unpublished Level 2 capstone.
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
        <h2 className="font-semibold">Labs, formulas, and unit tools</h2>
        <p className="text-sm">
          <Link className="underline" href="/electrical/formulas">Formula library</Link>
          {" · "}
          <Link className="underline" href="/electrical/tools">Unit tools</Link>
        </p>
        <ul className="space-y-2 text-sm">
          {ELECTRICAL_LABS.map((lab) => (
            <li key={lab.id}>
              <Link className="underline" href={`/electrical/labs/${lab.slug}`}>{lab.title}</Link>
            </li>
          ))}
        </ul>
        <p className="text-sm leading-6 text-muted-foreground">
          The formula library lists only relations whose lessons are published. RMS and per-unit
          tools are not published.
        </p>
      </section>
    </main>
  );
}
