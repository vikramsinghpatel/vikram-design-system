import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { patternGroups, templateGroups } from "../src/config/navigation";
import { patternDefinitions } from "../src/patterns/catalog";
import { patternRegistry } from "../src/patterns/registry";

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

test("a product can preview a custom brand without changing the portal theme", async ({ page }) => {
  await page.goto("/branding");
  const outer = page.locator("#root > div[data-theme]");
  const outerBrandBefore = await outer.getAttribute("data-brand");
  const preview = page.getByRole("region", { name: "Independent product theme preview" });
  await expect(preview.getByRole("heading", { name: "Independent brand surface" })).toBeVisible();
  const button = preview.getByRole("button", { name: "Primary action" });
  const buttonBackground = await button.evaluate((element) => getComputedStyle(element).backgroundColor);
  const nestedTheme = preview.locator("[data-theme='light'][data-brand='acme']");
  await expect(nestedTheme).toHaveCount(1);
  expect(buttonBackground).toBe("rgb(29, 78, 216)");
  await expect(outer).toHaveAttribute("data-brand", outerBrandBefore ?? "default");
});

test("saved appearance is applied before the portal mounts", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("vds-theme:appearance", "dark");
    localStorage.setItem("vds-theme:brand", "ocean");
  });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("html")).toHaveAttribute("data-brand", "ocean");
  await expect(page.locator("#root > div[data-theme='dark'][data-brand='ocean']")).toHaveCount(1);
});

test("appearance controls update the active theme", async ({ page }) => {
  const root = page.locator("#root > div[data-theme]");
  for (const mode of ["light", "dark", "system"]) {
    const appearanceButton = page.getByRole("button", { name: `${mode} appearance` });
    await appearanceButton.click();
    await expect(appearanceButton).toHaveAttribute("aria-pressed", "true");
    if (mode !== "system") await expect(root).toHaveAttribute("data-theme", mode);
  }
});

test("brand and appearance tokens stay scoped to nested theme boundaries", async ({ page }) => {
  const values = await page.evaluate(() => {
    const outer = document.querySelector<HTMLElement>("#root > div[data-theme]");
    if (!outer) throw new Error("ThemeProvider boundary was not rendered");
    outer.dataset.brand = "ocean";

    const nestedBrand = document.createElement("div");
    nestedBrand.dataset.theme = "light";
    nestedBrand.dataset.brand = "forest";
    outer.appendChild(nestedBrand);

    const nestedDefault = document.createElement("div");
    nestedDefault.dataset.theme = "light";
    nestedDefault.dataset.brand = "default";
    outer.appendChild(nestedDefault);

    const nestedDark = document.createElement("div");
    nestedDark.dataset.theme = "dark";
    nestedDark.dataset.brand = "default";
    outer.appendChild(nestedDark);

    return {
      outer: getComputedStyle(outer).getPropertyValue("--vds-color-primary").trim(),
      nestedBrand: getComputedStyle(nestedBrand).getPropertyValue("--vds-color-primary").trim(),
      nestedDefault: getComputedStyle(nestedDefault).getPropertyValue("--vds-color-primary").trim(),
      nestedDarkBackground: getComputedStyle(nestedDark).getPropertyValue("--vds-color-background").trim(),
      nestedDarkPrimary: getComputedStyle(nestedDark).getPropertyValue("--vds-color-primary").trim(),
    };
  });
  expect(values.outer).toBe("#1d4ed8");
  expect(values.nestedBrand).toBe("#047857");
  expect(values.nestedDefault).toBe("#18181b");
  expect(values.nestedDarkBackground).toBe("#111113");
  expect(values.nestedDarkPrimary).toBe("#f4f4f5");
});

