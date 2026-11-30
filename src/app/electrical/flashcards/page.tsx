import Link from "next/link";
import { ELECTRICAL_LESSONS, ELECTRICAL_QUESTIONS, electricalLessonHref } from "@/content/electrical";

export default function FlashcardsPage() {
  const cards = ELECTRICAL_LESSONS.flatMap((lesson) => {
    const retrieval = lesson.parts.find((part) => part.kind === "retrieval");
    if (!retrieval || retrieval.kind !== "retrieval") return [];
    const question = ELECTRICAL_QUESTIONS.find((item) => item.id === retrieval.questionId);
    if (!question) return [];
    const answer = question.choices.find((choice) => choice.id === question.correct[0])?.text;
    if (!answer) return [];
    return [{ lesson, stem: question.stem, answer }];
  });
  return (
    <main className="mx-auto max-w-3xl space-y-6 px-4 py-8">
      <header className="space-y-2">
        <p className="text-sm">
          <Link className="underline" href="/electrical">Back to Electrical Academy</Link>
        </p>
        <h1 className="text-2xl font-semibold">Flashcards</h1>
        <p className="text-sm leading-6 text-muted-foreground">
          Each card is the retrieval seed from a published lesson. The same seeds feed the
          mastery queue when you answer them inside the lesson. This page does not award a rank.
        </p>
      </header>
      <ul className="space-y-3">
        {cards.map((card) => (
          <li key={card.lesson.id} className="rounded-lg border p-3 text-sm">
            <p className="text-muted-foreground">
              <Link className="underline" href={electricalLessonHref(card.lesson)}>{card.lesson.title}</Link>
            </p>
            <details>
              <summary className="cursor-pointer font-medium">{card.stem}</summary>
              <p className="mt-2">{card.answer}</p>
            </details>
          </li>
        ))}
      </ul>
    </main>
  );
}
