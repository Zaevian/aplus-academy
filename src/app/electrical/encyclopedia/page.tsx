import Link from "next/link";
import { encyclopediaEntries } from "@/content/electrical/encyclopedia";

export default function EncyclopediaPage() {
  const entries = encyclopediaEntries();
  return (
    <main className="mx-auto max-w-3xl space-y-6 px-4 py-8">
      <header className="space-y-2">
        <p className="text-sm">
          <Link className="underline" href="/electrical">Back to the knowledge tree</Link>
        </p>
        <h1 className="text-2xl font-semibold">Encyclopedia</h1>
        <p className="text-sm leading-6 text-muted-foreground">
          One entry for each published concept. The wording is the definitions part of the lesson
          that introduces it. Unpublished topics are absent.
        </p>
      </header>
      <ul className="space-y-4">
        {entries.map((entry) => (
          <li key={entry.conceptId} className="rounded-lg border p-3 text-sm">
            <p className="font-medium">{entry.conceptId}</p>
            <p className="mt-1 leading-6">{entry.definition}</p>
            <p className="mt-2 text-muted-foreground">
              Defined in{" "}
              <Link className="underline" href={entry.href}>{entry.lessonTitle}</Link>
              {" "}({entry.lessonId}).
            </p>
          </li>
        ))}
      </ul>
    </main>
  );
}
