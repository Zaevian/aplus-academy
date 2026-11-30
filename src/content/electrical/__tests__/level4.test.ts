import { describe, expect, it } from "vitest";
import { ELECTRICAL_LABS, ELECTRICAL_LESSONS } from "@/content/electrical";
import { lessonUnlocked } from "@/lib/electrical-progress";

const FORBIDDEN = ["lorem ipsum", "todo add", "placeholder", "tbd", "coming soon"];

describe("Electrical measurement", () => {
  it("publishes nine Level 4 lessons and no instrument-transformer route", () => {
    const level4 = ELECTRICAL_LESSONS.filter((lesson) => lesson.id.startsWith("EL-L04"));
    expect(level4.map((lesson) => lesson.id)).toEqual([
      "EL-L04-M01-L01",
      "EL-L04-M01-L02",
      "EL-L04-M01-L03",
      "EL-L04-M02-L01",
      "EL-L04-M02-L02",
      "EL-L04-M02-L03",
      "EL-L04-M03-L01",
      "EL-L04-M03-L02",
      "EL-L04-M05-L01",
    ]);
    for (const lesson of level4) {
      expect(lesson.parts).toHaveLength(20);
      const blob = JSON.stringify(lesson).toLowerCase();
      for (const word of FORBIDDEN) expect(blob.includes(word)).toBe(false);
    }
    expect(level4.some((lesson) => lesson.id.startsWith("EL-L04-M04"))).toBe(false);
    expect(ELECTRICAL_LABS.map((lab) => lab.id)).toEqual(
      expect.arrayContaining(["EL-LAB-METER", "EL-LAB-SCOPE"]),
    );
  });

  it("reaches the capstone from Levels 2 and 3 without Level 6", () => {
    expect(lessonUnlocked("EL-L04-M01-L01", ["EL-L02-M02-L01", "EL-L03-M06-L01"])).toBe(true);
    expect(lessonUnlocked("EL-L04-M02-L01", ["EL-L02-M04-L01"])).toBe(true);
    expect(lessonUnlocked("EL-L04-M04-L01", ["EL-L04-M01-L01"])).toBe(false);
    const capstone = ELECTRICAL_LESSONS.find((lesson) => lesson.id === "EL-L04-M05-L01");
    expect(capstone?.prerequisites).toEqual(["EL-L04-M01-L03", "EL-L04-M02-L03", "EL-L04-M03-L02"]);
    const text = JSON.stringify(capstone);
    expect(text).toContain("Electrical Systems Technician");
    expect(text.toLowerCase()).toContain("not a job title, license, or certification");
    expect(text).toContain("does not wait on Level 6");
  });
});