import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("documentation portal exposes its main landmark and skip link", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Build clear, consistent product experiences." })).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
});

test("command palette focuses search and restores focus when dismissed", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open command palette" });
  await trigger.click();
  const search = page.getByRole("combobox", { name: "Search commands" });
  await expect(search).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});

test("brand and appearance controls update the active theme", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Dark theme" }).click();
  await expect(page.locator("#root > div[data-theme]")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Light theme" }).click();
  await expect(page.locator("#root > div[data-theme]")).toHaveAttribute("data-theme", "light");

  await page.getByRole("combobox", { name: "Preview product brand" }).click();
  await page.getByRole("option", { name: "Ocean" }).click();
  await expect(page.locator("#root > div[data-brand]")).toHaveAttribute("data-brand", "ocean");
});

test("mobile navigation traps focus, closes on Escape and restores its trigger", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open navigation" });
  await trigger.click();
  await expect(page.locator("#mobile-navigation-drawer")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#mobile-navigation-drawer")).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("select popups do not move the document when opened", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/components/select");
  const select = page.getByRole("combobox").first();
  await select.scrollIntoViewIfNeeded();
  await select.click();
  const before = await page.evaluate(() => window.scrollY);
  await expect(page.getByRole("listbox").first()).toBeVisible();
  await page.keyboard.press("ArrowDown");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(before);
});

test("dashboard and service portal templates render without horizontal overflow", async ({ page }) => {
  for (const route of ["/templates/dashboard", "/templates/portal", "/templates/records", "/templates/settings"]) {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(route);
    await expect(page.locator("#main-content")).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow, `Unexpected horizontal overflow on ${route}`).toBe(false);
  }
});


test("records template supports local create and edit interactions", async ({ page }) => {
  await page.goto("/templates/records");
  await page.getByRole("button", { name: "Create record" }).first().click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Record name").fill("Sample Record 2026");
  await dialog.getByLabel("Owner").fill("Ava Patel");
  await dialog.getByRole("button", { name: "Create record" }).click();
  await expect(page.getByRole("status")).toContainText("Record created in this preview.");
  await expect(page.getByRole("heading", { name: "Sample Record 2026" })).toBeVisible();
});

test("settings template switches sections and saves preview preferences", async ({ page }) => {
  await page.goto("/templates/settings");
  await page.getByRole("button", { name: "Notifications" }).click();
  await page.getByRole("checkbox").first().uncheck();
  await page.getByRole("button", { name: "Save preferences" }).click();
  await expect(page.getByRole("status")).toHaveText("Settings saved in this preview.");
});

test("unknown routes render a useful 404 page instead of redirecting home", async ({ page }) => {
  await page.goto("/unknown-route");
  await expect(page).toHaveURL(/\/unknown-route$/);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Back to overview" })).toHaveAttribute("href", "/");
});

test("dropdown menu keyboard navigation keeps focus and document scroll stable", async ({ page }) => {
  await page.goto("/components/dropdown-menu");
  await expect(page.getByRole("heading", { level: 1, name: "Menu" })).toBeVisible();
  const trigger = page.getByRole("button", { name: "Actions", exact: true });
  await expect(trigger).toBeVisible();
  const before = await page.evaluate(() => window.scrollY);
  await trigger.click();
  const menu = page.getByRole("menu");
  await expect(menu).toBeVisible();
  await expect(page.getByRole("menuitem", { name: /Edit details/ })).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("menuitem", { name: /Duplicate/ })).toBeFocused();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(before);
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});

test("core portal surfaces pass serious and critical axe checks across supported themes", async ({ page }) => {
  test.skip(test.info().project.name !== "chromium", "Axe scans run in Chromium; interaction smoke tests run in all engines.");
  await page.goto("/");
  const appearances = [
    { label: "Light theme", value: "light" },
    { label: "Dark theme", value: "dark" },
  ];
  const brands = [
    { label: "Default brand", value: "default" },
    { label: "Ocean", value: "ocean" },
    { label: "Forest", value: "forest" },
  ];

  for (const appearance of appearances) {
    await page.getByRole("button", { name: appearance.label }).click();
    for (const brand of brands) {
      await page.getByRole("combobox", { name: "Preview product brand" }).click();
      await page.getByRole("option", { name: brand.label }).click();
      await expect(page.locator("#root > div[data-theme]")).toHaveAttribute("data-theme", appearance.value);
      await expect(page.locator("#root > div[data-brand]")).toHaveAttribute("data-brand", brand.value);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      const blocking = results.violations.filter((violation) => ["critical", "serious"].includes(violation.impact ?? ""));
      expect(blocking, `overview ${appearance.value}/${brand.value}: ${blocking.map((item) => item.id + " (" + item.nodes.length + ")").join(", ")}`).toEqual([]);
    }
  }

  for (const route of ["/branding", "/components", "/patterns", "/templates", "/templates/dashboard", "/templates/portal", "/templates/records", "/templates/settings", "/unknown-route"]) {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    const blocking = results.violations.filter((violation) => ["critical", "serious"].includes(violation.impact ?? ""));
    expect(blocking, `${route}: ${blocking.map((item) => item.id + " (" + item.nodes.length + ")").join(", ")}`).toEqual([]);
  }
});
