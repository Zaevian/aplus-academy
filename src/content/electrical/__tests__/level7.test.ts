import { describe, expect, it } from "vitest";
import { ELECTRICAL_LABS, ELECTRICAL_LESSONS } from "@/content/electrical";
import { encyclopediaEntries } from "@/content/electrical/encyclopedia";

const FORBIDDEN = ["lorem ipsum", "todo add", "placeholder", "tbd", "coming soon"];

describe("Electrical transmission", () => {
  it("publishes the Level 7 lessons, the line lab, and an encyclopedia entry per concept", () => {
    const level7 = ELECTRICAL_LESSONS.filter((lesson) => lesson.id.startsWith("EL-L07"));
    expect(level7).toHaveLength(15);
    expect(level7.at(-1)?.id).toBe("EL-L07-M06-L01");
    expect(level7[0]?.prerequisites).toEqual(["EL-L06-M01-L02", "EL-L02-M04-L04"]);
    for (const lesson of level7) {
      expect(lesson.parts).toHaveLength(20);
      const blob = JSON.stringify(lesson).toLowerCase();
      for (const word of FORBIDDEN) expect(blob.includes(word)).toBe(false);
    }
    const capstone = JSON.stringify(level7.at(-1));
    expect(capstone).toContain("Advanced Engineering Learner");
    expect(capstone.toLowerCase()).toContain("not a lineworker or operator credential");
    expect(ELECTRICAL_LABS.map((lab) => lab.id)).toContain("EL-LAB-LINE");
    const entries = encyclopediaEntries();
    expect(entries.length).toBeGreaterThanOrEqual(ELECTRICAL_LESSONS.length);
    expect(entries.some((entry) => entry.lessonId === "EL-L07-M04-L03")).toBe(true);
    expect(entries.some((entry) => entry.lessonId === "EL-L01-M01-L01")).toBe(true);
  });
});
