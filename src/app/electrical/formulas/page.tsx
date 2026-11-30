import Link from "next/link";
import { ELECTRICAL_LESSONS } from "@/content/electrical";
import { FORMULAS } from "@/content/electrical/formulas";

export default function FormulaLibraryPage() {
  const published = new Set(ELECTRICAL_LESSONS.map((lesson) => lesson.id));
  const rows = FORMULAS.filter((formula) => published.has(formula.lessonId));
  return (
    <main className="mx-auto max-w-3xl space-y-6 px-4 py-8">
      <header className="space-y-2">
        <p className="text-sm">
          <Link className="underline" href="/electrical">Back to the knowledge tree</Link>
        </p>
        <h1 className="text-2xl font-semibold">Formula library</h1>
        <p className="text-sm leading-6 text-muted-foreground">
          These are the relations whose deriving lessons are published. RMS and per-unit
          conversions are not listed, because those lessons are not published.
        </p>
      </header>
      <ul className="space-y-4">
        {rows.map((formula) => (
          <li key={formula.id} className="rounded-lg border p-3 text-sm">
            <p className="font-medium">{formula.expression}</p>
            <p className="text-muted-foreground">{formula.symbols}</p>
            <p>Units: {formula.units}</p>
            <p>Derived in {formula.lessonId}.</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
