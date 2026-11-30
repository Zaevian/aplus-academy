import "fake-indexeddb/auto";
import Dexie, { type EntityTable } from "dexie";
import { afterEach, describe, expect, it } from "vitest";
import nextConfig from "../../../next.config";
import { AcademyDB, type ProgressSnapshot } from "@/db/client";
import {
  APLUS_LESSON_ONE,
  APLUS_REDIRECTS,
  migrateAplusHref,
} from "@/lib/aplus-path";
import {
  progressFromLegacy,
  upgradeAplusProgress,
} from "@/lib/progress-migration";
import { openingResume } from "@/lib/study-path";

const LESSON_ONE_OLD =
  "/course/core-1/domain-1/1-1-laptop-hardware/laptop-battery-keyboard";

describe("A+ href migration", () => {
  it("prefixes stored routes and keeps the query string", () => {
    expect(migrateAplusHref("/start")).toBe("/a-plus/start");
    expect(migrateAplusHref("/settings?tab=theme")).toBe("/a-plus/settings?tab=theme");
    expect(migrateAplusHref(LESSON_ONE_OLD)).toBe(APLUS_LESSON_ONE);
    expect(migrateAplusHref("/course/foundation/how-the-academy-works")).toBe(
      "/a-plus/course/foundation/how-the-academy-works",
    );
    expect(migrateAplusHref("/labs/raid-builder")).toBe("/a-plus/labs/raid-builder");
    expect(migrateAplusHref("/exam/core-1")).toBe("/a-plus/exam/core-1");
    expect(migrateAplusHref("/practice/core-2")).toBe("/a-plus/practice/core-2");
    expect(migrateAplusHref("/tools/ports")).toBe("/a-plus/tools/ports");
    expect(migrateAplusHref("/course/foundation/what-a-plus-is")).toBe(APLUS_LESSON_ONE);
    expect(migrateAplusHref("/a-plus/course/foundation/what-a-plus-is")).toBe(
      APLUS_LESSON_ONE,
    );
  });

  it("leaves the landing page, the API, and already prefixed lesson URLs alone", () => {
    expect(migrateAplusHref("/")).toBe("/");
    expect(migrateAplusHref("/api/tts")).toBe("/api/tts");
    expect(migrateAplusHref(APLUS_LESSON_ONE)).toBe(APLUS_LESSON_ONE);
    expect(migrateAplusHref(null)).toBeNull();
  });

  it("rewrites a version-1 snapshot without touching completion ids", () => {
    const legacy = {
      id: "local",
      currentLocation: "/start",
      lastContentHref: LESSON_ONE_OLD,
      completedBlocks: ["C1-D1-O1-L1-kc1"],
      completedLessons: ["C1-D1-O1-L1"],
      completedObjectives: [],
      completedDomains: [],
      completedLabs: ["C1-D1-O1-LAPTOP-LAB"],
      unlockedDomainIds: ["FND-D0", "C1-D1", "C2-D1"],
      streakDays: 2,
      lastStudyDay: "2026-11-01",
      totalMs: 50,
      sessionStartedAt: null,
      updatedAt: 1,
    } satisfies ProgressSnapshot;
    const next = progressFromLegacy(legacy);
    expect(next.id).toBe("a-plus");
    expect(next.academyId).toBe("a-plus");
    expect(next.currentLocation).toBe("/a-plus/start");
    expect(next.lastContentHref).toBe(APLUS_LESSON_ONE);
    expect(next.completedLessons).toEqual(legacy.completedLessons);
    expect(next.completedBlocks).toEqual(legacy.completedBlocks);
    expect(next.completedLabs).toEqual(legacy.completedLabs);
    expect(next.streakDays).toBe(2);
    expect(legacy.id).toBe("local");
    const again = progressFromLegacy(next);
    expect(again.completedLessons).toEqual(["C1-D1-O1-L1"]);
    expect(openingResume(next).href).toBe(APLUS_LESSON_ONE);
    expect(openingResume(next).title).toBe(
      "Laptop serviceability, batteries, and keyboards",
    );
  });
});

