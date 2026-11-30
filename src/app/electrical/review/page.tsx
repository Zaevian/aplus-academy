"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ELECTRICAL_QUESTIONS } from "@/content/electrical";
import { recordElectricalAnswer } from "@/lib/electrical-progress";
import { dueConceptIds } from "@/lib/review";

export default function ElectricalReviewPage() {
  const [due, setDue] = useState<string[]>([]);
  const [note, setNote] = useState("");
  useEffect(() => {
    void dueConceptIds(20, "electrical").then(setDue);
  }, [note]);
  const cards = ELECTRICAL_QUESTIONS.filter(
    (question) => question.id.includes("-p20-") && question.conceptIds.some((id) => due.includes(id)),
  );
  return (
    <main className="mx-auto max-w-3xl space-y-4 px-4 py-8">
      <p className="text-sm">
        <Link className="underline" href="/electrical">Back to Electrical Academy</Link>
      </p>
      <h1 className="text-2xl font-semibold">Review queue</h1>
      <p className="text-sm text-muted-foreground">
        Spaced retrieval for Electrical concepts that are due. {due.length} concepts due.
        A+ review stays on its own page.
      </p>
      {cards.length === 0 ? (
        <p className="text-sm">Nothing due. Mark a flashcard, then come back.</p>
      ) : (
        <ul className="space-y-3">
          {cards.map((question) => {
            const answer = question.choices.find((choice) => choice.id === question.correct[0])?.text ?? "";
            return (
              <li key={question.id} className="rounded-lg border p-3 text-sm">
                <p className="font-medium">{question.stem}</p>
                <details className="mt-2">
                  <summary className="cursor-pointer">Show the retrieval answer</summary>
                  <p className="mt-2">{answer}</p>
                </details>
                <button
                  type="button"
                  className="mt-3 min-h-11 rounded-md border px-3"
                  onClick={() => {
                    void recordElectricalAnswer({
                      questionId: question.id,
                      selected: ["a"],
                      assisted: false,
                    }).then(() => setNote(`Recorded ${question.id}.`));
                  }}
                >
                  I recalled it
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {note ? <p className="text-sm text-muted-foreground">{note}</p> : null}
    </main>
  );
}
