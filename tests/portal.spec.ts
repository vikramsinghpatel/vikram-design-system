import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("portal loads and primary sections are reachable", async ({ page }) => {
  await expect(page.getByRole("heading", { name: "One system. Every product." })).toBeVisible();
  await page.getByRole("button", { name: "Components", exact: true }).click();
  await expect(page.locator("#components")).toBeInViewport();
  await page.getByRole("button", { name: "Patterns", exact: true }).click();
  await expect(page.locator("#patterns")).toBeInViewport();
});

test("appearance controls update the active theme", async ({ page }) => {
  const root = page.locator("[data-theme]");
  for (const mode of ["light", "dark", "system"]) {
    await page.getByRole("button", { name: `${mode} appearance` }).click();
    await expect(page.getByRole("button", { name: `${mode} appearance` })).toHaveAttribute("aria-pressed", "true");
    if (mode !== "system") await expect(root).toHaveAttribute("data-theme", mode);
  }
});

test("dialog opens and closes with Escape", async ({ page }) => {
  await page.getByRole("button", { name: "Components", exact: true }).click();
  await page.getByRole("button", { name: "Open dialog" }).click();
  const dialog = page.getByRole("dialog", { name: "Confirm changes" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
});

test("layout does not overflow at mobile and desktop viewports", async ({ page }) => {
  for (const width of [360, 390, 768, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(dimensions.viewportWidth);
  }
});

test("core portal has no critical automated accessibility violations", async ({ page }) => {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  const critical = results.violations.filter((violation) => violation.impact === "critical");
  expect(critical, critical.map((item) => `${item.id}: ${item.help}`).join("\n")).toEqual([]);
  const serious = results.violations.filter((violation) => violation.impact === "serious");
  if (serious.length) {
    console.warn("Serious accessibility findings to review:", serious.map((item) => ({ id: item.id, help: item.help, nodes: item.nodes.length })));
  }
});
