"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { ElLesson, ElQuestion } from "@/content/electrical/model";
import { getElectricalQuestion } from "@/content/electrical";
import { useAcademy } from "@/components/academy-provider";
import { ELECTRICAL_LABS } from "@/content/electrical";
import {
  clearElectricalBlock,
  completeElectricalBlock,
  completeElectricalLesson,
  recordElectricalAnswer,
} from "@/lib/electrical-progress";
import { addNote, toggleLessonBookmark } from "@/lib/progress-actions";
import { Button } from "@/components/ui/button";

function salt(id: string): number {
  let hash = 0;
  for (const char of id) hash = (hash * 33 + char.charCodeAt(0)) >>> 0;
  return hash;
}

function orderedChoices(question: ElQuestion) {
  return [...question.choices].sort(
    (a, b) => ((salt(question.id) ^ salt(a.id)) - (salt(question.id) ^ salt(b.id))),
  );
}

function visibleCount(parts: ElLesson["parts"], completed: Set<string>): number {
  const conceptual = parts.find((part) => part.kind === "check" && part.role === "conceptual");
  const graded = parts.find((part) => part.kind === "check" && part.role === "graded");
  if (!conceptual || !completed.has(conceptual.id)) return 13;
  if (!graded || !completed.has(graded.id)) return 17;
  return parts.length;
}

export function ElectricalLessonView({ lesson }: { lesson: ElLesson }) {
  const { electricalProgress, bookmarks } = useAcademy();
  const completed = useMemo(
    () => new Set(electricalProgress?.completedBlocks ?? []),
    [electricalProgress],
  );
  const [noteBody, setNoteBody] = useState("");
  const lessonsDone = electricalProgress?.completedLessons ?? [];
  const bookmarked = bookmarks.some(
    (bookmark) =>
      bookmark.targetType === "lesson" &&
      bookmark.targetId === lesson.id &&
      (bookmark.academyId ?? "a-plus") === "electrical",
  );
  const locked = lesson.prerequisites.some((id) => !lessonsDone.includes(id));
  const count = visibleCount(lesson.parts, completed);

  if (locked) {
    return (
      <article className="mx-auto max-w-3xl space-y-4 px-4 py-8">
        <h1 className="text-2xl font-semibold">{lesson.title}</h1>
        <p className="text-sm text-muted-foreground">
          Finish the prerequisite lessons before this one. Required: {lesson.prerequisites.join(", ")}.
        </p>
        <Link className="underline" href="/electrical">Back to the knowledge tree</Link>
      </article>
    );
  }

  return (
    <article className="mx-auto max-w-3xl space-y-8 px-4 py-8">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">
          {lesson.moduleTitle} · {lesson.estimatedMinutes} min
        </p>
        <h1 className="text-2xl font-semibold">{lesson.title}</h1>
        <p className="text-sm text-muted-foreground">
          Parts 1–12 are open. The conceptual check unlocks the calculations. The graded check
          counts toward completion only when every item is right on the first try.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button
            variant={bookmarked ? "default" : "outline"}
            size="sm"
            className="min-h-11"
            onClick={() => void toggleLessonBookmark(lesson.id, lesson.title, "electrical")}
          >
            {bookmarked ? "Bookmarked" : "Bookmark"}
          </Button>
          <Link className="self-center text-sm underline" href="/electrical/notes">Notes</Link>
        </div>
        <form
          className="flex flex-col gap-2 sm:flex-row"
          onSubmit={(event) => {
            event.preventDefault();
            if (!noteBody.trim()) return;
            void addNote("lesson", lesson.id, noteBody, "electrical");
            setNoteBody("");
          }}
        >
          <textarea
            className="min-h-11 flex-1 rounded-md border bg-background px-3 py-2 text-sm"
            placeholder="Write a note about this lesson. It stays on this device."
            value={noteBody}
            onChange={(event) => setNoteBody(event.target.value)}
          />
          <Button type="submit" size="sm" className="min-h-11" disabled={!noteBody.trim()}>
            Save note
          </Button>
        </form>
      </header>
      {lesson.parts.slice(0, count).map((part) => {
        if (part.kind === "prose" || part.kind === "lab") {
          return (
            <section key={part.id} className="space-y-2">
              <h2 className="text-lg font-semibold">{part.title}</h2>
              <p className="text-sm leading-6">{part.body}</p>
              {part.kind === "lab" && part.labId ? (
                <Link
                  className="underline"
                  href={`/electrical/labs/${ELECTRICAL_LABS.find((lab) => lab.id === part.labId)?.slug ?? ""}`}
                >
                  Open the lab
                </Link>
              ) : null}
              {part.kind === "prose" && part.figure ? <Figure name={part.figure} /> : null}
            </section>
          );
        }
        if (part.kind === "check") {
          return (
            <CheckBlock
              key={part.id}
              blockId={part.id}
              title={part.title}
              questionIds={part.questionIds}
              graded={part.role === "graded"}
              lessonId={lesson.id}
              done={completed.has(part.id)}
              lessonComplete={lessonsDone.includes(lesson.id)}
            />
          );
        }
        return (
          <RetrievalBlock key={part.id} title={part.title} body={part.body} questionId={part.questionId} />
        );
      })}
      {count < lesson.parts.length ? (
        <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
          The next parts stay closed until you pass the check in front of them.
        </p>
      ) : null}
    </article>
  );
}

