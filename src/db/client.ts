import Dexie, { type EntityTable, type Transaction } from "dexie";
import { progressFromLegacy, upgradeAplusProgress } from "@/lib/progress-migration";

export type ExperienceLevel = "new" | "some" | "experienced";

export type LearnerProfile = {
  id: string;
  displayName: string;
  experience: ExperienceLevel;
  createdAt: number;
  onboardingComplete: boolean;
  diagnosticOffered: boolean;
  diagnosticComplete: boolean;
  cloudUserId?: string;
};

export type Bookmark = {
  id: string;
  academyId?: "a-plus" | "electrical";
  targetType: "lesson" | "block" | "lab" | "objective";
  targetId: string;
  label: string;
  createdAt: number;
};

export type Note = {
  id: string;
  academyId?: "a-plus" | "electrical";
  targetType: "lesson" | "block" | "lab" | "objective";
  targetId: string;
  body: string;
  createdAt: number;
  updatedAt: number;
};

export type ProgressSnapshot = {
  id: string;
  /** Set by the version-2 migration. Absent on rows written by version 1. */
  academyId?: "a-plus" | "electrical";
  currentLocation: string;
  /**
   * Last lesson URL. Shell routes such as /start must not overwrite this.
   * Absent on rows written before the field existed.
   */
  lastContentHref?: string | null;
  completedBlocks: string[];
  completedLessons: string[];
  completedObjectives: string[];
  completedDomains: string[];
  completedLabs: string[];
  unlockedDomainIds: string[];
  streakDays: number;
  lastStudyDay: string | null;
  totalMs: number;
  sessionStartedAt: number | null;
  updatedAt: number;
};

export type QuestionAttempt = {
  id: string;
  academyId?: "a-plus" | "electrical";
  questionId: string;
  selected: string[];
  correct: boolean;
  at: number;
  context:
    | "block"
    | "checkpoint"
    | "domain-quiz"
    | "review"
    | "practice"
    | "mock"
    | "core-review"
    | "diagnostic";
  /** True when the learner had already seen the explanation before this success. */
  assisted?: boolean;
  /** 1-based attempt number for this question in the current answer stream. */
  attemptNumber?: number;
  /** Whether this was the first attempt on the question and it was correct. */
  firstAttemptCorrect?: boolean;
  /** Explanation was visible before a successful submit on this item. */
  explanationShownBeforeSuccess?: boolean;
};

export type QuizAttempt = {
  id: string;
  academyId?: "a-plus" | "electrical";
  kind: "domain" | "checkpoint" | "core-review" | "mock" | "diagnostic";
  targetId: string;
  score: number;
  total: number;
  passed: boolean;
  missedConceptIds: string[];
  questionIds: string[];
  at: number;
};

export type MasteryRow = {
  id: string;
  academyId?: "a-plus" | "electrical";
  kind: "concept" | "objective" | "domain";
  correct: number;
  incorrect: number;
  easiness: number;
  intervalDays: number;
  dueAt: number;
  lastAt: number;
  exposure: number;
};

export type SettingsRow = {
  id: "local";
  theme: "system" | "light" | "dark";
  reducedMotion: boolean;
  showTranscripts: boolean;
  autoPlayAudio: boolean;
};

export type StudySession = {
  id: string;
  academyId?: "a-plus" | "electrical";
  startedAt: number;
  endedAt: number | null;
  minutesPlanned: 15 | 30 | 45 | 60 | null;
  focus: string;
};

const INITIAL_UNLOCKS = ["FND-D0", "C1-D1", "C2-D1"];

export const APLUS_PROGRESS_ID = "a-plus";

export const initialProgress = (): ProgressSnapshot => ({
  id: APLUS_PROGRESS_ID,
  academyId: "a-plus",
  currentLocation: "/a-plus/start",
  lastContentHref: null,
  completedBlocks: [],
  completedLessons: [],
  completedObjectives: [],
  completedDomains: [],
  completedLabs: [],
  unlockedDomainIds: [...INITIAL_UNLOCKS],
  streakDays: 0,
  lastStudyDay: null,
  totalMs: 0,
  sessionStartedAt: null,
  updatedAt: Date.now(),
});

export const initialSettings = (): SettingsRow => ({
  id: "local",
  theme: "system",
  reducedMotion: false,
  showTranscripts: true,
  autoPlayAudio: false,
});

export class AcademyDB extends Dexie {
  profiles!: EntityTable<LearnerProfile, "id">;
  progress!: EntityTable<ProgressSnapshot, "id">;
  attempts!: EntityTable<QuestionAttempt, "id">;
  quizzes!: EntityTable<QuizAttempt, "id">;
  mastery!: EntityTable<MasteryRow, "id">;
  bookmarks!: EntityTable<Bookmark, "id">;
  notes!: EntityTable<Note, "id">;
  settings!: EntityTable<SettingsRow, "id">;
  sessions!: EntityTable<StudySession, "id">;

  constructor(name = "aplus-academy") {
    super(name);
    this.version(1).stores({
      profiles: "id, cloudUserId",
      progress: "id",
      attempts: "id, questionId, at, context",
      quizzes: "id, kind, targetId, at",
      mastery: "id, kind, dueAt",
      bookmarks: "id, targetId, targetType",
      notes: "id, targetId, updatedAt",
      settings: "id",
      sessions: "id, startedAt",
    });
    this.version(2)
      .stores({
        profiles: "id, cloudUserId",
        progress: "id, academyId",
        attempts: "id, academyId, questionId, at, context",
        quizzes: "id, academyId, kind, targetId, at",
        mastery: "id, academyId, kind, dueAt",
        bookmarks: "id, academyId, targetId, targetType",
        notes: "id, academyId, targetId, updatedAt",
        settings: "id",
        sessions: "id, academyId, startedAt",
      })
      .upgrade(async (tx: Transaction) => {
        await upgradeAplusProgress(tx);
      });
  }
}

export const db = new AcademyDB();

export async function readAplusProgress(): Promise<ProgressSnapshot | undefined> {
  return (
    (await db.progress.get(APLUS_PROGRESS_ID)) ??
    (await db.progress.get("local"))
  );
}

export async function ensureLocalState(): Promise<void> {
  const namespaced = await db.progress.get(APLUS_PROGRESS_ID);
  if (!namespaced) {
    const legacy = await db.progress.get("local");
    await db.progress.put(legacy ? progressFromLegacy(legacy) : initialProgress());
  }
  const settings = await db.settings.get("local");
  if (!settings) await db.settings.put(initialSettings());
}
