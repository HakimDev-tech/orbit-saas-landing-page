import { test, expect } from "@playwright/test";
test("product landing page presents the workflow concept clearly", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Less chasing/ })).toBeVisible();
  await expect(page.getByText("WORKSPACE / OVERVIEW")).toBeVisible();
  await expect(page.getByText("PREVIEW DATA ONLY")).toBeVisible();
  await expect(page.getByRole("link", { name: /HK Labs/ })).toHaveAttribute("href", "https://hakimtech.vercel.app/");
});
test("workspace preview remains within a mobile viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Less chasing/ })).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(overflow).toBe(false);
});