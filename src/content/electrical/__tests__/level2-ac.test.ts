import { describe, expect, it } from "vitest";
import { ELECTRICAL_LABS, ELECTRICAL_LESSONS } from "@/content/electrical";
import { FORMULAS } from "@/content/electrical/formulas";
import { lessonUnlocked } from "@/lib/electrical-progress";

describe("Electrical AC slice", () => {
  it("publishes the eight AC lessons after complex multiplication", () => {
    const ac = ELECTRICAL_LESSONS.filter((lesson) => lesson.id >= "EL-L02-M04" && lesson.id.startsWith("EL-L02"));
    expect(ac.map((lesson) => lesson.id)).toEqual([
      "EL-L02-M04-L01",
      "EL-L02-M04-L02",
      "EL-L02-M04-L03",
      "EL-L02-M04-L04",
      "EL-L02-M05-L01",
      "EL-L02-M05-L02",
      "EL-L02-M05-L03",
      "EL-L02-M06-L01",
    ]);
    expect(ac[0]?.prerequisites).toEqual(["EL-L02-M03-L04", "EL-L03-M03-L02"]);
    expect(ac.at(-1)?.prerequisites).toEqual([
      "EL-L02-M01-L03",
      "EL-L02-M02-L04",
      "EL-L02-M03-L04",
      "EL-L02-M04-L04",
      "EL-L02-M05-L03",
    ]);
    const readyForComplex = ["EL-L02-M03-L04"];
    expect(lessonUnlocked("EL-L02-M04-L01", readyForComplex)).toBe(false);
    expect(lessonUnlocked("EL-L02-M04-L01", [...readyForComplex, "EL-L03-M03-L02"])).toBe(true);
    const capstone = JSON.stringify(ac.at(-1));
    expect(capstone).toContain("Electrical Fundamentals Student");
    expect(capstone.toLowerCase()).toContain("not a job title, license, or certification");
    expect(capstone.toLowerCase()).toContain("rms");
    expect(capstone.toLowerCase()).not.toContain("lorem ipsum");
  });

  it("publishes the phasor and RLC labs and the RMS formula", () => {
    expect(ELECTRICAL_LABS.map((lab) => lab.id)).toEqual(
      expect.arrayContaining(["EL-LAB-PHASOR", "EL-LAB-RLC"]),
    );
    const published = new Set(ELECTRICAL_LESSONS.map((lesson) => lesson.id));
    const visible = FORMULAS.filter((formula) => published.has(formula.lessonId)).map((formula) => formula.id);
    expect(visible).toContain("rms");
    expect(visible).not.toContain("per-unit");
  });
});
