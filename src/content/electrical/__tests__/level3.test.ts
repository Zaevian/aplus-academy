import { describe, expect, it } from "vitest";
import { ELECTRICAL_LABS, ELECTRICAL_LESSONS } from "@/content/electrical";
import { FORMULAS } from "@/content/electrical/formulas";
import { lessonUnlocked } from "@/lib/electrical-progress";

const FORBIDDEN = ["lorem ipsum", "todo add", "placeholder", "tbd", "coming soon"];

describe("Electrical Level 3", () => {
  it("publishes 18 lessons and not the AC modules", () => {
    const level3 = ELECTRICAL_LESSONS.filter((lesson) => lesson.id.startsWith("EL-L03"));
    expect(level3.map((lesson) => lesson.id)).toEqual([
      "EL-L03-M01-L01",
      "EL-L03-M01-L02",
      "EL-L03-M01-L03",
      "EL-L03-M02-L01",
      "EL-L03-M02-L02",
      "EL-L03-M02-L03",
      "EL-L03-M03-L01",
      "EL-L03-M03-L02",
      "EL-L03-M03-L03",
      "EL-L03-M04-L01",
      "EL-L03-M04-L02",
      "EL-L03-M04-L03",
      "EL-L03-M04-L04",
      "EL-L03-M05-L01",
      "EL-L03-M05-L02",
      "EL-L03-M06-L01",
      "EL-L03-M06-L02",
      "EL-L03-M07-L01",
    ]);
    for (const lesson of level3) {
      expect(lesson.parts).toHaveLength(20);
      const blob = JSON.stringify(lesson).toLowerCase();
      for (const word of FORBIDDEN) expect(blob.includes(word)).toBe(false);
    }
    expect(ELECTRICAL_LESSONS.some((lesson) => lesson.id.startsWith("EL-L02-M04"))).toBe(false);
  });

  it("keeps the on-ramp, calculus, and capstone edges from the curriculum map", () => {
    const byId = new Map(ELECTRICAL_LESSONS.map((lesson) => [lesson.id, lesson]));
    expect(byId.get("EL-L03-M01-L01")?.prerequisites).toEqual(["EL-L01-M02-L01"]);
    expect(byId.get("EL-L03-M04-L01")?.prerequisites).toEqual(["EL-L02-M03-L02", "EL-L03-M01-L01"]);
    expect(byId.get("EL-L03-M05-L01")?.prerequisites).toEqual(["EL-L01-M01-L04", "EL-L03-M02-L02"]);
    expect(byId.get("EL-L03-M06-L01")?.prerequisites).toEqual(["EL-L03-M01-L02"]);
    expect(byId.get("EL-L03-M07-L01")?.prerequisites).toEqual([
      "EL-L03-M01-L03",
      "EL-L03-M02-L03",
      "EL-L03-M03-L03",
      "EL-L03-M04-L04",
      "EL-L03-M05-L02",
      "EL-L03-M06-L02",
    ]);
    const level1Only = ["EL-L01-M02-L01"];
    expect(lessonUnlocked("EL-L03-M01-L01", level1Only)).toBe(true);
    expect(lessonUnlocked("EL-L03-M04-L01", level1Only)).toBe(false);
    expect(lessonUnlocked("EL-L02-M04-L01", [...level1Only, "EL-L03-M03-L02"])).toBe(false);
  });

  it("publishes Coulomb's lab and withholds RMS and per-unit formulas", () => {
    expect(ELECTRICAL_LABS.map((lab) => lab.id)).toEqual(expect.arrayContaining(["EL-LAB-COULOMB"]));
    const published = new Set(ELECTRICAL_LESSONS.map((lesson) => lesson.id));
    const visible = FORMULAS.filter((formula) => published.has(formula.lessonId));
    expect(visible.map((formula) => formula.id)).toContain("coulomb");
    expect(visible.map((formula) => formula.id)).not.toContain("rms");
    expect(visible.map((formula) => formula.id)).not.toContain("per-unit");
    const coulomb = levelBody("EL-L03-M05-L01");
    expect(coulomb.toLowerCase()).toContain("zero");
    const normal = levelBody("EL-L03-M06-L02");
    expect(normal.toLowerCase()).toContain("single");
    expect(normal.toLowerCase()).toContain("normal");
    const capstone = levelBody("EL-L03-M07-L01");
    expect(capstone).toContain("Electronics Technician");
    expect(capstone).toContain("not a job title, license, or certification");
  });
});

function levelBody(id: string): string {
  const lesson = ELECTRICAL_LESSONS.find((item) => item.id === id);
  return JSON.stringify(lesson);
}