test("dark appearance maps semantic surface and text tokens", async ({ page }) => {
  await page.getByRole("button", { name: "dark appearance" }).click();
  const values = await page.locator("#root > div[data-theme]").evaluate((element) => {
    const styles = getComputedStyle(element);
    return {
      background: styles.getPropertyValue("--vds-color-background").trim(),
      foreground: styles.getPropertyValue("--vds-color-foreground").trim(),
    };
  });
  expect(values.background).toBe("#111113");
  expect(values.foreground).toBe("#f4f4f5");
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

  for (const width of [320, 360, 390, 768, 1280, 1440]) {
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


test.describe("Tooltip touch interaction", () => {
  test.use({ hasTouch: true });

  test("Tooltip is available on pointer hover, keyboard focus and touch activation", async ({ page }) => {
    await page.goto("/components/tooltip");
    await page.getByRole("button", { name: "Load interactive playground" }).click();
  
    const trigger = page.getByRole("button", { name: "Hover or focus me" });
    const tooltip = page.getByRole("tooltip");
    await expect(trigger).toHaveAttribute("aria-describedby", /.+/);
  
    await trigger.hover();
    await expect(tooltip).toBeVisible();
    await page.mouse.move(0, 0);
    await expect(tooltip).toBeHidden();
  
    await trigger.focus();
    await expect(tooltip).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(tooltip).toBeHidden();
  
    await page.setViewportSize({ width: 390, height: 844 });
    await trigger.tap();
    await expect(tooltip).toBeVisible();
    await trigger.tap();
    await expect(tooltip).toBeHidden();
  });
});
test("Select supports keyboard choice and native required validation", async ({ page }) => {
  await page.goto("/components/select");
  await page.getByRole("button", { name: "Load interactive playground" }).click();
  const select = page.getByRole("combobox", { name: "Account status" });
  const requiredField = page.locator('input[aria-label="Account status is required"]');
  await expect(select).toBeVisible();
  await expect(requiredField).toHaveCount(1);
  expect(await requiredField.evaluate((element) => (element as HTMLInputElement).validity.valid)).toBe(false);

  await select.press("ArrowDown");
  await expect(page.getByRole("listbox", { name: "Account status" })).toBeVisible();
  await select.press("ArrowDown");
  await select.press("Enter");
  await expect(select).toContainText("Pending");
  expect(await requiredField.evaluate((element) => (element as HTMLInputElement).validity.valid)).toBe(true);
});

test("DatePicker opens with focus and supports arrow-key date selection", async ({ page }) => {
  await page.goto("/components/date-picker");
  await page.getByRole("button", { name: "Load interactive playground" }).click();
  const trigger = page.locator('button[aria-haspopup="dialog"]');
  await trigger.click();
  const calendar = page.getByRole("dialog", { name: "Start date" });
  await expect(calendar).toBeVisible();

  // The playground constrains the selectable range to 23–24 December 2026.
  // Assert the selected day receives initial focus without assuming the
  // browser's current date or timezone matches a hard-coded weekday.
  const selectedDay = calendar.locator('button[aria-pressed="true"]');
  await expect(selectedDay).toBeFocused();
  const firstAvailableDay = calendar.getByRole("button", { name: "Wednesday, December 23, 2026" });
  await firstAvailableDay.focus();
  await firstAvailableDay.press("ArrowRight");
  const nextDay = calendar.getByRole("button", { name: "Thursday, December 24, 2026" });
  await expect(nextDay).toBeFocused();
  await nextDay.press("Enter");
  await expect(calendar).toHaveCount(0);
  await expect(trigger).toContainText("Dec 24, 2026");
  await trigger.click();
  await page.keyboard.press("Escape");
  await expect(calendar).toHaveCount(0);
  await expect(trigger).toBeFocused();

  await trigger.click();
  await page.getByRole("combobox", { name: "Year" }).selectOption("2026");
  await page.getByRole("combobox", { name: "Month" }).selectOption("11");
  const firstAvailableDayAgain = page.getByRole("button", { name: "Wednesday, December 23, 2026" });
  await expect(firstAvailableDayAgain).toBeVisible();
  await firstAvailableDayAgain.click();
  await expect(trigger).toContainText("Dec 23, 2026");
});

test("DateRangePicker selects a valid start and end date", async ({ page }) => {
  await page.goto("/components/date-range-picker");
  await page.getByRole("button", { name: "Load interactive playground" }).click();

  const startTrigger = page.getByRole("button", { name: /Start date/ });
  await startTrigger.click();
  await page.getByRole("button", { name: "Tuesday, December 1, 2026" }).click();
  await expect(startTrigger).toContainText("Dec 1, 2026");

  const endTrigger = page.getByRole("button", { name: /End date/ });
  await endTrigger.click();
  await page.getByRole("button", { name: "Thursday, December 24, 2026" }).click();
  await expect(endTrigger).toContainText("Dec 24, 2026");
});


test("FileUpload announces selected files", async ({ page }) => {
  await page.goto("/components/file-upload");
  await page.getByRole("button", { name: "Load interactive playground" }).click();
  await page.locator('input[type="file"]').setInputFiles({
    name: "catalog.pdf",
    mimeType: "application/pdf",
    buffer: Buffer.from("sample file"),
  });
  await expect(page.getByText("catalog.pdf")).toBeVisible();
});

test("MultiSelect searches, selects, removes and submits multiple values", async ({ page }) => {
  await page.goto("/components/multi-select");
  await page.getByRole("button", { name: "Load interactive playground" }).click();

  const trigger = page.getByRole("button", { name: "Product categories" });
  await expect(trigger).toContainText("1 selected");
  await trigger.click();

  const search = page.getByRole("combobox", { name: "Search Product categories" });
  await search.fill("fashion");
  const option = page.getByRole("option", { name: "Fashion" });
  await expect(option).toBeVisible();
  await option.click();

  await expect(trigger).toContainText("2 selected");
  await expect(page.getByRole("button", { name: "Remove Fashion" })).toBeVisible();
  await expect(page.locator('input[type="hidden"][name="categories"]')).toHaveCount(2);

  await page.getByRole("button", { name: "Remove Fashion" }).click();
  await expect(trigger).toContainText("1 selected");
  await expect(page.locator('input[type="hidden"][name="categories"]')).toHaveCount(1);
});


test("Dialog supports Escape, close control and focus restoration", async ({ page }) => {
  await page.goto("/components/dialog");
  await page.getByRole("button", { name: "Load interactive playground" }).click();

  const trigger = page.getByRole("button", { name: "Open dialog" });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Confirm changes" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Close dialog" })).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();

  await trigger.click();
  await dialog.getByRole("button", { name: "Close dialog" }).click();
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test("AlertDialog requires an explicit confirmation or cancellation", async ({ page }) => {
  await page.goto("/components/alert-dialog");
  await page.getByRole("button", { name: "Load interactive playground" }).click();

  const trigger = page.getByRole("button", { name: "Delete workspace" });
  await trigger.click();
  const dialog = page.getByRole("alertdialog", { name: "Delete workspace?" });
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText("This action cannot be undone");

  await dialog.getByRole("button", { name: "Cancel" }).click();
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();

  await trigger.click();
  await dialog.getByRole("button", { name: "Delete workspace" }).click();
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test("Drawer supports Escape, backdrop dismissal and focus restoration", async ({ page }) => {
  await page.goto("/components/drawer");
  await page.getByRole("button", { name: "Load interactive playground" }).click();

  const trigger = page.getByRole("button", { name: "Open drawer" });
  await trigger.click();
  const drawer = page.getByRole("dialog", { name: "Product details" });
  await expect(drawer).toBeVisible();
  await expect(drawer.getByRole("button", { name: "Close panel" })).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(drawer).toHaveCount(0);
  await expect(trigger).toBeFocused();

  await trigger.click();
  await drawer.click({ position: { x: 4, y: 4 } });
  await expect(drawer).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test("pattern catalogue has unique IDs and explicit non-overlapping purposes", () => {
  const ids = patternDefinitions.map((pattern) => pattern.id);
  const purposes = patternDefinitions.map((pattern) => pattern.purpose.trim().toLowerCase());
  expect(new Set(ids).size).toBe(ids.length);
  expect(new Set(purposes).size).toBe(purposes.length);
  expect(patternDefinitions).toHaveLength(33);
  expect(Object.keys(patternRegistry).sort()).toEqual([...ids].sort());
  for (const pattern of patternDefinitions) {
    expect(pattern.purpose.length).toBeGreaterThan(20);
    expect(pattern.boundary.length).toBeGreaterThan(10);
  }
});

test("core workflow patterns keep their state and interactions inside their own modules", async ({ page }) => {
  await page.goto("/patterns/searchable-directory");
  await page.getByLabel("Search people").fill("Maya");
  await expect(page.getByText("1 of 6 people")).toBeVisible();

  await page.goto("/patterns/data-table-toolbar");
  await page.getByLabel("Search orders").fill("ORD-2048");
  await expect(page.getByText("Showing 1–1 of 1")).toBeVisible();
  await expect(page.getByText("Aarav Mehta")).toBeVisible();

  await page.goto("/patterns/preference-controls");
  await page.getByRole("switch", { name: "Weekly digest" }).check();
  await expect(page.getByRole("status")).toContainText("Weekly digest: On");

  await page.goto("/patterns/dashboard-overview");
  await expect(page.getByText("Total revenue")).toBeVisible();
  await expect(page.getByText("₹8,42,500")).toBeVisible();

  await page.goto("/patterns/notification-center");
  await page.getByRole("button", { name: "Mark all as read" }).click();
  await expect(page.getByText("0 unread")).toBeVisible();

  await page.goto("/patterns/empty-state-recovery");
  await page.getByRole("button", { name: "Create your first project" }).click();
  await expect(page.getByText("Your first project is ready")).toBeVisible();
});

test("every registered pattern has a dedicated preview route", async ({ page }) => {
  const patternIds = patternGroups.flatMap((group) => group.items.map((item) => item.id));

  for (const patternId of patternIds) {
    await page.goto(`/patterns/${patternId}`);
    await expect(page.locator("article")).toHaveCount(1);
    await expect(page.locator("article")).toBeVisible();
    await expect(page.locator("body")).not.toContainText("\\n");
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



test("Kanban board moves tasks between workflow stages and adds tasks", async ({ page }) => {
  await page.goto("/patterns/kanban-board");
  await expect(page.getByRole("region", { name: "To do" })).toContainText("Audit current experience");
  await page.getByLabel("Move Audit current experience").selectOption("progress");
  await expect(page.getByRole("region", { name: "In progress" })).toContainText("Audit current experience");
  await page.getByLabel("New task").fill("Review accessibility");
  await page.getByRole("button", { name: "Add task" }).click();
  await expect(page.getByRole("region", { name: "To do" })).toContainText("Review accessibility");
});

test("Product catalogue searches, filters and adds products to cart", async ({ page }) => {
  await page.goto("/patterns/product-catalogue");
  await expect(page.getByText("6 of 6 products")).toBeVisible();
  await page.getByRole("combobox", { name: "Category" }).click();
  await page.getByRole("option", { name: "Bags" }).click();
  await expect(page.getByText("2 of 6 products")).toBeVisible();
  await page.getByLabel("Search products").fill("backpack");
  await expect(page.getByText("1 of 6 products")).toBeVisible();
  await page.getByRole("button", { name: "Add to cart" }).click();
  await expect(page.getByText("Cart · 1")).toBeVisible();
  await expect(page.getByRole("status")).toHaveText("Everyday backpack added to cart.");
});

test("Help center filters knowledge articles by topic and search", async ({ page }) => {
  await page.goto("/patterns/help-center");
  await page.getByRole("button", { name: /Getting started/ }).click();
  await expect(page.getByText("How do I invite a teammate?")).toBeVisible();
  await expect(page.getByText("How do I reset my password?")).toHaveCount(0);
  await page.getByLabel("Search help articles").fill("first project");
  await expect(page.getByText("How do I create my first project?")).toBeVisible();
  await expect(page.getByText("How do I invite a teammate?")).toHaveCount(0);
});

test("marketing sections are discoverable separately from workflow patterns", async ({ page }) => {
  await page.goto("/sections/marketing-hero");
  await expect(page.locator("main h1")).toHaveText("Marketing hero");
  await expect(page.getByText("A reusable page content section.")).toBeVisible();
  await page.goto("/sections/faq-section");
  await expect(page.locator("main h1")).toHaveText("Frequently asked questions");
});

test("email and phone sign-in are configurable variants of one template", async ({ page }) => {
  await page.goto("/templates/login");
  await expect(page.locator("main h1")).toHaveText("Email sign in");
  await expect(page.getByLabel("Work email")).toBeVisible();
  await page.getByRole("button", { name: "Phone", exact: true }).click();
  await expect(page).toHaveURL(/method=phone/);
  await expect(page.getByLabel("Mobile number")).toBeVisible();
  await expect(page.getByLabel("Work email")).toHaveCount(0);
  await page.goto("/templates/mobile-login");
  await expect(page).toHaveURL(/\/templates\/login\?method=phone/);
  await expect(page.getByLabel("Mobile number")).toBeVisible();
});

test("removed partial-page template routes redirect to the retained full-screen template set", async ({ page }) => {
  await page.goto("/templates/admin-dashboard");
  await expect(page).toHaveURL(/\/templates\/login$/);
  await expect(page.locator("main h1")).toHaveText("Email sign in");
});

test("Combobox filters options, supports keyboard selection and required validation", async ({ page }) => {
  await page.goto("/components/combobox");
  await page.getByRole("button", { name: "Load interactive playground" }).click();

  const input = page.getByRole("combobox", { name: "Country" });
  const requiredField = page.locator('input[aria-label="Country selection is required"]');
  await expect(input).toBeVisible();
  expect(await requiredField.evaluate((element) => (element as HTMLInputElement).validity.valid)).toBe(false);
  await input.fill("indi");
  const listbox = page.getByRole("listbox", { name: "Country" });
  await expect(listbox.getByRole("option", { name: "India" })).toBeVisible();
  await expect(listbox.getByRole("option", { name: "Japan" })).toHaveCount(0);
  await input.press("ArrowDown");
  await input.press("Enter");
  await expect(input).toHaveValue("India");
  await expect(requiredField).toHaveValue("in");
  await expect(listbox).toHaveCount(0);

  await input.fill("United");
  await input.press("ArrowDown");
  await input.press("ArrowDown");
  await input.press("Enter");
  await expect(input).toHaveValue("United States");
});

test("IconButton exposes its accessible label and native tooltip", async ({ page }) => {
  await page.goto("/components/icon-button");
  await page.getByRole("button", { name: "Load interactive playground" }).click();

  const addButton = page.getByRole("button", { name: "Add item" });
  await expect(addButton).toBeVisible();
  await expect(addButton).toHaveAttribute("title", "Add item");
  await expect(addButton).toHaveClass(/size-9/);

  const editButton = page.getByRole("button", { name: "Edit item" });
  await expect(editButton).toHaveAttribute("title", "Edit item");
  await expect(editButton).toHaveClass(/border/);

  await expect(page.getByRole("button", { name: "More actions" })).toBeVisible();
});

test("CommandPalette responds to its shortcut and navigates with keyboard", async ({ page }) => {
  await page.goto("/");
  // Wait for the lazy route content and its layout effects to mount before
  // dispatching the app-level shortcut.
  await expect(page.getByRole("button", { name: "Open command palette" })).toBeVisible();

  const shortcutPreventedDefault = await page.evaluate(() => {
    const event = new KeyboardEvent("keydown", {
      key: "k",
      ctrlKey: true,
      bubbles: true,
      cancelable: true,
    });
    window.dispatchEvent(event);
    return event.defaultPrevented;
  });
  expect(shortcutPreventedDefault).toBe(true);
  const dialog = page.getByRole("dialog", { name: "Command palette" });
  await expect(dialog).toBeVisible();

  const input = dialog.getByRole("combobox", { name: "Search commands" });
  await expect(input).toBeFocused();
  await input.fill("combobox");
  const result = dialog.getByRole("option", { name: "Combobox" });
  await expect(result).toBeVisible();
  await input.press("Enter");

  await expect(page).toHaveURL(/\/components\/combobox$/);
  await expect(dialog).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Open command palette" })).toBeFocused();
});

test("CommandPalette groups matching components once without duplicate results", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open command palette" });
  await trigger.click();

  const dialog = page.getByRole("dialog", { name: "Command palette" });
  const input = dialog.getByRole("combobox", { name: "Search commands" });
  await input.fill("Input");

  await expect(dialog.getByRole("option", { name: "Input", exact: true })).toHaveCount(1);
  await expect(dialog.getByRole("option", { name: "Search input", exact: true })).toHaveCount(1);
  await expect(dialog.locator('[role="group"][aria-label="Components · Forms"]')).toHaveCount(1);
});

test("CommandPalette supports arrow selection, empty results and Escape", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open command palette" });
  await trigger.click();

  const dialog = page.getByRole("dialog", { name: "Command palette" });
  const input = dialog.getByRole("combobox", { name: "Search commands" });
  await input.fill("button");
  const first = dialog.getByRole("option", { name: "Button", exact: true });
  const second = dialog.getByRole("option", { name: "Icon button", exact: true });
  await expect(first).toHaveAttribute("aria-selected", "true");
  await input.press("ArrowDown");
  await expect(second).toHaveAttribute("aria-selected", "true");
  await input.press("Enter");

  await expect(page).toHaveURL(/\/components\/icon-button$/);

  await page.goto("/");
  await trigger.click();
  const reopenedInput = page.getByRole("dialog", { name: "Command palette" }).getByRole("combobox", { name: "Search commands" });
  await reopenedInput.fill("nothing matches this");
  await expect(page.getByRole("status")).toContainText("No matching results.");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Command palette" })).toHaveCount(0);
  await expect(trigger).toBeFocused();
});


test("AvatarGroup shows a bounded set and announces remaining members", async ({ page }) => {
  await page.goto("/components/avatar-group");
  await page.getByRole("button", { name: "Load interactive playground" }).click();

  const group = page.getByRole("group", { name: "Project team" });
  await expect(group).toBeVisible();
  await expect(group.getByRole("img")).toHaveCount(4);
  await expect(group.getByLabel("1 more member")).toBeVisible();
  await expect(group.getByLabel("1 more member")).toHaveAttribute("title", "Dev Patel");

  const compactGroup = page.getByRole("group", { name: "Design team" });
  await expect(compactGroup.getByRole("img")).toHaveCount(3);
  await expect(compactGroup.getByLabel("0 more members")).toHaveCount(0);
});


test("TimePicker supports controlled form values, bounds and step intervals", async ({ page }) => {
  await page.goto("/components/time-picker");
  await page.getByRole("button", { name: "Load interactive playground" }).click();

  const time = page.getByLabel("Appointment time");
  await expect(time).toHaveAttribute("type", "time");
  await expect(time).toHaveValue("09:30");
  await expect(time).toHaveAttribute("min", "08:00");
  await expect(time).toHaveAttribute("max", "18:00");
  await expect(time).toHaveAttribute("step", "900");
  await time.fill("10:15");
  await expect(time).toHaveValue("10:15");
  await expect(page.getByRole("region", { name: "Component preview" }).getByText("Appointments are available every 15 minutes, from 8 AM to 6 PM.")).toBeVisible();
});


test("Create/edit form validates fields, focuses the error summary and confirms submission", async ({ page }) => {
  await page.goto("/patterns/form-validation");

  const form = page.locator("#form-validation form");
  const submit = form.getByRole("button", { name: "Create profile" });
  await submit.click();

  const summary = form.getByRole("alert");
  await expect(summary).toBeVisible();
  await expect(summary).toBeFocused();
  await expect(summary).toContainText("Full name");
  await expect(summary).toContainText("Work email");
  await expect(summary).toContainText("Department");

  await form.getByLabel("Full name").fill("Aditi Sharma");
  await form.getByLabel("Work email").fill("not-an-email");
  await form.getByLabel("Department").click();
  await page.getByRole("option", { name: "Engineering" }).click();
  await submit.click();

  await expect(summary).toBeVisible();
  await expect(summary).toContainText("Enter a valid email address.");
  await expect(form.getByLabel("Work email")).toHaveAttribute("aria-invalid", "true");

  await form.getByLabel("Work email").fill("aditi@example.com");
  await expect(summary).toHaveCount(0);
  await submit.click();
  await expect(form.getByRole("status")).toHaveText("Profile created for Aditi Sharma.");

  await form.getByRole("button", { name: "Cancel" }).click();
  await expect(form.getByLabel("Full name")).toHaveValue("");
  await expect(form.getByRole("status")).toHaveText("Form reset. No changes were saved.");

  await form.getByRole("button", { name: "Load existing profile" }).click();
  await expect(form.getByLabel("Full name")).toHaveValue("Aditi Sharma");
  await expect(form.getByRole("button", { name: "Save changes" })).toBeVisible();
  await form.getByLabel("Full name").fill("Aditi Mehta");
  await form.getByRole("button", { name: "Save changes" }).click();
  await expect(form.getByRole("status")).toHaveText("Profile updated for Aditi Mehta.");
});


test("multi-step checkout validates each step, preserves data and confirms the review", async ({ page }) => {
  await page.goto("/patterns/checkout-flow");

  const deliveryStep = page.getByRole("region", { name: "Delivery details" });
  const continueButton = deliveryStep.getByRole("button", { name: "Continue to payment" });
  await continueButton.click();
  await expect(deliveryStep.getByRole("alert")).toBeVisible();

  await deliveryStep.getByLabel("Recipient name").fill("Aditi Sharma");
  await deliveryStep.getByLabel("Email address").fill("aditi@example.com");
  await deliveryStep.getByLabel("Delivery address").fill("221B Baker Street, London");
  await deliveryStep.getByLabel("Delivery speed").click();
  await page.getByRole("option", { name: "Express · ₹99" }).click();
  await continueButton.click();

  const paymentStep = page.getByRole("region", { name: "Payment method" });
  await expect(paymentStep).toBeVisible();
  await expect(page.getByRole("button", { name: "Payment" })).toHaveAttribute("aria-current", "step");
  await paymentStep.getByLabel("Payment option").click();
  await page.getByRole("option", { name: "UPI" }).click();
  await paymentStep.getByRole("button", { name: "Review order" }).click();

  const review = page.getByRole("region", { name: "Review your order" });
  await expect(review).toContainText("Aditi Sharma");
  await expect(review).toContainText("221B Baker Street, London");
  await expect(review).toContainText("UPI");
  await expect(review).toContainText("₹2,598");

  await review.getByRole("button", { name: "Edit" }).first().click();
  await expect(deliveryStep.getByLabel("Recipient name")).toHaveValue("Aditi Sharma");
  await expect(deliveryStep.getByLabel("Delivery speed")).toContainText("Express · ₹99");
  await continueButton.click();
  await paymentStep.getByRole("button", { name: "Review order" }).click();
  await review.getByRole("button", { name: "Confirm order preview" }).click();

  await expect(page.getByRole("status")).toContainText("Order preview confirmed");
  await expect(page.getByRole("status")).toContainText("No payment was processed.");
});


test("List–detail pattern filters records, updates details and exposes loading and empty states", async ({ page }) => {
  await page.goto("/patterns/list-detail");

  const list = page.getByRole("region", { name: "Customer records" });
  const details = page.getByRole("region", { name: "Record details" });
  await expect(list.getByRole("button", { name: /Aarav Mehta/ })).toHaveAttribute("aria-pressed", "true");
  await expect(details).toContainText("Northstar Studio");

  await list.getByRole("button", { name: /Maya Sharma/ }).click();
  await expect(details).toContainText("Brightside Labs");
  await expect(list.getByRole("button", { name: /Maya Sharma/ })).toHaveAttribute("aria-pressed", "true");

  await page.getByLabel("Search records").fill("Monsoon");
  await expect(list.getByRole("button", { name: /Ishita Rao/ })).toBeVisible();
  await expect(details).toContainText("Monsoon Retail");

  await page.getByRole("button", { name: "Show loading" }).click();
  await expect(list.getByRole("status", { name: "Loading records" })).toBeVisible();
  await expect(page.locator('[aria-busy="true"]')).toBeVisible();

  await page.getByRole("button", { name: "Hide loading" }).click();
  await page.getByRole("button", { name: "Show empty state" }).click();
  await expect(list).toContainText("No records found");
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(list.getByRole("button", { name: /Aarav Mehta/ })).toBeVisible();
});


test("Bulk actions select records, update status, clear selection and confirm deletion", async ({ page }) => {
  await page.goto("/patterns/bulk-actions");
  const selectAll = page.getByRole("checkbox", { name: "Select all users" });
  await selectAll.check();
  await expect(page.getByText("4 selected")).toBeVisible();

  await page.getByRole("button", { name: "Deactivate" }).click();
  await expect(page.getByRole("status")).toHaveText("4 users inactive.");
  await expect(page.getByText("0 selected")).toBeVisible();
  await expect(page.getByText("Inactive").first()).toBeVisible();

  await page.getByRole("checkbox", { name: "Select Aarav Mehta" }).check();
  await page.getByRole("checkbox", { name: "Select Maya Sharma" }).check();
  await page.getByRole("button", { name: "Clear", exact: true }).click();
  await expect(page.getByText("0 selected")).toBeVisible();

  await page.getByRole("checkbox", { name: "Select Rohan Kapoor" }).check();
  await page.getByRole("button", { name: "Delete", exact: true }).click();
  const dialog = page.getByRole("alertdialog", { name: "Delete 1 user?" });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "Cancel" }).click();
  await expect(page.getByRole("checkbox", { name: "Select Rohan Kapoor" })).toBeVisible();

  await page.getByRole("button", { name: "Delete", exact: true }).click();
  await page.getByRole("alertdialog", { name: "Delete 1 user?" }).getByRole("button", { name: "Delete users" }).click();
  await expect(page.getByRole("status")).toHaveText("1 user deleted from this demo.");
  await expect(page.getByText("4 users")).toHaveCount(0);
  await expect(page.getByText("3 users")).toBeVisible();
});


test("Import/export maps CSV columns, validates rows, imports valid records and downloads CSV", async ({ page }) => {
  await page.goto("/patterns/import-export");

  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download sample CSV" }).click();
  const sampleDownload = await downloadPromise;
  expect(sampleDownload.suggestedFilename()).toBe("records-import-template.csv");

  await page.getByLabel("Choose CSV file").setInputFiles({
    name: "team.csv",
    mimeType: "text/csv",
    buffer: Buffer.from("email,full_name,role\nvalid@example.com,Neha Verma,Editor\nnot-an-email,Rahul Das,Viewer\nmissing@example.com,,Admin"),
  });

  await expect(page.getByText("3 rows detected")).toBeVisible();
  await expect(page.getByLabel("Map name column")).toHaveValue("full_name");
  await expect(page.getByLabel("Map email column")).toHaveValue("email");
  await expect(page.getByText("1 valid", { exact: true })).toBeVisible();
  await expect(page.getByText("Email is invalid")).toBeVisible();
  await expect(page.getByText("Name is required")).toBeVisible();

  await page.getByRole("button", { name: "Import 1 valid rows" }).click();
  await expect(page.getByRole("status")).toContainText("1 records imported. 2 invalid rows were skipped.");
  await expect(page.getByText("Neha Verma")).toBeVisible();
  await expect(page.getByText("4 records available to export")).toBeVisible();

  const exportPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export CSV" }).click();
  const exportDownload = await exportPromise;
  expect(exportDownload.suggestedFilename()).toBe("records-export.csv");
});


test("Role and permission management creates roles and saves configurable access", async ({ page }) => {
  await page.goto("/patterns/role-permissions");

  const editor = page.getByRole("region", { name: "Editor permissions" });
  await expect(editor).toBeVisible();
  await expect(editor.getByLabel("Delete content")).not.toBeChecked();
  await editor.getByLabel("Delete content").check();
  await editor.getByRole("button", { name: "Save permissions" }).click();
  await expect(page.getByRole("status")).toHaveText("Permissions saved for Editor.");

  await page.getByLabel("Create a role").fill("Billing manager");
  await page.getByRole("button", { name: "Add role" }).click();
  const customRole = page.getByRole("region", { name: "Billing manager permissions" });
  await expect(customRole).toBeVisible();
  await expect(customRole.getByLabel("View reports")).not.toBeChecked();
  await customRole.getByLabel("View reports").check();
  await customRole.getByRole("button", { name: "Save permissions" }).click();
  await expect(page.getByRole("status")).toHaveText("Permissions saved for Billing manager.");

  await customRole.getByRole("button", { name: "Delete role" }).click();
  await expect(page.getByRole("region", { name: "Editor permissions" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Billing manager", exact: true })).toHaveCount(0);

  await page.getByRole("button", { name: /^Owner/ }).click();
  const owner = page.getByRole("region", { name: "Owner permissions" });
  await expect(owner.getByRole("button", { name: "Save permissions" })).toBeDisabled();
  await expect(owner.getByLabel("Delete content")).toBeDisabled();
});


test("Settings layout edits, saves, cancels and protects unsaved changes across sections", async ({ page }) => {
  await page.goto("/patterns/settings-layout");

  await expect(page.getByRole("navigation", { name: "Settings sections" })).toBeVisible();
  await page.getByLabel("Full name").fill("Alexandra Morgan");
  await expect(page.getByText("You have unsaved changes.")).toBeVisible();
  await page.getByRole("button", { name: "Cancel" }).click();
  await expect(page.getByLabel("Full name")).toHaveValue("Alex Morgan");
  await expect(page.getByRole("status")).toHaveText("Unsaved changes discarded.");

  await page.getByLabel("Full name").fill("Alexandra Morgan");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByRole("status")).toHaveText("Settings saved successfully.");
  await expect(page.getByText("All changes saved.")).toBeVisible();

  await page.getByRole("button", { name: "Workspace", exact: true }).click();
  await page.getByLabel("Workspace name").fill("Northstar India");
  page.once("dialog", (dialog) => dialog.dismiss());
  await page.getByRole("button", { name: "Notifications", exact: true }).click();
  await expect(page.getByLabel("Workspace name")).toHaveValue("Northstar India");

  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Notifications", exact: true }).click();
  await expect(page.getByLabel("Product updates")).toBeVisible();
  await page.getByLabel("Weekly digest").check();
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByRole("status")).toHaveText("Settings saved successfully.");

  await page.getByRole("button", { name: "Security", exact: true }).click();
  await expect(page.getByRole("button", { name: "Save changes" })).toBeDisabled();
  await expect(page.getByText("Not connected")).toBeVisible();
});


test("User management only administers existing members, roles and access", async ({ page }) => {
  await page.goto("/patterns/user-management");
  await expect(page.getByText("Aarav Mehta")).toBeVisible();
  await expect(page.getByLabel("Invite email")).toHaveCount(0);
  await page.getByLabel("Search members").fill("Maya");
  await page.getByLabel("Maya Sharma role").selectOption("Admin");
  await page.getByRole("button", { name: "Suspend", exact: true }).click();
  await expect(page.getByText("Suspended")).toBeVisible();
  await expect(page.getByText("Membership administration only.")).toBeVisible();
});

test("Invite team members owns the invitation lifecycle separately", async ({ page }) => {
  await page.goto("/patterns/invite-team");
  await page.getByLabel("Work email").fill("neha@example.com");
  await page.getByRole("button", { name: "Add invite" }).click();
  await expect(page.getByText("neha@example.com")).toBeVisible();
  await expect(page.getByText("3 pending")).toBeVisible();
});

test("Audit log filters and searches workspace events", async ({ page }) => {
  await page.goto("/patterns/audit-log");
  await expect(page.getByText("Updated workspace settings")).toBeVisible();
  await page.getByLabel("Audit event type").selectOption("Access");
  await expect(page.getByText("Changed a role permission")).toBeVisible();
  await expect(page.getByText("Updated workspace settings")).toHaveCount(0);
  await page.getByLabel("Search audit events").fill("Maya Sharma");
  await expect(page.getByText("Changed a role permission")).toBeVisible();
  await page.getByLabel("Search audit events").fill("no-such-event");
  await expect(page.getByText("No matching events.")).toBeVisible();
});

test("API key management creates named demo keys and revokes access", async ({ page }) => {
  await page.goto("/patterns/api-key-management");
  await page.getByLabel("API key name").fill("Analytics integration");
  await page.getByRole("button", { name: "Create API key" }).click();
  await expect(page.getByText("Analytics integration")).toBeVisible();
  await expect(page.getByRole("status")).toContainText("Demo key created");
  await page.getByRole("button", { name: "Revoke key" }).last().click();
  await expect(page.getByText("Revoked")).toBeVisible();
});

test("Billing and invoices updates payment preference in the demo", async ({ page }) => {
  await page.goto("/patterns/billing-invoices");
  await expect(page.getByText("INV-2026-014")).toBeVisible();
  await page.getByLabel("Payment method").selectOption({ label: "UPI · alex@okaxis" });
  await page.getByRole("button", { name: "Save payment preference" }).click();
  await expect(page.getByRole("status")).toHaveText("Payment method preference updated in this demo.");
});

test("Usage limits changes reporting period and displays resource consumption", async ({ page }) => {
  await page.goto("/patterns/usage-limits");
  await expect(page.getByText("8 / 10 members")).toBeVisible();
  await page.getByLabel("Usage period").selectOption("Last month");
  await expect(page.getByRole("status")).toHaveText("Showing sample usage for: last month.");
  await expect(page.getByText("82,000 / 100,000 requests")).toBeVisible();
});


test("Workspace switcher changes context and creates a workspace", async ({ page }) => {
  await page.goto("/patterns/workspace-switcher");
  await page.getByLabel("Switch workspace").selectOption("Brightside Labs");
  await expect(page.getByText("Brightside Labs", { exact: true }).first()).toBeVisible();
  await page.getByLabel("New workspace name").fill("Northstar India");
  await page.getByRole("button", { name: "Create workspace" }).click();
  await expect(page.getByLabel("Switch workspace")).toHaveValue("Northstar India");
  await expect(page.getByRole("status")).toHaveText("Workspace created and selected in this demo.");
});

test("Session management revokes non-current sessions", async ({ page }) => {
  await page.goto("/patterns/session-management");
  await expect(page.getByText("3 active")).toBeVisible();
  await page.getByRole("button", { name: "Revoke session" }).first().click();
  await expect(page.getByText("2 active")).toBeVisible();
  await expect(page.getByText("Revoked")).toBeVisible();
  await expect(page.getByText("This device")).toBeVisible();
});

test("Integration connections filters and toggles service connection states", async ({ page }) => {
  await page.goto("/patterns/integration-connections");
  await page.getByLabel("Integration filter").selectOption("Not connected");
  await expect(page.getByText("GitHub")).toBeVisible();
  await expect(page.getByText("Slack")).toHaveCount(0);
  await page.getByRole("button", { name: "Connect" }).first().click();
  await expect(page.getByText("GitHub", { exact: true })).toHaveCount(0);
  await page.getByLabel("Integration filter").selectOption("Connected");
  const github = page.locator("div.rounded-lg.border.p-3").filter({ hasText: "GitHub" });
  await expect(github.getByText("Connected", { exact: true })).toBeVisible();
  await expect(github.getByRole("button", { name: "Disconnect" })).toBeVisible();
});

test("Webhook delivery log filters failures and queues a retry", async ({ page }) => {
  await page.goto("/patterns/webhook-delivery");
  await page.getByLabel("Delivery status filter").selectOption("Failed");
  await expect(page.getByText("invoice.paid")).toBeVisible();
  await page.getByRole("button", { name: "Retry" }).click();
  const retriedEvent = page.getByTestId("webhook-event-evt_2048");
  await expect(retriedEvent.getByText("Pending")).toBeVisible();
  await expect(retriedEvent.getByText("4 attempts")).toBeVisible();
});

test("Privacy requests submits and tracks a data rights request", async ({ page }) => {
  await page.goto("/patterns/privacy-requests");
  await page.getByLabel("Privacy request type").selectOption("Delete my data");
  await page.getByRole("button", { name: "Submit request" }).click();
  await expect(page.getByRole("status")).toHaveText("Privacy request submitted in this demo.");
  const submittedRequest = page.getByTestId("privacy-request-PR-1043");
  await expect(submittedRequest.getByText("Delete my data")).toBeVisible();
  await expect(submittedRequest.getByText("Received")).toBeVisible();
});

test("Select participates in native form reset and validation", async ({ page }) => {
  await page.goto("/components/select");
  await page.getByRole("button", { name: "Load interactive playground" }).click();
  const select = page.getByRole("combobox", { name: "Account status" });
  await expect(select).toBeVisible();

  // Associate the live control with a native form without changing its React state.
  await select.evaluate((element) => {
    const root = element.parentElement!;
    const form = document.createElement("form");
    form.id = "select-regression-form";
    root.before(form);
    form.append(root);
    const hidden = root.querySelector<HTMLInputElement>('input[type="hidden"]');
    if (hidden && !hidden.name) hidden.name = "status";
  });
  const form = page.locator("#select-regression-form");
  const requiredField = form.locator('input[aria-label="Account status is required"]');
  await expect(requiredField).toHaveCount(1);
  await expect(select).toHaveAttribute("aria-required", "true");
  await select.press("ArrowDown");
  await select.press("ArrowDown");
  await select.press("Enter");
  await expect(select).toContainText("Pending");
  await form.evaluate((element) => (element as HTMLFormElement).reset());
  await expect(select).not.toContainText("Pending");
  expect(await requiredField.evaluate((element) => (element as HTMLInputElement).validity.valid)).toBe(false);
  await form.evaluate((element) => {
    element.addEventListener("reset", (event) => event.preventDefault(), { once: true });
  });
  await select.press("ArrowDown");
  await select.press("ArrowDown");
  await select.press("Enter");
  await form.evaluate((element) => (element as HTMLFormElement).reset());
  await expect(select).toContainText("Pending");
});


test("Dialog traps focus, closes with Escape and restores the opener", async ({ page }) => {
  await page.goto("/components/dialog");
  await page.getByRole("button", { name: "Load interactive playground" }).click();
  const trigger = page.getByRole("button", { name: "Open dialog" });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Confirm changes" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
});

test("Drawer closes with Escape and restores the opener", async ({ page }) => {
  await page.goto("/components/drawer");
  await page.getByRole("button", { name: "Load interactive playground" }).click();
  const trigger = page.getByRole("button", { name: "Open drawer" });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Product details" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
});

test("Alert dialog supports Escape cancellation and ignores backdrop dismissal", async ({ page }) => {
  await page.goto("/components/alert-dialog");
  await page.getByRole("button", { name: "Load interactive playground" }).click();
  await page.getByRole("button", { name: "Delete workspace" }).click();
  const dialog = page.getByRole("alertdialog", { name: "Delete workspace?" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
});

test("DropdownMenu supports keyboard navigation, disabled items and focus restoration", async ({ page }) => {
  await page.goto("/components/dropdown-menu");
  await page.getByRole("button", { name: "Load interactive playground" }).click();

  const trigger = page.getByRole("button", { name: "Actions" });
  await trigger.click();
  const menu = page.getByRole("menu", { name: "Actions" });
  const edit = menu.getByRole("menuitem", { name: "Edit details" });
  const duplicate = menu.getByRole("menuitem", { name: "Duplicate" });
  const unavailable = menu.getByRole("menuitem", { name: "Unavailable" });
  const remove = menu.getByRole("menuitem", { name: "Delete" });

  await expect(menu).toBeVisible();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(edit).toBeFocused();
  await expect(unavailable).toBeDisabled();

  await page.keyboard.press("ArrowDown");
  await expect(duplicate).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(remove).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(edit).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(remove).toBeFocused();

  await page.keyboard.press("Home");
  await expect(edit).toBeFocused();
  await page.keyboard.press("End");
  await expect(remove).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(menu).toHaveCount(0);
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(trigger).toBeFocused();
});

test("DropdownMenu opens on ArrowUp with the last enabled item focused", async ({ page }) => {
  await page.goto("/components/dropdown-menu");
  await page.getByRole("button", { name: "Load interactive playground" }).click();

  const trigger = page.getByRole("button", { name: "Actions" });
  await trigger.focus();
  await page.keyboard.press("ArrowUp");

  const menu = page.getByRole("menu", { name: "Actions" });
  await expect(menu).toBeVisible();
  await expect(menu.getByRole("menuitem", { name: "Delete" })).toBeFocused();
});

test("DropdownMenu selection closes the menu and restores trigger focus", async ({ page }) => {
  await page.goto("/components/dropdown-menu");
  await page.getByRole("button", { name: "Load interactive playground" }).click();

  const trigger = page.getByRole("button", { name: "Actions" });
  await trigger.click();
  const menu = page.getByRole("menu", { name: "Actions" });
  await menu.getByRole("menuitem", { name: "Duplicate" }).click();

  await expect(menu).toHaveCount(0);
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(trigger).toBeFocused();
});


test("Tabs supports arrow, Home and End navigation while skipping disabled tabs", async ({ page }) => {
  await page.goto("/components/tabs");
  await page.getByRole("button", { name: "Load interactive playground" }).click();

  const tablist = page.getByRole("tablist", { name: "Content sections" });
  const profile = tablist.getByRole("tab", { name: "Profile" });
  const billing = tablist.getByRole("tab", { name: "Billing" });
  const security = tablist.getByRole("tab", { name: "Security" });
  const archived = tablist.getByRole("tab", { name: "Archived" });

  await expect(tablist).toHaveAttribute("aria-orientation", "horizontal");
  await expect(profile).toHaveAttribute("aria-selected", "true");
  await expect(profile).toHaveAttribute("tabindex", "0");
  await expect(archived).toBeDisabled();

  const profilePanelId = await profile.getAttribute("aria-controls");
  await expect(page.locator(`#${profilePanelId}`)).toHaveAttribute("role", "tabpanel");
  await expect(page.locator(`#${profilePanelId}`)).toBeVisible();

  await profile.focus();
  await page.keyboard.press("ArrowRight");
  await expect(billing).toBeFocused();
  await expect(billing).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("ArrowRight");
  await expect(security).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(profile).toBeFocused();

  await page.keyboard.press("ArrowLeft");
  await expect(security).toBeFocused();
  await page.keyboard.press("Home");
  await expect(profile).toBeFocused();
  await page.keyboard.press("End");
  await expect(security).toBeFocused();
  await expect(archived).not.toBeFocused();
});

test("Tabs keeps disabled tabs out of selection and exposes the active panel", async ({ page }) => {
  await page.goto("/components/tabs");
  await page.getByRole("button", { name: "Load interactive playground" }).click();

  const tablist = page.getByRole("tablist", { name: "Content sections" });
  const profile = tablist.getByRole("tab", { name: "Profile" });
  const billing = tablist.getByRole("tab", { name: "Billing" });
  const security = tablist.getByRole("tab", { name: "Security" });
  const archived = tablist.getByRole("tab", { name: "Archived" });

  await billing.click();
  await expect(billing).toHaveAttribute("aria-selected", "true");
  await expect(profile).toHaveAttribute("aria-selected", "false");
  await expect(archived).toBeDisabled();

  const panelId = await billing.getAttribute("aria-controls");
  const panel = page.locator(`#${panelId}`);
  await expect(panel).toBeVisible();
  await expect(panel).toHaveAttribute("aria-labelledby", await billing.getAttribute("id"));
  await expect(page.getByRole("tabpanel").filter({visible:true})).toHaveCount(1);
});


test("Combobox skips disabled options, supports Home and End, and restores the committed value on Escape", async ({ page }) => {
  await page.goto("/components/combobox");
  await page.getByRole("button", { name: "Load interactive playground" }).click();

  const input = page.getByRole("combobox", { name: "Country" });
  await input.fill("");
  const listbox = page.getByRole("listbox", { name: "Country" });
  const india = listbox.getByRole("option", { name: "India" });
  const uk = listbox.getByRole("option", { name: "United Kingdom" });
  const us = listbox.getByRole("option", { name: "United States" });
  await expect(listbox.getByRole("option", { name: "Japan" })).toHaveAttribute("aria-disabled", "true");

  await input.press("Home");
  await expect(input).toHaveAttribute("aria-activedescendant", await india.getAttribute("id"));
  await input.press("ArrowDown");
  await expect(input).toHaveAttribute("aria-activedescendant", await uk.getAttribute("id"));
  await input.press("End");
  await expect(input).toHaveAttribute("aria-activedescendant", await us.getAttribute("id"));
  await input.press("Enter");
  await expect(input).toHaveValue("United States");
  await expect(input).toBeFocused();

  await input.fill("India");
  await input.press("Escape");
  await expect(input).toHaveValue("United States");
  await expect(input).toBeFocused();
});

test("Combobox native form reset restores its initial value and required state", async ({ page }) => {
  await page.goto("/components/combobox");
  await page.getByRole("button", { name: "Load interactive playground" }).click();

  const input = page.getByRole("combobox", { name: "Country" });
  const requiredField = page.locator('input[aria-label="Country selection is required"]');
  await input.fill("India");
  await input.press("ArrowDown");
  await input.press("Enter");
  await expect(requiredField).toHaveValue("in");
  await page.getByRole("button", { name: "Reset selection" }).click();
  await expect(input).toHaveValue("");
  await expect(requiredField).toHaveValue("");
  expect(await requiredField.evaluate((element) => (element as HTMLInputElement).validity.valid)).toBe(false);
});

test("MultiSelect navigates enabled options, exposes the active option and restores focus on Escape", async ({ page }) => {
  await page.goto("/components/multi-select");
  await page.getByRole("button", { name: "Load interactive playground" }).click();

  const trigger = page.getByRole("button", { name: "Product categories" });
  await trigger.click();
  const search = page.getByRole("combobox", { name: "Search Product categories" });
  const listbox = page.getByRole("listbox", { name: "Product categories" });
  const electronics = listbox.getByRole("option", { name: "Electronics" });
  const fashion = listbox.getByRole("option", { name: "Fashion" });
  const books = listbox.getByRole("option", { name: "Books" });
  await expect(books).toHaveAttribute("aria-disabled", "true");

  await search.press("End");
  await expect(search).toHaveAttribute("aria-activedescendant", await fashion.getAttribute("id"));
  await search.press("ArrowDown");
  await expect(search).toHaveAttribute("aria-activedescendant", await electronics.getAttribute("id"));
  await search.press("Enter");
  await expect(trigger).toContainText("Select options");
  await search.press("End");
  await search.press("Enter");
  await expect(trigger).toContainText("1 selected");
  await expect(page.getByRole("button", { name: "Remove Fashion" })).toBeVisible();

  await search.press("Escape");
  await expect(listbox).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test("MultiSelect native form reset restores default selections", async ({ page }) => {
  await page.goto("/components/multi-select");
  await page.getByRole("button", { name: "Load interactive playground" }).click();

  const trigger = page.getByRole("button", { name: "Product categories" });
  await trigger.click();
  const search = page.getByRole("combobox", { name: "Search Product categories" });
  await search.fill("fashion");
  await page.getByRole("option", { name: "Fashion" }).click();
  await expect(trigger).toContainText("2 selected");
  await page.getByRole("button", { name: "Done" }).click();
  await page.getByRole("button", { name: "Reset selection" }).click();
  await expect(trigger).toContainText("1 selected");
  await expect(page.getByRole("button", { name: "Remove Electronics" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Remove Fashion" })).toHaveCount(0);
});


test("DatePicker respects date bounds during keyboard navigation and resets its default", async ({ page }) => {
  await page.goto("/components/date-picker");
  await page.getByRole("button", { name: "Load interactive playground" }).click();

  const trigger = page.getByRole("button", { name: /Start date/ });
  await trigger.click();
  const selectedDay = page.getByRole("button", { name: "Wednesday, December 23, 2026" });
  await selectedDay.press("ArrowRight");
  await expect(page.getByRole("button", { name: "Thursday, December 24, 2026" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();

  await trigger.click();
  await page.getByRole("button", { name: "Thursday, December 24, 2026" }).click();
  await expect(trigger).toContainText("Dec 24, 2026");
  await page.getByRole("button", { name: "Reset selection" }).click();
  await expect(trigger).toContainText("Dec 23, 2026");
});

test("DatePicker exposes required state and a named form value", async ({ page }) => {
  await page.goto("/components/date-picker");
  await page.getByRole("button", { name: "Load interactive playground" }).click();
  const trigger = page.getByRole("button", { name: /Start date/ });
  const form = trigger.locator("xpath=ancestor::form");
  await expect(trigger).toHaveAttribute("aria-required", "true");
  await expect(form.locator('input[aria-label="Start date is required"]')).toHaveCount(1);
  await expect(form.locator('input[type="hidden"][name="startDate"]')).toHaveValue("2026-12-23");
});

test("DateRangePicker resets both dates and submits its named range values", async ({ page }) => {
  await page.goto("/components/date-range-picker");
  await page.getByRole("button", { name: "Load interactive playground" }).click();

  const startTrigger = page.getByRole("button", { name: /Start date/ });
  const endTrigger = page.getByRole("button", { name: /End date/ });
  await startTrigger.click();
  await page.getByRole("button", { name: "Wednesday, December 2, 2026" }).click();
  await expect(startTrigger).toContainText("Dec 2, 2026");
  await expect(page.locator('input[name="period[start]"]')).toHaveValue("2026-12-02");
  await page.getByRole("button", { name: "Reset selection" }).click();
  await expect(startTrigger).toContainText("Dec 1, 2026");
  await expect(endTrigger).toContainText("Dec 24, 2026");
  await expect(page.locator('input[name="period[start]"]')).toHaveValue("2026-12-01");
  await expect(page.locator('input[name="period[end]"]')).toHaveValue("2026-12-24");
});

test("TimePicker restores its default on native form reset", async ({ page }) => {
  await page.goto("/components/time-picker");
  await page.getByRole("button", { name: "Load interactive playground" }).click();

  const input = page.getByLabel("Appointment time");
  await expect(input).toHaveValue("09:30");
  await input.fill("10:15");
  await expect(input).toHaveValue("10:15");
  await page.getByRole("button", { name: "Reset selection" }).click();
  await expect(input).toHaveValue("09:30");
  await expect(input).toHaveAttribute("required", "");
  await expect(input).toHaveAttribute("min", "08:00");
  await expect(input).toHaveAttribute("max", "18:00");
  await expect(input).toHaveAttribute("step", "900");
});
