import { expect, test } from "@playwright/test";

test("idea board loads and creates an idea", async ({ page }) => {
  await page.goto("/workflow-demo");
  await expect(page.getByRole("heading", { name: "Idea Board" })).toBeVisible();
  await expect(page.getByText("把数据分析问题变成可执行的 AI 工作流")).toBeVisible();
  await page.getByLabel("idea title").fill("我的第一个 AI 产品");
  await page.getByRole("button", { name: "添加" }).click();
  await expect(page.getByText("我的第一个 AI 产品")).toBeVisible();
  await expect(page.getByRole("status")).toHaveText("已创建");
});
