import { expect, test } from "@playwright/test";

const LESSON =
  "/course/core-1/domain-1/1-1-laptop-hardware/laptop-battery-keyboard";

test("the landing page links to A+ and to Electrical Level 1", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "Academy" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "A+ Academy" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Electrical Academy" })).toBeVisible();
  await expect(page.getByText("In development")).toHaveCount(0);
  await expect(page.getByRole("link", { name: /Electrical Academy/ })).toHaveAttribute(
    "href",
    "/electrical",
  );
  await expect(page.getByRole("link", { name: /A\+ Academy/ })).toHaveAttribute("href", "/a-plus");
});

test("old A+ deep links redirect permanently onto /a-plus", async ({ request }) => {
  const response = await request.get(LESSON, { maxRedirects: 0 });
  expect(response.status()).toBe(308);
  expect(response.headers().location).toBe(`/a-plus${LESSON}`);
});

test("tts rejects a null JSON body", async ({ request }) => {
  const response = await request.post("/api/tts", {
    data: "null",
    headers: { "content-type": "application/json" },
  });
  expect(response.status()).toBe(400);
});
