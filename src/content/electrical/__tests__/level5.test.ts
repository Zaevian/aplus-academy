import { describe, expect, it } from "vitest";
import { ELECTRICAL_LABS, ELECTRICAL_LESSONS } from "@/content/electrical";

const FORBIDDEN = ["lorem ipsum", "todo add", "placeholder", "tbd", "coming soon"];

describe("Electrical generation", () => {
  it("publishes 14 Level 5 lessons and the generator lab", () => {
    const level5 = ELECTRICAL_LESSONS.filter((lesson) => lesson.id.startsWith("EL-L05"));
    expect(level5.map((lesson) => lesson.id)).toEqual([
      "EL-L05-M01-L01",
      "EL-L05-M01-L02",
      "EL-L05-M01-L03",
      "EL-L05-M02-L01",
      "EL-L05-M02-L02",
      "EL-L05-M02-L03",
      "EL-L05-M02-L04",
      "EL-L05-M03-L01",
      "EL-L05-M03-L02",
      "EL-L05-M03-L03",
      "EL-L05-M04-L01",
      "EL-L05-M04-L02",
      "EL-L05-M04-L03",
      "EL-L05-M05-L01",
    ]);
    for (const lesson of level5) {
      expect(lesson.parts).toHaveLength(20);
      const blob = JSON.stringify(lesson).toLowerCase();
      for (const word of FORBIDDEN) expect(blob.includes(word)).toBe(false);
    }
    expect(level5[0]?.prerequisites).toEqual(["EL-L03-M05-L02", "EL-L02-M04-L04"]);
    expect(level5.find((lesson) => lesson.id === "EL-L05-M03-L01")?.prerequisites).toEqual([
      "EL-L05-M01-L01",
      "EL-L01-M02-L03",
    ]);
    const capstone = JSON.stringify(level5.at(-1));
    expect(capstone).toContain("Power Systems Specialist");
    expect(capstone.toLowerCase()).toContain("not a job title, license, or certification");
    expect(capstone).toContain("NABCEP");
    expect(ELECTRICAL_LABS.map((lab) => lab.id)).toContain("EL-LAB-GENERATOR");
  });
});