function CheckBlock({
  blockId,
  title,
  questionIds,
  graded,
  lessonId,
  done,
  lessonComplete,
}: {
  blockId: string;
  title: string;
  questionIds: string[];
  graded: boolean;
  lessonId: string;
  done: boolean;
  lessonComplete: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [clean, setClean] = useState(true);
  const question = getElectricalQuestion(questionIds[index] ?? "");
  if (done) {
    return (
      <section className="rounded-lg border p-4">
        <h2 className="font-semibold">{title}</h2>
        <p className="mt-2 text-sm">
          {graded
            ? lessonComplete
              ? "Graded check passed on a clean attempt. This lesson is complete."
              : "This attempt used an explanation, so the lesson is not complete. Reload the page after you are ready and the check will still be marked open only if it was not stored. Use Try again if you need a clean pass."
            : "Conceptual check complete. The next parts are open."}
        </p>
        {graded && !lessonComplete ? (
          <Button
            className="mt-3"
            variant="outline"
            onClick={() => {
              setIndex(0);
              setSelected(null);
              setNote(null);
              setClean(true);
              void clearElectricalBlock(blockId);
            }}
          >
            Review the items again
          </Button>
        ) : null}
      </section>
    );
  }
  if (!question) return null;
  const choices = orderedChoices(question);

  async function submit() {
    if (!selected || !question) return;
    const assisted = note !== null;
    const result = await recordElectricalAnswer({
      questionId: question.id,
      selected: [selected],
      assisted,
    });
    if (!result.correct) {
      const chosen = question.choices.find((choice) => choice.id === selected);
      setNote(chosen?.rationale ?? question.explanation);
      setClean(false);
      return;
    }
    const next = index + 1;
    if (next < questionIds.length) {
      setIndex(next);
      setSelected(null);
      setNote(null);
      return;
    }
    await completeElectricalBlock(blockId);
    if (graded && clean && !assisted) await completeElectricalLesson(lessonId);
  }

  return (
    <section className="space-y-3 rounded-lg border p-4">
      <h2 className="font-semibold">{title}</h2>
      <p className="text-xs text-muted-foreground">
        Item {index + 1} of {questionIds.length}
        {graded ? ". A wrong answer shows the reason and makes this pass assisted." : "."}
      </p>
      <p className="text-sm leading-6">{question.stem}</p>
      <ul className="space-y-2">
        {choices.map((choice) => (
          <li key={choice.id}>
            <button
              type="button"
              className={`w-full rounded-md border px-3 py-2 text-left text-sm ${selected === choice.id ? "border-primary" : ""}`}
              onClick={() => setSelected(choice.id)}
            >
              {choice.text}
            </button>
          </li>
        ))}
      </ul>
      {note ? <p className="text-sm text-muted-foreground">{note} Try again.</p> : null}
      <Button disabled={!selected} onClick={() => void submit()}>
        Check answer
      </Button>
    </section>
  );
}

function RetrievalBlock({
  title,
  body,
  questionId,
}: {
  title: string;
  body: string;
  questionId: string;
}) {
  const question = getElectricalQuestion(questionId);
  const [selected, setSelected] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  if (!question) return null;
  return (
    <section className="space-y-3 rounded-lg border p-4">
      <h2 className="font-semibold">{title}</h2>
      <p className="text-sm leading-6">{body}</p>
      <p className="text-sm">{question.stem}</p>
      <ul className="space-y-2">
        {orderedChoices(question).map((choice) => (
          <li key={choice.id}>
            <button
              type="button"
              className={`w-full rounded-md border px-3 py-2 text-left text-sm ${selected === choice.id ? "border-primary" : ""}`}
              onClick={() => setSelected(choice.id)}
            >
              {choice.text}
            </button>
          </li>
        ))}
      </ul>
      <Button
        disabled={!selected}
        onClick={() => {
          if (!selected) return;
          void recordElectricalAnswer({
            questionId,
            selected: [selected],
            assisted: false,
          }).then((answer) => {
            setResult(answer.correct ? "Recorded for later review." : question.explanation);
          });
        }}
      >
        Save retrieval
      </Button>
      {result ? <p className="text-sm">{result}</p> : null}
    </section>
  );
}

function Figure({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 320 80" className="h-20 w-full max-w-md" role="img" aria-label={name}>
      <rect x="1" y="1" width="318" height="78" fill="none" stroke="currentColor" />
      <text x="16" y="46" fill="currentColor" fontSize="14">
        {name}
      </text>
    </svg>
  );
}
