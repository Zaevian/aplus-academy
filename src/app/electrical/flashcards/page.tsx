import Link from "next/link";
import { ELECTRICAL_LESSONS, ELECTRICAL_QUESTIONS, electricalLessonHref } from "@/content/electrical";
import { FlashcardDeck } from "@/components/electrical/flashcard-deck";

export default function FlashcardsPage() {
  const cards = ELECTRICAL_LESSONS.flatMap((lesson) => {
    const retrieval = lesson.parts.find((part) => part.kind === "retrieval");
    if (!retrieval || retrieval.kind !== "retrieval") return [];
    const question = ELECTRICAL_QUESTIONS.find((item) => item.id === retrieval.questionId);
    if (!question) return [];
    const answer = question.choices.find((choice) => choice.id === question.correct[0])?.text;
    if (!answer) return [];
    return [{
      lessonId: lesson.id,
      title: lesson.title,
      href: electricalLessonHref(lesson),
      questionId: question.id,
      stem: question.stem,
      answer,
    }];
  });
  return (
    <main className="mx-auto max-w-3xl space-y-6 px-4 py-8">
      <header className="space-y-2">
        <p className="text-sm">
          <Link className="underline" href="/electrical">Back to Electrical Academy</Link>
        </p>
        <h1 className="text-2xl font-semibold">Flashcards</h1>
        <p className="text-sm leading-6 text-muted-foreground">
          Each card is the retrieval seed from a published lesson. Marking a card recalled or
          missed writes the same mastery queue the lesson uses. This page does not award a rank.
        </p>
      </header>
      <FlashcardDeck cards={cards} />
    </main>
  );
}
