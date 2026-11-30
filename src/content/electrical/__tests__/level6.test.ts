import { describe, expect, it } from "vitest";
import { ELECTRICAL_LABS, ELECTRICAL_LESSONS } from "@/content/electrical";
import { lessonUnlocked } from "@/lib/electrical-progress";

const FORBIDDEN = ["lorem ipsum", "todo add", "placeholder", "tbd", "coming soon"];

describe("Electrical machines", () => {
  it("publishes 15 Level 6 lessons and the instrument-transformer module", () => {
    const level6 = ELECTRICAL_LESSONS.filter((lesson) => lesson.id.startsWith("EL-L06"));
    expect(level6.map((lesson) => lesson.id)).toEqual([
      "EL-L06-M01-L01",
      "EL-L06-M01-L02",
      "EL-L06-M01-L03",
      "EL-L06-M01-L04",
      "EL-L06-M02-L01",
      "EL-L06-M02-L02",
      "EL-L06-M02-L03",
      "EL-L06-M02-L04",
      "EL-L06-M03-L01",
      "EL-L06-M03-L02",
      "EL-L06-M04-L01",
      "EL-L06-M04-L02",
      "EL-L06-M05-L01",
      "EL-L06-M05-L02",
      "EL-L06-M06-L01",
    ]);
    for (const lesson of [...level6, ...ELECTRICAL_LESSONS.filter((item) => item.id.startsWith("EL-L04-M04"))]) {
      expect(lesson.parts).toHaveLength(20);
      const blob = JSON.stringify(lesson).toLowerCase();
      for (const word of FORBIDDEN) expect(blob.includes(word)).toBe(false);
    }
    expect(ELECTRICAL_LABS.map((lab) => lab.id)).toEqual(
      expect.arrayContaining(["EL-LAB-TRANSFORMER", "EL-LAB-MOTOR"]),
    );
    const motor = JSON.stringify(ELECTRICAL_LABS.find((lab) => lab.id === "EL-LAB-MOTOR"));
    expect(motor.toLowerCase()).toContain("does not connect a motor");
    expect(motor.toLowerCase()).toContain("does not open a current transformer");
  });

  it("keeps Rank 4 independent of the instrument-transformer lessons", () => {
    const done = ["EL-L04-M01-L03", "EL-L04-M02-L03", "EL-L04-M03-L02"];
    expect(lessonUnlocked("EL-L04-M05-L01", done)).toBe(true);
    expect(lessonUnlocked("EL-L04-M04-L01", ["EL-L04-M01-L01"])).toBe(false);
    expect(lessonUnlocked("EL-L04-M04-L01", ["EL-L04-M01-L01", "EL-L06-M01-L02"])).toBe(true);
    const capstone = JSON.stringify(ELECTRICAL_LESSONS.find((lesson) => lesson.id === "EL-L06-M06-L01"));
    expect(capstone).toContain("Electrical Engineering Student");
    expect(capstone.toLowerCase()).toContain("not a job title, license, or certification");
  });
});