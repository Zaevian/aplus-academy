import Link from "next/link";
import { PREP_ITEMS } from "@/content/electrical/prep";

export default function PrepCenterPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-6 px-4 py-8">
      <header className="space-y-2">
        <p className="text-sm">
          <Link className="underline" href="/electrical">Back to Electrical Academy</Link>
        </p>
        <h1 className="text-2xl font-semibold">Certification prep</h1>
        <p className="text-sm leading-6 text-muted-foreground">
          NABCEP PV Associate and Energy Storage Installation Professional are voluntary
          certifications. They are not licenses to install, not permits, and not job titles.
          These items are original study questions for lessons that are already published.
          They are not copies of live exam questions. Rank 8, Power Systems Engineering
          Specialist, is recorded from the two capstones and does not require this page.
        </p>
      </header>
      <ul className="space-y-4">
        {PREP_ITEMS.map((item) => (
          <li key={item.id} className="space-y-2 rounded-lg border p-3 text-sm">
            <p className="text-muted-foreground">
              {item.program} · {item.relationship} · {item.programObjective}
            </p>
            <p className="font-medium">{item.stem}</p>
            <ol className="list-decimal space-y-1 pl-5">
              {item.choices.map((choice) => (
                <li key={choice}>{choice}</li>
              ))}
            </ol>
            <p>Keyed choice: {item.correct}. {item.explanation}</p>
            <p>
              Lesson {item.lessonId}.{" "}
              <a className="underline" href={item.specificationUrl}>
                Public specification
              </a>
            </p>
          </li>
        ))}
      </ul>
    </main>
  );
}
