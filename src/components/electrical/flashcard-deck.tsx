"use client";

import { useState } from "react";
import Link from "next/link";
import { recordElectricalAnswer } from "@/lib/electrical-progress";

export type Flashcard = {
  lessonId: string;
  title: string;
  href: string;
  questionId: string;
  stem: string;
  answer: string;
};

export function FlashcardDeck({ cards }: { cards: Flashcard[] }) {
  const [notes, setNotes] = useState<Record<string, string>>({});
  return (
    <ul className="space-y-3">
      {cards.map((card) => (
        <li key={card.questionId} className="rounded-lg border p-3 text-sm">
          <p className="text-muted-foreground">
            <Link className="underline" href={card.href}>{card.title}</Link>
          </p>
          <details>
            <summary className="cursor-pointer font-medium">{card.stem}</summary>
            <p className="mt-2">{card.answer}</p>
          </details>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              className="min-h-11 rounded-md border px-3"
              onClick={() => {
                void recordElectricalAnswer({
                  questionId: card.questionId,
                  selected: ["a"],
                  assisted: false,
                }).then(() => {
                  setNotes((current) => ({ ...current, [card.questionId]: "Recorded as recalled. The mastery queue has this concept." }));
                });
              }}
            >
              I recalled it
            </button>
            <button
              type="button"
              className="min-h-11 rounded-md border px-3"
              onClick={() => {
                void recordElectricalAnswer({
                  questionId: card.questionId,
                  selected: ["b"],
                  assisted: false,
                }).then(() => {
                  setNotes((current) => ({ ...current, [card.questionId]: "Recorded as missed. The mastery queue will bring it back sooner." }));
                });
              }}
            >
              I missed it
            </button>
          </div>
          {notes[card.questionId] ? <p className="mt-2 text-muted-foreground">{notes[card.questionId]}</p> : null}
        </li>
      ))}
    </ul>
  );
}
