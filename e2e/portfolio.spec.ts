import { test, expect } from "@playwright/test";
test("product landing page presents the workflow concept clearly", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Less chasing/ })).toBeVisible();
  await expect(page.getByText("WORKSPACE / OVERVIEW")).toBeVisible();
  await expect(page.getByText("PREVIEW DATA ONLY")).toBeVisible();
  await expect(page.getByRole("link", { name: /HK Labs/ })).toHaveAttribute("href", "https://hakimtech.vercel.app/");
});
test("workflow builder supports a local draft and prototype state", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Workflow builder/ }).click();
  await expect(page).toHaveURL(/\/builder$/);
  await expect(page.getByRole("heading", { name: /Make the steps/ })).toBeVisible();
  await page.getByRole("button", { name: /Add step/ }).click();
  await expect(page.getByText("4 STEPS")).toBeVisible();
  await page.getByRole("button", { name: "Save local draft" }).click();
  await expect(page.getByRole("status")).toContainText("Draft saved");
  await page.getByRole("button", { name: /Enable prototype/ }).click();
  await expect(page.getByRole("status")).toContainText("Prototype workflow enabled");
});
test("landing page has no horizontal overflow from 320px to 1920px", async ({ page }) => {
  for (const width of [320, 360, 390, 430, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow, `horizontal overflow at ${width}px`).toBe(false);
  }
});