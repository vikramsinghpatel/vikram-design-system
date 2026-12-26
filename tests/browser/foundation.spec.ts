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
  await expect(search).toHaveAttribute("aria-label", "Search commands");
  await expect(search).toHaveClass(/focus-visible:ring-inset/);
  await expect.poll(async () => (await search.boundingBox())?.height).toBe(40);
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

test("mobile navigation closes on Escape and restores its trigger", async ({ page }) => {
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

test("dialog, alert dialog and drawer previews open and close correctly", async ({ page }) => {
  await page.goto("/components/dialog");
  const dialogTrigger = page.getByRole("button", { name: "Open dialog" });
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await dialogTrigger.click();
  await expect(page.getByRole("dialog", { name: "Confirm changes" })).toBeVisible();
  await page.getByRole("button", { name: "Close dialog" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);

  await page.goto("/components/alert-dialog");
  const alertTrigger = page.getByRole("button", { name: "Delete workspace" });
  await expect(page.getByRole("alertdialog")).toHaveCount(0);
  await alertTrigger.click();
  await expect(page.getByRole("alertdialog", { name: "Delete workspace?" })).toBeVisible();
  await page.getByRole("button", { name: "Cancel" }).click();
  await expect(page.getByRole("alertdialog")).toHaveCount(0);

  await page.goto("/components/drawer");
  const drawerTrigger = page.getByRole("button", { name: "Open drawer" });
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await drawerTrigger.click();
  await expect(page.getByRole("dialog", { name: "Product details" })).toBeVisible();
  await page.getByRole("button", { name: "Close panel" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
});
 
test("unknown routes render a useful 404 page instead of redirecting home", async ({ page }) => {
  await page.goto("/unknown-route");
  await expect(page).toHaveURL(/\/unknown-route$/);
  await expect(page.getByRole("heading", { name: "We couldn’t find that page" })).toBeVisible();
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

  const routes = [
    "/branding",
    "/foundations",
    "/tokens",
    "/guidelines",
    "/developers",
    "/components",
    "/components/button",
    "/unknown-route",
  ];
  for (const route of routes) {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    const blocking = results.violations.filter((violation) => ["critical", "serious"].includes(violation.impact ?? ""));
    expect(blocking, `${route}: ${blocking.map((item) => item.id + " (" + item.nodes.length + ")").join(", ")}`).toEqual([]);
  }
});
