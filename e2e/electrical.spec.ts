import { expect, test } from "@playwright/test";

test("Electrical Level 1 is reachable and A+ lesson 1 still renders", async ({ page }) => {
  await page.goto("/electrical");
  await expect(page.getByRole("heading", { name: "Electrical Academy" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Charge and the coulomb" })).toBeVisible();
  await page.getByRole("link", { name: "Charge and the coulomb" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Charge and the coulomb" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Why this exists" })).toBeVisible();
  await expect(page.getByText("The next parts stay closed")).toBeVisible();

  await page.goto("/a-plus/course/core-1/domain-1/1-1-laptop-hardware/laptop-battery-keyboard");
  await expect(
    page.getByRole("heading", { name: "Laptop serviceability, batteries, and keyboards" }),
  ).toBeVisible();
});
