import { describe, expect, it } from "vitest";
import { ACRONYMS } from "@/content/glossary/acronyms";
import { C2_D4_LESSONS } from "@/content/lessons/c2/d4";
import { C2_D4_QUESTIONS } from "@/content/questions/c2/d4";
import { buildCoverage } from "@/content/registry";

const byId = (id: string) => C2_D4_QUESTIONS.find((q) => q.id === id);
const keyText = (id: string) => {
  const q = byId(id)!;
  return q.choices
    .filter((c) => q.correct.includes(c.id))
    .map((c) => c.text)
    .join(" ");
};
const lessonBlob = () => JSON.stringify(C2_D4_LESSONS);

/**
 * Holdout IDs before this audit. New items must sort ahead of this slice
 * so they enter practice and these IDs stay out of practice.
 */
const PRIOR_HOLDOUT = [
  "C2-D4-O1-SOP-Q006",
  "C2-D4-O1-TICKET-Q003",
  "C2-D4-O1-TICKET-Q005",
  "C2-D4-O1-TICKET-Q006",
  "C2-D4-O1-TICKET-Q007",
  "C2-D4-O2-FREEZE-Q006",
  "C2-D4-O2-ROLLBACK-Q003",
  "C2-D4-O2-ROLLBACK-Q004",
  "C2-D4-O2-ROLLBACK-Q005",
  "C2-D4-O2-ROLLBACK-Q006",
  "C2-D4-O3-GFS-Q005",
  "C2-D4-O3-GFS-Q006",
  "C2-D4-O3-INCR-Q003",
  "C2-D4-O3-INCR-Q005",
  "C2-D4-O3-INCR-Q006",
  "C2-D4-O3-INCR-Q007",
  "C2-D4-O3-INCR-Q008",
  "C2-D4-O4-LIFT-Q005",
  "C2-D4-O4-PPE-Q003",
  "C2-D4-O4-PPE-Q004",
  "C2-D4-O4-PPE-Q005",
  "C2-D4-O4-PPE-Q006",
  "C2-D4-O5-MSDS-Q007",
  "C2-D4-O5-UPS-Q003",
  "C2-D4-O5-UPS-Q005",
  "C2-D4-O5-UPS-Q006",
  "C2-D4-O5-UPS-Q007",
  "C2-D4-O6-PII-Q004",
  "C2-D4-O6-PII-Q005",
  "C2-D4-O6-VOLATILITY-Q003",
  "C2-D4-O6-VOLATILITY-Q005",
  "C2-D4-O6-VOLATILITY-Q006",
  "C2-D4-O7-LISTEN-Q005",
  "C2-D4-O7-LISTEN-Q007",
  "C2-D4-O7-LISTEN-Q008",
  "C2-D4-O7-LISTEN-Q009",
  "C2-D4-O7-LISTEN-Q010",
  "C2-D4-O7-LISTEN-Q011",
  "C2-D4-O7-LISTEN-Q012",
  "C2-D4-O8-PY-Q005",
  "C2-D4-O8-PY-Q006",
  "C2-D4-O8-SCRIPTRISK-Q003",
  "C2-D4-O8-SCRIPTRISK-Q005",
  "C2-D4-O8-SCRIPTRISK-Q006",
  "C2-D4-O9-VNC-Q004",
  "C2-D4-O9-VNC-Q005",
  "C2-D4-O9-WINRM-Q002",
  "C2-D4-O9-WINRM-Q004",
  "C2-D4-O9-WINRM-Q005",
  "C2-D4-O10-PRIVATEAI-Q006",
  "C2-D4-O10-PRIVATEAI-Q007",
  "C2-D4-O10-PRIVATEAI-Q008",
  "C2-D4-O10-PRIVATEAI-Q009",
  "C2-D4-O10-PRIVATEAI-Q010",
  "C2-D4-O10-PRIVATEAI-Q011",
  "C2-D4-O10-PRIVATEAI-Q012",
];

