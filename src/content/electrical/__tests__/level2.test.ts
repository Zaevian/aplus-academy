import { describe, expect, it } from "vitest";
import { ELECTRICAL_LABS, ELECTRICAL_LESSONS } from "@/content/electrical";

describe("Electrical DC slice", () => {
  it("keeps the eleven DC lessons ahead of the AC lessons", () => {
    const level2 = ELECTRICAL_LESSONS.filter((lesson) => lesson.id.startsWith("EL-L02"));
    expect(level2.slice(0, 11).map((lesson) => lesson.id)).toEqual([
      "EL-L02-M01-L01",
      "EL-L02-M01-L02",
      "EL-L02-M01-L03",
      "EL-L02-M02-L01",
      "EL-L02-M02-L02",
      "EL-L02-M02-L03",
      "EL-L02-M02-L04",
      "EL-L02-M03-L01",
      "EL-L02-M03-L02",
      "EL-L02-M03-L03",
      "EL-L02-M03-L04",
    ]);
    for (const lesson of level2) {
      expect(lesson.parts).toHaveLength(20);
      const blob = JSON.stringify(lesson).toLowerCase();
      expect(blob.includes("lorem ipsum")).toBe(false);
      expect(blob.includes("todo add")).toBe(false);
    }
    const first = level2[0];
    expect(first?.prerequisites).toEqual(["EL-L01-M05-L01"]);
    const rc = level2.find((lesson) => lesson.id === "EL-L02-M03-L01");
    expect(rc?.prerequisites).toEqual(["EL-L02-M01-L02"]);
  });

  it("adds the Thévenin and transient labs", () => {
    expect(ELECTRICAL_LABS.map((lab) => lab.id)).toEqual(
      expect.arrayContaining(["EL-LAB-THEVENIN", "EL-LAB-TRANSIENT"]),
    );
  });
});
