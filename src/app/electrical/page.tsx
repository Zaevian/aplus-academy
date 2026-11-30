"use client";

import Link from "next/link";
import { ELECTRICAL_LABS, ELECTRICAL_LESSONS, electricalLessonHref } from "@/content/electrical";
import { useAcademy } from "@/components/academy-provider";
import {
  electricalAdvancedLearner,
  electricalEngineeringStudent,
  electricalPowerSystemsSpecialist,
  electricalFundamentals,
  electricalNovice,
  electricalPowerSpecialist,
  electricalSeniorEngineering,
  electricalSystemsMastery,
  electricalSystemsTechnician,
  electricalTechnician,
  lessonUnlocked,
} from "@/lib/electrical-progress";

export default function ElectricalHome() {
  const { electricalProgress } = useAcademy();
  const done = electricalProgress?.completedLessons ?? [];
  const labs = electricalProgress?.completedLabs ?? [];
  const modules = [...new Map(ELECTRICAL_LESSONS.map((lesson) => [lesson.moduleId, lesson.moduleTitle]))];
  return (
    <main className="mx-auto max-w-3xl space-y-8 px-4 py-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold">Electrical Academy</h1>
        <p className="text-sm leading-6 text-muted-foreground">
          Level 1 is electricity basics. Level 2 includes DC circuits, AC steady state, and the
          Level 2 capstone. Level 3 is the published mathematics. Level 4 teaches meters and waveforms. Level 5 teaches generation.           Level 6 teaches machines. Level 7 teaches short lines, per-unit, and utility
          arrangement. The NESC lesson is not a lineworker or operator qualification. Level 8
          teaches cells and storage jobs. Level 9 teaches rectifiers, converters, inverters, and
          a photovoltaic curve. Rank 8 waits on both capstones. The prep center does not gate it.
          Level 10 teaches building electrical as code literacy. Its capstone does not award Rank 9
          and does not qualify the learner to install or to classify a hazardous location. Level 11
          teaches vehicle power, charging as watts and amperes, and feeder current. It is not an
          automotive or installer credential. Level 12 teaches symmetrical components, a bolted
          fault, a steady power angle, and protection comparisons. Its capstone does not award Rank 9
          by itself and is not a relay-technician credential. Level 13 is the generalist breadth.
          Rank 9, Senior Engineering Knowledge, is recorded only when the Level 10, 11, 12, and 13
          capstones are complete and the feeder, vehicle, and fault labs are solved. Level 14 is
          judgment, economics, and the city sandbox. Rank 10, Electrical Systems Mastery, waits on
          the city-plan lesson, the written defense, and the city lab. It is not a PE and not a
          senior job title. The prep center does not gate it.{" "}
          {ELECTRICAL_LESSONS.length} lessons and {ELECTRICAL_LABS.length} labs are published.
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
        {electricalFundamentals(done) ? (
          <p className="rounded-md border p-3 text-sm">
            Internal achievement rank: Electrical Fundamentals Student. Not a job title, license, or certification.
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            The Level 2 capstone, passed without a hinted attempt, records the internal rank
            Electrical Fundamentals Student. That rank is not a job title, license, or certification.
          </p>
        )}
        {electricalSystemsMastery(done, labs) ? (
          <p className="rounded-md border p-3 text-sm">
            Internal achievement rank: Electrical Systems Mastery. Not a job title, license, or certification. Not a PE and not a senior job title.
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            Rank 10, Electrical Systems Mastery, waits on the city-plan lesson, the written defense,
            and the city lab. The sandbox number alone does not award it. Prep is not required.
            That rank is not a PE and not a senior job title.
          </p>
        )}
        {electricalSeniorEngineering(done, labs) ? (
          <p className="rounded-md border p-3 text-sm">
            Internal achievement rank: Senior Engineering Knowledge. Not a job title, license, or certification.
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            Rank 9, Senior Engineering Knowledge, waits on the Level 10, 11, 12, and 13 capstones
            and on the feeder, vehicle, and fault labs. The vehicle capstone does not award it.
            That rank is not a job title, license, or certification.
          </p>
        )}
        {electricalPowerSystemsSpecialist(done) ? (
          <p className="rounded-md border p-3 text-sm">
            Internal achievement rank: Power Systems Engineering Specialist. Not a job title, license, or certification.
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            Clean passes of the storage capstone and the converter capstone record the internal rank
            Power Systems Engineering Specialist. That rank is not a job title, license, or certification,
            and it is not a NABCEP credential or a license to install. The prep center is not required.
          </p>
        )}
        {electricalAdvancedLearner(done) ? (
          <p className="rounded-md border p-3 text-sm">
            Internal achievement rank: Advanced Engineering Learner. Not a job title, license, or certification.
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            The Level 7 capstone, passed without a hinted attempt, records the internal rank
            Advanced Engineering Learner. That rank is not a job title, license, or certification,
            and it is not a lineworker or operator qualification.
          </p>
        )}
        {electricalEngineeringStudent(done) ? (
          <p className="rounded-md border p-3 text-sm">
            Internal achievement rank: Electrical Engineering Student. Not a job title, license, or certification.
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            The Level 6 capstone, passed without a hinted attempt, records the internal rank
            Electrical Engineering Student. That rank is not a job title, license, or certification,
            and it is not permission to open a current-transformer secondary.
          </p>
        )}
        {electricalPowerSpecialist(done) ? (
          <p className="rounded-md border p-3 text-sm">
            Internal achievement rank: Power Systems Specialist. Not a job title, license, or certification.
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            The Level 5 capstone, passed without a hinted attempt, records the internal rank
            Power Systems Specialist. That rank is not a job title, license, or certification,
            and it is not a NABCEP credential or a dispatch license.
          </p>
        )}
        {electricalSystemsTechnician(done) ? (
          <p className="rounded-md border p-3 text-sm">
            Internal achievement rank: Electrical Systems Technician. Not a job title, license, or certification.
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            The Level 4 capstone, passed without a hinted attempt, records the internal rank
            Electrical Systems Technician. That rank is not a job title, license, or certification,
            and it is not permission to open equipment.
          </p>
        )}
        {electricalTechnician(done) ? (
          <p className="rounded-md border p-3 text-sm">
            Internal achievement rank: Electronics Technician. Not a job title, license, or certification.
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            The Level 3 capstone, passed without a hinted attempt, records the internal rank
            Electronics Technician. That rank is not a job title, license, or certification.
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
          The formula library lists only relations whose lessons are published. Per-unit is not published.
        </p>
      </section>
    </main>
  );
}
