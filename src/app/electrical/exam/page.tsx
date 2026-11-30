"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ELECTRICAL_LESSONS, getElectricalQuestion } from "@/content/electrical";
import { displayedChoices } from "@/lib/choice-order";
import {
  ELECTRICAL_ADVANCED_LEARNER_LESSON,
  ELECTRICAL_ADVANCED_POWER_CAPSTONE,
  ELECTRICAL_BUILDING_CAPSTONE,
  ELECTRICAL_CITY_DEFENSE,
  ELECTRICAL_CONVERTER_CAPSTONE,
  ELECTRICAL_ENGINEERING_STUDENT_LESSON,
  ELECTRICAL_FUNDAMENTALS_LESSON,
  ELECTRICAL_GENERALIST_CAPSTONE,
  ELECTRICAL_NOVICE_LESSON,
  ELECTRICAL_POWER_SPECIALIST_LESSON,
  ELECTRICAL_STORAGE_CAPSTONE,
  ELECTRICAL_SYSTEMS_TECHNICIAN_LESSON,
  ELECTRICAL_TECHNICIAN_LESSON,
  ELECTRICAL_VEHICLE_CAPSTONE,
  recordElectricalAnswer,
} from "@/lib/electrical-progress";

const LEVELS: { id: string; lessonId: string; title: string }[] = [
  { id: "EL-L01", lessonId: ELECTRICAL_NOVICE_LESSON, title: "Level 1" },
  { id: "EL-L02", lessonId: ELECTRICAL_FUNDAMENTALS_LESSON, title: "Level 2" },
  { id: "EL-L03", lessonId: ELECTRICAL_TECHNICIAN_LESSON, title: "Level 3" },
  { id: "EL-L04", lessonId: ELECTRICAL_SYSTEMS_TECHNICIAN_LESSON, title: "Level 4" },
  { id: "EL-L05", lessonId: ELECTRICAL_POWER_SPECIALIST_LESSON, title: "Level 5" },
  { id: "EL-L06", lessonId: ELECTRICAL_ENGINEERING_STUDENT_LESSON, title: "Level 6" },
  { id: "EL-L07", lessonId: ELECTRICAL_ADVANCED_LEARNER_LESSON, title: "Level 7" },
  { id: "EL-L08", lessonId: ELECTRICAL_STORAGE_CAPSTONE, title: "Level 8" },
  { id: "EL-L09", lessonId: ELECTRICAL_CONVERTER_CAPSTONE, title: "Level 9" },
  { id: "EL-L10", lessonId: ELECTRICAL_BUILDING_CAPSTONE, title: "Level 10" },
  { id: "EL-L11", lessonId: ELECTRICAL_VEHICLE_CAPSTONE, title: "Level 11" },
  { id: "EL-L12", lessonId: ELECTRICAL_ADVANCED_POWER_CAPSTONE, title: "Level 12" },
  { id: "EL-L13", lessonId: ELECTRICAL_GENERALIST_CAPSTONE, title: "Level 13" },
  { id: "EL-L14", lessonId: ELECTRICAL_CITY_DEFENSE, title: "Level 14" },
];

export default function ElectricalExamPage() {
  const [levelId, setLevelId] = useState(LEVELS[0]?.id ?? "EL-L01");
  const [picked, setPicked] = useState<Record<string, string>>({});
  const [score, setScore] = useState<string>("");
  const level = LEVELS.find((item) => item.id === levelId) ?? LEVELS[0]!;
  const questions = useMemo(() => {
    const lesson = ELECTRICAL_LESSONS.find((item) => item.id === level.lessonId);
    const graded = lesson?.parts.find((part) => part.kind === "check" && part.role === "graded");
    if (!graded || graded.kind !== "check") return [];
    return graded.questionIds
      .map((id) => getElectricalQuestion(id))
      .filter((question) => question !== undefined);
  }, [level.lessonId]);

  return (
    <main className="mx-auto max-w-3xl space-y-4 px-4 py-8">
      <p className="text-sm">
        <Link className="underline" href="/electrical">Back to Electrical Academy</Link>
      </p>
      <h1 className="text-2xl font-semibold">Competency exam</h1>
      <p className="text-sm leading-6 text-muted-foreground">
        Each sitting uses the graded check from that level&apos;s capstone. A score here updates
        the mastery queue. The internal rank is recorded only by a clean pass inside the lesson.
        This is not a license, a PE, or a certification.
      </p>
      <label className="block text-sm">
        Level
        <select
          className="mt-1 min-h-11 w-full rounded-md border bg-background px-3"
          value={levelId}
          onChange={(event) => {
            setLevelId(event.target.value);
            setPicked({});
            setScore("");
          }}
        >
          {LEVELS.map((item) => (
            <option key={item.id} value={item.id}>{item.title}</option>
          ))}
        </select>
      </label>
      <ol className="space-y-4">
        {questions.map((question, index) => (
          <li key={question.id} className="space-y-2 rounded-lg border p-3 text-sm">
            <p className="font-medium">{index + 1}. {question.stem}</p>
            {displayedChoices(question.id, question.choices).map((choice) => (
              <label key={choice.id} className="flex min-h-11 items-center gap-2">
                <input
                  type="radio"
                  name={question.id}
                  checked={picked[question.id] === choice.id}
                  onChange={() => setPicked((current) => ({ ...current, [question.id]: choice.id }))}
                />
                {choice.text}
              </label>
            ))}
          </li>
        ))}
      </ol>
      <button
        type="button"
        className="min-h-11 rounded-md border px-3"
        onClick={() => {
          void (async () => {
            let correct = 0;
            for (const question of questions) {
              const selected = picked[question.id];
              if (!selected) continue;
              const result = await recordElectricalAnswer({
                questionId: question.id,
                selected: [selected],
                assisted: true,
              });
              if (result.correct) correct += 1;
            }
            setScore(`${correct} of ${questions.length} match the keyed answer. This sitting does not record the rank.`);
          })();
        }}
      >
        Score this sitting
      </button>
      {score ? <p className="text-sm">{score}</p> : null}
    </main>
  );
}
