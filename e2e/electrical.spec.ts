import { expect, test } from "@playwright/test";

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
