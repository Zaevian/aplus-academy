import "fake-indexeddb/auto";
import { afterEach, describe, expect, it } from "vitest";
import { AcademyDB } from "@/db/client";
import { dueConceptIds } from "@/lib/review";

describe("Spaced review stays inside one academy", () => {
  const databases: AcademyDB[] = [];
  afterEach(() => {
    for (const database of databases) database.close();
    databases.length = 0;
  });

  it("does not return an A+ concept from the electrical queue", async () => {
    const database = new AcademyDB(`review-${Date.now()}`);
    databases.push(database);
    const now = Date.now();
    await database.mastery.bulkAdd([
      {
        id: "C1-D1-O1-SODIMM",
        academyId: "a-plus",
        kind: "concept",
        correct: 1,
        incorrect: 0,
        easiness: 2.5,
        intervalDays: 0,
        dueAt: now - 1000,
        lastAt: now,
        exposure: 1,
      },
      {
        id: "EL-L01-M01-L01-C",
        academyId: "electrical",
        kind: "concept",
        correct: 0,
        incorrect: 1,
        easiness: 2.2,
        intervalDays: 0,
        dueAt: now - 1000,
        lastAt: now,
        exposure: 1,
      },
    ]);
    expect(await dueConceptIds(20, "electrical", database)).toEqual(["EL-L01-M01-L01-C"]);
    expect(await dueConceptIds(20, "a-plus", database)).toEqual(["C1-D1-O1-SODIMM"]);
  });
});