describe("C2-D4 Operational Procedures audit (2026-11-30)", () => {
  it("every rationale names a fact (25+ characters)", () => {
    const weak = C2_D4_QUESTIONS.flatMap((q) =>
      q.choices.filter((c) => c.rationale.length < 25).map((c) => `${q.id}/${c.id}`),
    );
    expect(weak).toEqual([]);
  });

  it("no distractor rationale tells the learner to pick a letter", () => {
    const bad = C2_D4_QUESTIONS.flatMap((q) =>
      q.choices
        .filter((c) => !q.correct.includes(c.id) && /pick [a-e]\b/i.test(c.rationale))
        .map((c) => `${q.id}/${c.id}`),
    );
    expect(bad).toEqual([]);
  });

  it("does not teach a numbered 3.1 repair ladder or call Quick Assist third-party", () => {
    const lessons = lessonBlob();
    expect(lessons).not.toMatch(/3\.1 ladder/);
    expect(lessons).not.toMatch(/Third-party screen share\*\* \(Quick Assist/);
    expect(lessons).toMatch(/Quick Assist is a first-party/);
    expect(lessons).toMatch(/does not list Microsoft Remote Assistance/);
    expect(byId("C2-D4-O10-AIPOLICY-Q010")!.choices.find((c) => c.id === "b")!.rationale).toMatch(
      /does not publish a numbered repair ladder/,
    );
  });

  it("keeps MSDS on objective 4.5 and SDS on the acronym list", () => {
    const lessons = lessonBlob();
    expect(lessons).toMatch(/Objective 4\.5 still prints/);
    expect(lessons).toMatch(/acronym list prints \*\*SDS\*\*/);
    const msds = ACRONYMS.find((a) => a.acronym === "MSDS")!;
    const sds = ACRONYMS.find((a) => a.acronym === "SDS")!;
    expect(msds.blurb).toMatch(/Objective 4\.5 still prints/);
    expect(sds.blurb).toMatch(/acronym list prints SDS/);
    expect(sds.blurb).toMatch(/Objective 4\.5 still prints MSDS/);
  });

  it("does not treat an unplugged chassis as earth ground", () => {
    const lessons = lessonBlob();
    expect(lessons).toMatch(/plugged into a grounded outlet/);
    expect(lessons).toMatch(/unplugged on a wooden table is not earth ground/);
  });

  it("does not claim the five AI practice patterns are a published exam list", () => {
    const q = byId("C2-D4-O10-HALLUCINATION-Q012")!;
    expect(q.stem).not.toMatch(/scenarios to judge are/);
    expect(q.explanation).toMatch(/does not publish them as a numbered list/);
    expect(q.explanation).not.toMatch(/exam will dress/);
    expect(lessonBlob()).not.toMatch(/exam will dress them/);
  });

  it("splits backup-job cadence from the official testing Frequency bullet", () => {
    expect(byId("C2-D4-O3-321-Q005")!.explanation).toMatch(/nested under Backup testing/);
    expect(byId("C2-D4-O3-321-Q004")!.stem).not.toMatch(/complete a basic 3-2-1 example/);
    expect(byId("C2-D4-O3-321-Q004")!.explanation).toMatch(/not extra numbers/);
  });

  it("retail-key item is personal versus corporate, not perpetual", () => {
    const rationale = byId("C2-D4-O6-EULA-Q001")!.choices.find((c) => c.id === "a")!.rationale;
    expect(rationale).toMatch(/Personal-use and corporate-use/);
    expect(rationale).not.toMatch(/Perpetual vs personal/);
  });

  it("NDA distractor does not announce that it is wrong", () => {
    const choice = byId("C2-D4-O6-PII-Q005")!.choices.find((c) => c.id === "b")!;
    expect(choice.text).not.toMatch(/actually still no/);
    expect(choice.rationale).not.toMatch(/pick a/);
  });

  it("WinRM item asks about the listener, not a giveaway Linux aside", () => {
    const q = byId("C2-D4-O9-WINRM-Q003")!;
    expect(q.stem).toMatch(/WinRM listener/);
    const linux = q.choices.find((c) => c.id === "b")!;
    expect(linux.text).not.toMatch(/wait,/);
    expect(q.correct).toEqual(["a"]);
  });

  it("privacy lesson no longer cites the phishing source", () => {
    const lesson = C2_D4_LESSONS.find((l) => l.id === "C2-D4-O6-L1")!;
    expect(lesson.sources).toEqual(["c2-obj-3.0"]);
  });

  it("gap bullets now have a practice-pool item, and prior holdout stays holdout", () => {
    const rows = buildCoverage().filter((r) => r.objectiveId.startsWith("C2-D4-"));
    const practice = new Set(rows.flatMap((r) => r.quizQuestionIds));
    const holdout = new Set(
      rows.flatMap((r) => r.reviewQuestionIds.filter((id) => !r.quizQuestionIds.includes(id))),
    );
    const expected: Record<string, RegExp> = {
      "C2-D4-O1-SLA-Q007": /internal SLA/,
      "C2-D4-O7-DIFFICULT-Q013": /business casual/,
      "C2-D4-O8-PS1-Q008": /remap/,
      "C2-D4-O8-BAT-Q007": /Inadvertently changing system settings/,
      "C2-D4-O9-RDP-Q007": /Videoconferencing software/,
      "C2-D4-O9-RMM-Q006": /Desktop management software/,
      "C2-D4-O10-AIPOLICY-Q013": /Application integration/,
    };
    for (const [id, re] of Object.entries(expected)) {
      const q = byId(id);
      expect(q, id).toBeDefined();
      expect(keyText(id), id).toMatch(re);
      expect(practice.has(id), id).toBe(true);
      expect(holdout.has(id), id).toBe(false);
      expect(q!.objectiveId, id).toBe(id.split("-").slice(0, 3).join("-"));
      expect(q!.sourceBasis, id).toBe("c2-obj-3.0");
      for (const c of q!.choices) expect(c.rationale.length, `${id}/${c.id}`).toBeGreaterThanOrEqual(40);
    }
    expect(keyText("C2-D4-O7-DIFFICULT-Q013")).toMatch(/open-ended question/);
    expect(keyText("C2-D4-O7-DIFFICULT-Q013")).toMatch(/do not dismiss/);
    expect(keyText("C2-D4-O7-DIFFICULT-Q013")).toMatch(/follow up/);
    expect(keyText("C2-D4-O10-AIPOLICY-Q013")).toMatch(/data source/i);
    for (const id of PRIOR_HOLDOUT) {
      expect(holdout.has(id), id).toBe(true);
      expect(practice.has(id), id).toBe(false);
    }
  });

  it("does not rebalance existing answer letters", () => {
    expect(byId("C2-D4-O1-TICKET-Q001")!.correct).toEqual(["a"]);
    expect(byId("C2-D4-O3-INCR-Q001")!.correct).toEqual(["a"]);
    expect(byId("C2-D4-O3-321-Q004")!.correct).toEqual(["a", "b"]);
    expect(byId("C2-D4-O6-PII-Q005")!.correct).toEqual(["a"]);
    expect(byId("C2-D4-O10-HALLUCINATION-Q012")!.correct).toEqual(["a"]);
    const preexisting = C2_D4_QUESTIONS.filter((q) => !q.id.endsWith("-Q013") && q.id !== "C2-D4-O1-SLA-Q007" && q.id !== "C2-D4-O8-PS1-Q008" && q.id !== "C2-D4-O8-BAT-Q007" && q.id !== "C2-D4-O9-RDP-Q007" && q.id !== "C2-D4-O9-RMM-Q006");
    const single = preexisting.filter((q) => q.correct.length === 1);
    const onA = single.filter((q) => q.correct[0] === "a").length;
    expect(onA).toBe(single.length);
  });

  it("SSH and VPN glossary rows include Core 2 objective 4.9", () => {
    expect(ACRONYMS.find((a) => a.acronym === "SSH")!.objectiveIds).toContain("C2-D4-O9");
    expect(ACRONYMS.find((a) => a.acronym === "VPN")!.objectiveIds).toContain("C2-D4-O9");
    expect(ACRONYMS.find((a) => a.acronym === "VNC")!.blurb).toMatch(/Virtual Network Computer/);
  });
});