describe("redirect map", () => {
  it("publishes every rule as a temporary redirect", async () => {
    const live = (await nextConfig.redirects?.()) ?? [];
    expect(live).toHaveLength(APLUS_REDIRECTS.length);
    for (const rule of APLUS_REDIRECTS) {
      expect(live).toContainEqual({
        source: rule.source,
        destination: rule.destination,
        permanent: false,
      });
    }
    const sources = live.map((rule) => rule.source);
    expect(sources).toContain("/course/foundation/what-a-plus-is");
    expect(sources).toContain("/course/foundation/:slug");
    expect(sources).toContain("/course/:core/:domain/:objective/:lesson");
    expect(sources).not.toContain("/api/tts");
    expect(sources).not.toContain("/a-plus/course/foundation/how-the-academy-works");
  });
});

class VersionOneDB extends Dexie {
  progress!: EntityTable<ProgressSnapshot, "id">;
  attempts!: EntityTable<{ id: string; questionId: string; academyId?: string }, "id">;
  notes!: EntityTable<{ id: string; body: string; academyId?: string }, "id">;
  mastery!: EntityTable<{ id: string; kind: string; academyId?: string }, "id">;

  constructor(name: string) {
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
  }
}

describe("Dexie version 2 copy", () => {
  const names: string[] = [];

  afterEach(async () => {
    await Promise.all(names.splice(0).map((name) => Dexie.delete(name)));
  });

  it("copies a version-1 database once and keeps the same ids", async () => {
    const name = `aplus-migration-${crypto.randomUUID()}`;
    names.push(name);
    const v1 = new VersionOneDB(name);
    await v1.progress.put({
      id: "local",
      currentLocation: LESSON_ONE_OLD,
      lastContentHref: LESSON_ONE_OLD,
      completedBlocks: ["C1-D1-O1-L1-kc1"],
      completedLessons: ["C1-D1-O1-L1"],
      completedObjectives: ["C1-D1-O1"],
      completedDomains: [],
      completedLabs: ["C1-D1-O1-LAPTOP-LAB"],
      unlockedDomainIds: ["FND-D0", "C1-D1", "C2-D1"],
      streakDays: 4,
      lastStudyDay: "2026-11-02",
      totalMs: 10,
      sessionStartedAt: null,
      updatedAt: 5,
    });
    await v1.attempts.put({ id: "attempt-1", questionId: "C1-D1-O1-SODIMM-Q001" });
    await v1.mastery.put({ id: "C1-D1-O1-SODIMM", kind: "concept" });
    await v1.notes.put({ id: "note-1", body: "keep me" });
    v1.close();

    const upgraded = new AcademyDB(name);
    const row = await upgraded.progress.get("a-plus");
    expect(row?.completedLessons).toEqual(["C1-D1-O1-L1"]);
    expect(row?.completedBlocks).toEqual(["C1-D1-O1-L1-kc1"]);
    expect(row?.completedLabs).toEqual(["C1-D1-O1-LAPTOP-LAB"]);
    expect(row?.lastContentHref).toBe(APLUS_LESSON_ONE);
    expect(row?.streakDays).toBe(4);
    const legacy = await upgraded.progress.get("local");
    expect(legacy?.completedLessons).toEqual(["C1-D1-O1-L1"]);
    expect(await upgraded.notes.get("note-1")).toMatchObject({
      body: "keep me",
      academyId: "a-plus",
    });
    expect(await upgraded.mastery.get("C1-D1-O1-SODIMM")).toMatchObject({
      id: "C1-D1-O1-SODIMM",
      academyId: "a-plus",
    });

    await upgraded.transaction(
      "rw",
      [
        upgraded.progress,
        upgraded.attempts,
        upgraded.quizzes,
        upgraded.mastery,
        upgraded.bookmarks,
        upgraded.notes,
        upgraded.sessions,
      ],
      async () => {
        await upgradeAplusProgress(Dexie.currentTransaction!);
      },
    );
    const rows = await upgraded.progress.where("id").equals("a-plus").toArray();
    expect(rows).toHaveLength(1);
    expect(rows[0]?.completedLessons).toEqual(["C1-D1-O1-L1"]);
    upgraded.close();
  });
});
