import "fake-indexeddb/auto";
import { afterEach, describe, expect, it } from "vitest";
import { AcademyDB } from "@/db/client";
import { addBookmark, addNote } from "@/lib/progress-actions";

describe("Electrical notes do not rewrite A+ notes", () => {
  const databases: AcademyDB[] = [];

  afterEach(() => {
    for (const database of databases) database.close();
    databases.length = 0;
  });

  it("stamps new electrical rows and leaves existing A+ rows unchanged", async () => {
    const database = new AcademyDB(`electrical-notes-${Date.now()}`);
    databases.push(database);
    const createdAt = 1_700_000_000_000;
    await database.notes.add({
      id: "a-plus-note",
      academyId: "a-plus",
      targetType: "lesson",
      targetId: "C1-D1-O1-L1",
      body: "keep me",
      createdAt,
      updatedAt: createdAt,
    });
    await database.notes.add({
      id: "legacy-note",
      targetType: "lesson",
      targetId: "C1-D1-O1-L1",
      body: "legacy body",
      createdAt,
      updatedAt: createdAt,
    });
    await database.bookmarks.add({
      id: "a-plus-bookmark",
      academyId: "a-plus",
      targetType: "lesson",
      targetId: "C1-D1-O1-L1",
      label: "Laptop serviceability, batteries, and keyboards",
      createdAt,
    });

    await addNote("lesson", "EL-L01-M01-L01", "coulomb note", "electrical", database);
    await addBookmark("lesson", "EL-L01-M01-L01", "Charge and the coulomb", "electrical", database);
    await addNote("lesson", "C1-D1-O1-L1", "another a-plus note", "a-plus", database);

    expect(await database.notes.get("a-plus-note")).toMatchObject({
      body: "keep me",
      academyId: "a-plus",
      updatedAt: createdAt,
    });
    expect(await database.notes.get("legacy-note")).toMatchObject({
      body: "legacy body",
      updatedAt: createdAt,
    });
    expect((await database.notes.get("legacy-note"))?.academyId).toBeUndefined();
    expect(await database.bookmarks.get("a-plus-bookmark")).toMatchObject({
      label: "Laptop serviceability, batteries, and keyboards",
      academyId: "a-plus",
    });

    const electricalNotes = await database.notes.filter((note) => note.academyId === "electrical").toArray();
    expect(electricalNotes.map((note) => note.body)).toEqual(["coulomb note"]);
    const electricalBookmarks = await database.bookmarks
      .filter((bookmark) => bookmark.academyId === "electrical")
      .toArray();
    expect(electricalBookmarks.map((bookmark) => bookmark.label)).toEqual(["Charge and the coulomb"]);
    const aplusNotes = await database.notes
      .filter((note) => (note.academyId ?? "a-plus") === "a-plus")
      .toArray();
    expect(aplusNotes.map((note) => note.body).sort()).toEqual(["another a-plus note", "keep me", "legacy body"]);
  });
});
