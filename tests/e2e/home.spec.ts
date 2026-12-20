import { expect, test } from "@playwright/test";

test("personal brand home and health API are available", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /把复杂问题/ })).toBeVisible();
  await expect(page.getByText("代表性项目")).toBeVisible();
  const response = await request.get("/api/health");
  expect(response.ok()).toBeTruthy();
  expect((await response.json()).status).toBe("ok");
});

test("core navigation pages are reachable", async ({ page }) => {
  for (const path of ["/about", "/experience", "/projects", "/writing", "/writing/ai-analysis-agent-notes", "/contact"]) {
    await page.goto(path);
    await expect(page.locator("main")).toBeVisible();
  }
});
