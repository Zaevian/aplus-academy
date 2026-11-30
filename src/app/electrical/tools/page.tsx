import Link from "next/link";
import { UnitTools } from "@/components/electrical/unit-tools";

export default function UnitToolsPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-4 px-4 py-8">
      <p className="text-sm">
        <Link className="underline" href="/electrical">Back to the knowledge tree</Link>
      </p>
      <h1 className="text-2xl font-semibold">Unit tools</h1>
      <p className="text-sm leading-6 text-muted-foreground">
        Each result calls the same function as the lesson checks. Prefix conversion, DC power and
        energy, slope, a sample summary, sine RMS, and per-unit impedance are published.
      </p>
      <UnitTools />
    </main>
  );
}
