import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { patternGroups, templateGroups } from "../src/config/navigation";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("portal routes between primary sections", async ({ page }) => {
  await expect(page.getByRole("heading", { name: "One system. Every product." })).toBeVisible();
  await page.getByRole("link", { name: "Components", exact: true }).first().click();
  await expect(page).toHaveURL(new RegExp("/components/button$"));
  await expect(page.getByRole("heading", { name: "Button", exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Patterns", exact: true }).first().click();
  await expect(page).toHaveURL(new RegExp("/patterns/searchable-directory$"));
  await expect(page.locator("main h1", { hasText: "Searchable directory" })).toBeVisible();
});

test("appearance controls update the active theme", async ({ page }) => {
  const root = page.locator("[data-theme]");
  for (const mode of ["light", "dark", "system"]) {
    const appearanceButton = page.getByRole("button", { name: `${mode} appearance` });
    await appearanceButton.click();
    await expect(appearanceButton).toHaveAttribute("aria-pressed", "true");
    if (mode !== "system") await expect(root).toHaveAttribute("data-theme", mode);
  }
});

test("component navigation opens a dedicated reference page", async ({ page }) => {
  await page.getByRole("link", { name: "Components", exact: true }).first().click();
  await expect(page).toHaveURL(new RegExp("/components/button$"));
  await page.getByRole("navigation", { name: "Component navigation" }).getByRole("link", { name: "Input", exact: true }).click();
  await expect(page).toHaveURL(new RegExp("/components/input$"));
  await expect(page.getByRole("heading", { name: "Input", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Load interactive playground" })).toBeVisible();
  await expect(page.getByText("Code playground")).toHaveCount(0);
  await page.getByRole("button", { name: "Load interactive playground" }).click();
  await expect(page.getByText("Code playground")).toBeVisible();
  await expect(page.getByText("Preview", { exact: true })).toBeVisible();
});

test("layout does not overflow at mobile and desktop viewports", async ({ page }) => {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await document.fonts.load('16px "Material Symbols Rounded"');
  });

  for (const width of [360, 390, 768, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const dimensions = await page.evaluate(() => {
      const viewportWidth = document.documentElement.clientWidth;
      const overflowingElements = Array.from(document.querySelectorAll<HTMLElement>("body *"))
        .map((element) => {
          const rect = element.getBoundingClientRect();
          return {
            tag: element.tagName.toLowerCase(),
            className: typeof element.className === "string" ? element.className : "",
            text: element.innerText?.trim().slice(0, 60) ?? "",
            left: Math.round(rect.left),
            right: Math.round(rect.right),
            width: Math.round(rect.width),
          };
        })
        .filter((element) => element.width > 0 && (element.left < 0 || element.right > viewportWidth + 1))
        .sort((a, b) => b.right - a.right)
        .slice(0, 8);
      return {
        documentWidth: document.documentElement.scrollWidth,
        viewportWidth,
        overflowingElements,
      };
    });
    expect(
      dimensions.documentWidth,
      `horizontal overflow at ${width}px: ${JSON.stringify(dimensions.overflowingElements)}`,
    ).toBeLessThanOrEqual(dimensions.viewportWidth);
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
    console.warn(
      "Serious accessibility findings to review:\\n" +
        JSON.stringify(
          serious.map((item) => ({
            id: item.id,
            help: item.help,
            nodes: item.nodes.map((node) => ({
              target: node.target,
              html: node.html,
              failureSummary: node.failureSummary,
            })),
          })),
          null,
          2,
        ),
    );
  }
});

test("every registered pattern has a dedicated preview route", async ({ page }) => {
  const patternIds = patternGroups.flatMap((group) => group.items.map((item) => item.id));

  for (const patternId of patternIds) {
    await page.goto(`/patterns/${patternId}`);
    await expect(page.locator("article")).toHaveCount(1);
    await expect(page.locator("article")).toBeVisible();
  }
});

test("template navigation exposes every implemented template", async ({ page }) => {
  const templateIds = templateGroups.flatMap((group) => group.items.map((item) => item.id));

  for (const templateId of templateIds) {
    await page.goto(`/templates/${templateId}`);
    await expect(page.locator("main h1")).toBeVisible();
    await expect(page).toHaveURL(new RegExp(`/templates/${templateId}$`));
  }
});
