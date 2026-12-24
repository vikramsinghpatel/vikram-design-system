import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("portal routes between primary sections", async ({ page }) => {
  await expect(page.getByRole("heading", { name: "One system. Every product." })).toBeVisible();
  await page.getByRole("link", { name: "Components", exact: true }).first().click();
  await expect(page).toHaveURL(/\/components\/button$/);
  await expect(page.getByRole("heading", { name: "Button", exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Patterns", exact: true }).first().click();
  await expect(page).toHaveURL(/\/patterns\/searchable-directory$/);
  await expect(page.getByRole("heading", { name: "Searchable directory", exact: true })).toBeVisible();
});

test("appearance controls update the active theme", async ({ page }) => {
  const root = page.locator("[data-theme]");
  for (const mode of ["light", "dark", "system"]) {
    await page.getByRole("button", { name: `${mode} appearance` }).click();
    await expect(page.getByRole("button", { name: `${mode} appearance` })).toHaveAttribute("aria-pressed", "true");
    if (mode !== "system") await expect(root).toHaveAttribute("data-theme", mode);
  }
});

test("component navigation opens a dedicated reference page", async ({ page }) => {
  await page.getByRole("link", { name: "Input", exact: true }).click();
  await expect(page).toHaveURL(/\/components\/input$/);
  await expect(page.getByRole("heading", { name: "Input", exact: true })).toBeVisible();
  await expect(page.getByText("Code playground")).toBeVisible();
  await expect(page.getByText("Live output")).toBeVisible();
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
  if (serious.length) console.warn("Serious accessibility findings to review:", serious.map((item) => ({ id: item.id, help: item.help, nodes: item.nodes.length })));
});


test("every registered pattern has a dedicated preview route", async ({ page }) => {
  const patternIds = [
    "dashboard-overview", "searchable-directory", "data-table-toolbar", "form-validation",
    "empty-state-recovery", "preference-controls", "invite-team", "notification-center",
    "onboarding-checklist", "profile-summary", "checkout-flow", "support-inbox",
    "approval-workflow", "file-upload", "activity-feed", "marketing-hero", "logo-cloud",
    "feature-grid", "testimonial-section", "faq-section", "cta-band", "contact-form",
    "multi-column-footer", "pricing-comparison",
  ];

  for (const patternId of patternIds) {
    await page.goto(`/patterns/${patternId}`);
    await expect(page.locator("article")).toHaveCount(1);
    await expect(page.locator("article")).toBeVisible();
  }
});

test("template navigation exposes every implemented template", async ({ page }) => {
  const templateIds = [
    "admin-dashboard", "product-management", "order-management", "crm-contacts",
    "project-board", "marketing-landing", "pricing-page", "ecommerce-storefront",
    "authentication", "login", "mobile-login", "register", "otp-verification",
    "forgot-password", "reset-password", "email-verification", "mfa-challenge",
    "invite-acceptance", "account-settings", "customer-profile", "support-center",
  ];

  for (const templateId of templateIds) {
    await page.goto(`/templates/${templateId}`);
    await expect(page.locator("main h1")).toBeVisible();
    await expect(page).toHaveURL(new RegExp(`/templates/${templateId}import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("portal routes between primary sections", async ({ page }) => {
  await expect(page.getByRole("heading", { name: "One system. Every product." })).toBeVisible();
  await page.getByRole("link", { name: "Components", exact: true }).first().click();
  await expect(page).toHaveURL(/\/components\/button$/);
  await expect(page.getByRole("heading", { name: "Button", exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Patterns", exact: true }).first().click();
  await expect(page).toHaveURL(/\/patterns\/searchable-directory$/);
  await expect(page.getByRole("heading", { name: "Searchable directory", exact: true })).toBeVisible();
});

test("appearance controls update the active theme", async ({ page }) => {
  const root = page.locator("[data-theme]");
  for (const mode of ["light", "dark", "system"]) {
    await page.getByRole("button", { name: `${mode} appearance` }).click();
    await expect(page.getByRole("button", { name: `${mode} appearance` })).toHaveAttribute("aria-pressed", "true");
    if (mode !== "system") await expect(root).toHaveAttribute("data-theme", mode);
  }
});

test("component navigation opens a dedicated reference page", async ({ page }) => {
  await page.getByRole("link", { name: "Input", exact: true }).click();
  await expect(page).toHaveURL(/\/components\/input$/);
  await expect(page.getByRole("heading", { name: "Input", exact: true })).toBeVisible();
  await expect(page.getByText("Code playground")).toBeVisible();
  await expect(page.getByText("Live output")).toBeVisible();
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
  if (serious.length) console.warn("Serious accessibility findings to review:", serious.map((item) => ({ id: item.id, help: item.help, nodes: item.nodes.length })));
});


test("every registered pattern has a dedicated preview route", async ({ page }) => {
  const patternIds = [
    "dashboard-overview", "searchable-directory", "data-table-toolbar", "form-validation",
    "empty-state-recovery", "preference-controls", "invite-team", "notification-center",
    "onboarding-checklist", "profile-summary", "checkout-flow", "support-inbox",
    "approval-workflow", "file-upload", "activity-feed", "marketing-hero", "logo-cloud",
    "feature-grid", "testimonial-section", "faq-section", "cta-band", "contact-form",
    "multi-column-footer", "pricing-comparison",
  ];

  for (const patternId of patternIds) {
    await page.goto(`/patterns/${patternId}`);
    await expect(page.locator("article")).toHaveCount(1);
    await expect(page.locator("article")).toBeVisible();
  }
});

test("template navigation exposes every implemented template", async ({ page }) => {
  const templateIds = [
    "admin-dashboard", "product-management", "order-management", "crm-contacts",
    "project-board", "marketing-landing", "pricing-page", "ecommerce-storefront",
    "authentication", "login", "mobile-login", "register", "otp-verification",
    "forgot-password", "reset-password", "email-verification", "mfa-challenge",
    "invite-acceptance", "account-settings", "customer-profile", "support-center",
  ];

  for (const templateId of templateIds) {
    await page.goto(`/templates/${templateId}`);
    await expect(page.locator("main h1")).toBeVisible();
    ));
  }
});
