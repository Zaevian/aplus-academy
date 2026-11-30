import { expect, test } from "@playwright/test";
import { ELECTRICAL_LESSONS, getElectricalQuestion } from "@/content/electrical";
import { displayedChoices } from "@/lib/choice-order";
import { ELECTRICAL_NOVICE_LESSON } from "@/lib/electrical-progress";

test("Electrical review and competency exam render", async ({ page }) => {
  await page.goto("/electrical/review");
  await expect(page.getByRole("heading", { name: "Review queue" })).toBeVisible();
  await expect(page.getByText("A+ review stays on its own page.")).toBeVisible();
  await page.goto("/electrical/exam");
  await expect(page.getByRole("heading", { name: "Competency exam" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Score this sitting" })).toBeVisible();
  await expect(page.getByText("This sitting does not record the rank.")).toHaveCount(0);
});

test("Electrical exam does not put the key first on every item", async ({ page }) => {
  const lesson = ELECTRICAL_LESSONS.find((item) => item.id === ELECTRICAL_NOVICE_LESSON);
  const graded = lesson?.parts.find((part) => part.kind === "check" && part.role === "graded");
  if (!lesson || !graded || graded.kind !== "check") throw new Error("missing Level 1 graded check");
  const questions = graded.questionIds.map((id) => {
    const question = getElectricalQuestion(id);
    if (!question) throw new Error(id);
    return question;
  });
  await page.goto("/electrical/exam");
  const items = page.locator("ol > li");
  await expect(items).toHaveCount(questions.length);
  let firstIsKey = 0;
  for (let index = 0; index < questions.length; index += 1) {
    const question = questions[index]!;
    const shown = displayedChoices(question.id, question.choices);
    const key = question.choices.find((choice) => choice.id === question.correct[0])?.text ?? "";
    const labels = items.nth(index).locator("label");
    await expect(labels.first()).toHaveText(shown[0]?.text ?? "");
    if ((await labels.first().innerText()).trim() === key) firstIsKey += 1;
  }
  expect(firstIsKey).toBeLessThan(questions.length);
});

test("Electrical theme buttons set light and dark", async ({ page }) => {
  await page.goto("/electrical");
  await page.getByRole("button", { name: "Dark", exact: true }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.getByRole("button", { name: "Light", exact: true }).click();
  await expect(page.locator("html")).not.toHaveClass(/dark/);
});

test("Electrical Level 1 is reachable and A+ lesson 1 still renders", async ({ page }) => {
  await page.goto("/electrical");
  await expect(page.getByRole("heading", { name: "Electrical Academy" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Charge and the coulomb" })).toBeVisible();
  const algebra = page.getByRole("listitem").filter({ hasText: "Solving for one variable without dropping units" });
  await expect(algebra).toContainText("Locked until EL-L01-M02-L01");
  await page.goto("/electrical/formulas");
  await expect(page.getByRole("heading", { name: "Formula library" })).toBeVisible();
  await expect(page.getByText("F = k q1 q2 / r², k = 8.99×10⁹")).toBeVisible();
  await expect(page.getByText("sine RMS = peak / √2", { exact: true })).toBeVisible();
  await expect(page.getByText("Zbase = Vbase² / Sbase", { exact: true })).toBeVisible();
  await page.goto("/electrical/tools");
  await expect(page.getByRole("heading", { name: "Unit tools" })).toBeVisible();
  await page.getByRole("button", { name: "Convert", exact: true }).click();
  await expect(page.getByText("SI value of 2.2 k: 2200")).toBeVisible();
  await page.getByRole("button", { name: "Convert peak to RMS" }).click();
  await expect(page.getByText("Sine RMS: 7.07")).toBeVisible();
  await page.goto("/electrical/labs/coulomb");
  await expect(page.getByRole("heading", { name: "Coulomb's law" })).toBeVisible();
  await page.goto("/electrical");
  await page.getByRole("link", { name: "Charge and the coulomb" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Charge and the coulomb" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Why this exists" })).toBeVisible();
  await expect(page.getByText("The next parts stay closed")).toBeVisible();

  await page.goto("/a-plus/course/core-1/domain-1/1-1-laptop-hardware/laptop-battery-keyboard");
  await expect(
    page.getByRole("heading", { name: "Laptop serviceability, batteries, and keyboards" }),
  ).toBeVisible();
});

test("Storage labs, the feeder lab, and prep are published", async ({ page }) => {
  await page.goto("/electrical/prep");
  await expect(page.getByRole("heading", { name: "Certification prep" })).toBeVisible();
  await expect(page.getByText("not licenses to install", { exact: false })).toBeVisible();
  await page.goto("/electrical/labs/battery");
  await expect(page.getByRole("heading", { name: "Coulomb counting" })).toBeVisible();
  await expect(page.locator("main")).toContainText("does not open a pack");
  await page.getByLabel("State of charge").fill("0.4");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.locator("main")).toContainText("0.4");
  await page.goto("/electrical/labs/buck");
  await expect(page.getByRole("heading", { name: "Buck voltage and ripple" })).toBeVisible();
  await page.getByLabel("Output voltage in volts").fill("6");
  await page.getByLabel("Current ripple in amperes").fill("0.3");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.locator("main")).toContainText("6 V and 0.3 A");
  await page.goto("/electrical/labs/inverter");
  await page.getByLabel("Fundamental peak in volts").fill("80");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.locator("main")).toContainText("80 V peak");
  await page.goto("/electrical/labs/pv-curve");
  await page.getByLabel("Current at 0 V, in amperes").fill("0.8");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.locator("main")).toContainText("0.8 A");
  await page.goto("/electrical/labs/feeder");
  await page.getByLabel("Current in amperes").fill("10");
  await page.getByLabel("Drop in volts").fill("2");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.locator("main")).toContainText("10 A and 2 V");
  await page.goto("/electrical/labs/ev");
  await page.getByLabel("Trip energy in kilowatt-hours").fill("30");
  await page.getByLabel("Charge time in hours").fill("3");
  await page.getByLabel("Feeder current in amperes").fill("41.7");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.locator("main")).toContainText("30 kWh, 3 hours");
  await page.goto("/electrical/labs/fault");
  await page.getByLabel("Fault current in per-unit").fill("5");
  await page.getByLabel("Fault current in kiloamperes").fill("20.9");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.locator("main")).toContainText("5 pu and about 20.9 kA");
  await page.goto("/electrical/lessons/sampling-nyquist");
  await expect(page.getByRole("heading", { name: "Sampling and the Nyquist rate" })).toBeVisible();
  await page.goto("/electrical/labs/city");
  await expect(page.locator("main")).toContainText("does not recommend a substation");
  await page.getByLabel("Daily energy in kilowatt-hours").fill("2000000");
  await page.getByLabel("Peak power in kilowatts").fill("166667");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.locator("main")).toContainText("2,000,000 kWh/day");
  await page.goto("/electrical/flashcards");
  await expect(page.getByRole("heading", { name: "Flashcards" })).toBeVisible();
  const missing = await page.goto("/electrical/lessons/not-a-published-lesson");
  expect(missing?.status()).toBe(404);
});
