import { db, initialProgress, type ProgressSnapshot } from "@/db/client";
import {
  ELECTRICAL_LABS,
  ELECTRICAL_LESSONS,
  getElectricalQuestion,
} from "@/content/electrical";
import { scheduleAfterAnswer } from "@/lib/review";

export const ELECTRICAL_PROGRESS_ID = "electrical";
export const ELECTRICAL_NOVICE_LESSON = "EL-L01-M05-L01";
export const ELECTRICAL_TECHNICIAN_LESSON = "EL-L03-M07-L01";
export const ELECTRICAL_FUNDAMENTALS_LESSON = "EL-L02-M06-L01";
export const ELECTRICAL_SYSTEMS_TECHNICIAN_LESSON = "EL-L04-M05-L01";
export const ELECTRICAL_POWER_SPECIALIST_LESSON = "EL-L05-M05-L01";
export const ELECTRICAL_ENGINEERING_STUDENT_LESSON = "EL-L06-M06-L01";
export const ELECTRICAL_ADVANCED_LEARNER_LESSON = "EL-L07-M06-L01";
export const ELECTRICAL_STORAGE_CAPSTONE = "EL-L08-M06-L01";
export const ELECTRICAL_CONVERTER_CAPSTONE = "EL-L09-M06-L01";
export const ELECTRICAL_BUILDING_CAPSTONE = "EL-L10-M06-L01";
export const ELECTRICAL_VEHICLE_CAPSTONE = "EL-L11-M05-L01";
export const ELECTRICAL_ADVANCED_POWER_CAPSTONE = "EL-L12-M06-L01";
export const ELECTRICAL_GENERALIST_CAPSTONE = "EL-L13-M09-L01";
export const ELECTRICAL_FEEDER_LAB = "EL-LAB-FEEDER";
export const ELECTRICAL_VEHICLE_LAB = "EL-LAB-EV";
export const ELECTRICAL_FAULT_LAB = "EL-LAB-FAULT";
export const ELECTRICAL_CITY_PLAN = "EL-L14-M05-L01";
export const ELECTRICAL_CITY_DEFENSE = "EL-L14-M05-L02";
export const ELECTRICAL_CITY_LAB = "EL-LAB-CITY";

export function initialElectricalProgress(): ProgressSnapshot {
  const fresh = initialProgress();
  return {
    ...fresh,
    id: ELECTRICAL_PROGRESS_ID,
    academyId: "electrical",
    currentLocation: "/electrical",
    lastContentHref: null,
    completedBlocks: [],
    completedLessons: [],
    completedObjectives: [],
    completedDomains: [],
    completedLabs: [],
    unlockedDomainIds: ["EL-L01"],
  };
}

export async function readElectricalProgress(): Promise<ProgressSnapshot> {
  return (await db.progress.get(ELECTRICAL_PROGRESS_ID)) ?? initialElectricalProgress();
}

async function writeElectrical(
  mutator: (progress: ProgressSnapshot) => void,
): Promise<ProgressSnapshot> {
  const current = await readElectricalProgress();
  mutator(current);
  current.id = ELECTRICAL_PROGRESS_ID;
  current.academyId = "electrical";
  current.updatedAt = Date.now();
  await db.progress.put(current);
  return current;
}

export async function ensureElectricalProgress(): Promise<void> {
  if (!(await db.progress.get(ELECTRICAL_PROGRESS_ID))) {
    await db.progress.put(initialElectricalProgress());
  }
}

export async function clearElectricalBlock(blockId: string): Promise<void> {
  await writeElectrical((progress) => {
    progress.completedBlocks = progress.completedBlocks.filter((id) => id !== blockId);
  });
}

export async function completeElectricalBlock(blockId: string): Promise<void> {
  await writeElectrical((progress) => {
    if (!progress.completedBlocks.includes(blockId)) {
      progress.completedBlocks = [...progress.completedBlocks, blockId];
    }
  });
}

export async function completeElectricalLesson(lessonId: string): Promise<void> {
  await writeElectrical((progress) => {
    if (!progress.completedLessons.includes(lessonId)) {
      progress.completedLessons = [...progress.completedLessons, lessonId];
    }
  });
}

export async function completeElectricalLab(labId: string): Promise<void> {
  await writeElectrical((progress) => {
    if (!progress.completedLabs.includes(labId)) {
      progress.completedLabs = [...progress.completedLabs, labId];
    }
  });
}

