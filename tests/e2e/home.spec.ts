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
  await page.goto("/writing");
  await expect(page.getByText("用户路径分析，先从问题选择模型")).toBeVisible();
  await page.getByRole("button", { name: "数据实践" }).click();
  await expect(page.getByText("埋点设计之前，先把业务问题说清楚")).toBeVisible();
});

test("project story pages render lifecycle narrative", async ({ page }) => {
  for (const path of ["/projects/voice-assistant-growth", "/projects/card-retention", "/projects/member-lifecycle"]) {
    await page.goto(path);
    await expect(page.getByText("PROJECT LIFECYCLE")).toBeVisible();
    await expect(page.getByRole("button", { name: /01/ }).first()).toBeVisible();
    await expect(page.getByText("结果沉淀为下一次判断")).toBeVisible();
  }
});
