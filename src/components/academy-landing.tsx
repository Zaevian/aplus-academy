"use client";

import Link from "next/link";
import { ACADEMIES } from "@/academies/registry";
import { useAcademy } from "@/components/academy-provider";
import { DOMAINS } from "@/content/catalog";
import { ELECTRICAL_LABS, ELECTRICAL_LESSONS } from "@/content/electrical";
import { getLabs, getLessons } from "@/content/registry";

export function AcademyLanding() {
  const { ready, progress, electricalProgress } = useAcademy();
  const lessons = getLessons();
  const labs = getLabs();
  const domains = DOMAINS.filter((domain) => domain.core !== "FND");
  const done = progress?.completedLessons.length ?? 0;

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 py-10">
      <header className="space-y-2">
        <p className="text-xs tracking-wide text-muted-foreground uppercase">Academy</p>
        <h1 className="text-3xl font-semibold tracking-tight">Academy</h1>
        <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
          One place for several self-study academies. Progress stays in this browser.
          Scores inside an academy are that academy&apos;s own measures.
        </p>
      </header>
      <ul className="grid gap-4 md:grid-cols-2">
        {ACADEMIES.map((academy) => {
          const open = academy.status === "open" && academy.href;
          const body = (
            <>
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-lg font-semibold">{academy.name}</h2>
                {academy.status === "in-development" ? (
                  <span className="rounded-full border px-2 py-0.5 text-xs">In development</span>
                ) : null}
              </div>
              <p className="text-sm leading-6 text-muted-foreground">{academy.description}</p>
              <p className="text-sm">Difficulty: {academy.difficulty}</p>
              {academy.id === "a-plus" ? (
                <p className="text-sm">
                  Curriculum: {domains.length} exam domains, {lessons.length} lessons, {labs.length} labs.
                </p>
              ) : (
                <p className="text-sm">
                  Curriculum: {ELECTRICAL_LESSONS.length} published lessons, {ELECTRICAL_LABS.length} labs. AC is not published. Rank 2 is not awarded.
                </p>
              )}
              <p className="text-sm">
                Your progress:{" "}
                {!ready
                  ? "Loading…"
                  : academy.id === "a-plus"
                    ? `${done} of ${lessons.length} lessons complete`
                    : `${electricalProgress?.completedLessons.length ?? 0} of ${ELECTRICAL_LESSONS.length} lessons complete`}
              </p>
            </>
          );
          return (
            <li key={academy.id}>
              {open ? (
                <Link
                  href={academy.href!}
                  className="flex h-full flex-col gap-3 rounded-xl border p-5 hover:bg-muted/40"
                >
                  {body}
                </Link>
              ) : (
                <article className="flex h-full flex-col gap-3 rounded-xl border border-dashed p-5">
                  {body}
                </article>
              )}
            </li>
          );
        })}
      </ul>
    </main>
  );
}