export async function recordElectricalAnswer(input: {
  questionId: string;
  selected: string[];
  assisted: boolean;
}): Promise<{ correct: boolean }> {
  const question = getElectricalQuestion(input.questionId);
  if (!question) return { correct: false };
  const correct =
    input.selected.length === question.correct.length &&
    input.selected.every((id) => question.correct.includes(id));
  const prior = await db.attempts.where("questionId").equals(input.questionId).count();
  await db.attempts.add({
    id: `${input.questionId}-${Date.now()}-${prior}`,
    academyId: "electrical",
    questionId: input.questionId,
    selected: input.selected,
    correct,
    at: Date.now(),
    context: "block",
    assisted: input.assisted,
    attemptNumber: prior + 1,
    firstAttemptCorrect: prior === 0 ? correct : false,
  });
  for (const conceptId of question.conceptIds) {
    const existing = await db.mastery.get(conceptId);
    const next = scheduleAfterAnswer(existing, conceptId, "concept", correct, Date.now(), {
      assisted: input.assisted,
    });
    await db.mastery.put({ ...next, academyId: "electrical" });
  }
  return { correct };
}

export function lessonUnlocked(
  lessonId: string,
  completed: readonly string[],
): boolean {
  const lesson = ELECTRICAL_LESSONS.find((item) => item.id === lessonId);
  if (!lesson) return false;
  return lesson.prerequisites.every((id) => completed.includes(id));
}

export function electricalNovice(completed: readonly string[]): boolean {
  return completed.includes(ELECTRICAL_NOVICE_LESSON);
}

export function electricalTechnician(completed: readonly string[]): boolean {
  return completed.includes(ELECTRICAL_TECHNICIAN_LESSON);
}

export function electricalFundamentals(completed: readonly string[]): boolean {
  return completed.includes(ELECTRICAL_FUNDAMENTALS_LESSON);
}

export function electricalSystemsTechnician(completed: readonly string[]): boolean {
  return completed.includes(ELECTRICAL_SYSTEMS_TECHNICIAN_LESSON);
}

export function electricalPowerSpecialist(completed: readonly string[]): boolean {
  return completed.includes(ELECTRICAL_POWER_SPECIALIST_LESSON);
}

export function electricalEngineeringStudent(completed: readonly string[]): boolean {
  return completed.includes(ELECTRICAL_ENGINEERING_STUDENT_LESSON);
}

export function electricalAdvancedLearner(completed: readonly string[]): boolean {
  return completed.includes(ELECTRICAL_ADVANCED_LEARNER_LESSON);
}

/** Rank 8. Both capstones, and nothing from the prep center. */
export function electricalPowerSystemsSpecialist(completed: readonly string[]): boolean {
  return (
    completed.includes(ELECTRICAL_STORAGE_CAPSTONE) &&
    completed.includes(ELECTRICAL_CONVERTER_CAPSTONE)
  );
}

/**
 * Rank 9. Level 10, 11, 12, and 13 capstones, plus the feeder, vehicle, and fault labs.
 * The prep center is not an input.
 */
export function electricalSeniorEngineering(
  lessons: readonly string[],
  labs: readonly string[],
): boolean {
  return (
    lessons.includes(ELECTRICAL_BUILDING_CAPSTONE) &&
    lessons.includes(ELECTRICAL_VEHICLE_CAPSTONE) &&
    lessons.includes(ELECTRICAL_ADVANCED_POWER_CAPSTONE) &&
    lessons.includes(ELECTRICAL_GENERALIST_CAPSTONE) &&
    labs.includes(ELECTRICAL_FEEDER_LAB) &&
    labs.includes(ELECTRICAL_VEHICLE_LAB) &&
    labs.includes(ELECTRICAL_FAULT_LAB)
  );
}

/**
 * Rank 10. The city-plan lesson, the written defense, and the city lab.
 * The prep center is not an input. The sandbox number alone is not enough.
 */
export function electricalSystemsMastery(
  lessons: readonly string[],
  labs: readonly string[],
): boolean {
  return (
    lessons.includes(ELECTRICAL_CITY_PLAN) &&
    lessons.includes(ELECTRICAL_CITY_DEFENSE) &&
    labs.includes(ELECTRICAL_CITY_LAB)
  );
}

export function electricalBookmarkHref(bookmark: {
  targetType: "lesson" | "block" | "lab" | "objective";
  targetId: string;
}): string {
  if (bookmark.targetType === "lesson") {
    const lesson = ELECTRICAL_LESSONS.find((item) => item.id === bookmark.targetId);
    return lesson ? `/electrical/lessons/${lesson.slug}` : "/electrical";
  }
  if (bookmark.targetType === "lab") {
    const lab = ELECTRICAL_LABS.find((item) => item.id === bookmark.targetId);
    return lab ? `/electrical/labs/${lab.slug}` : "/electrical";
  }
  return "/electrical/notes";
}
