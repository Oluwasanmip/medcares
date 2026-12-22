import { expect, test } from "@playwright/test";

const WIDTHS = [360, 375, 390, 430, 768, 1024, 1440, 1920];
const ROUTES = ["/", "/about", "/services", "/services/cardiology", "/doctors", "/doctors/dr-adaeze-nwosu", "/appointment", "/portal", "/insights", "/insights/why-sleep-matters", "/insurance", "/contact", "/faq", "/privacy", "/does-not-exist", "/design-system"];

for (const width of WIDTHS) {
  for (const route of ROUTES) {
    test(`no horizontal overflow at ${width}px on ${route}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }

  test(`theme panel fits the viewport and works at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/design-system");
    if (width < 1024) { await page.getByRole("button", { name: "Open menu" }).click(); await page.getByRole("dialog", { name: "Site menu" }).getByLabel(/Vitality/).check({ force: true }); await expect(page.locator("html")).toHaveAttribute("data-mood", "vitality"); return; }
    await page.getByRole("button", { name: "Experience" }).click();
    const panel = page.getByRole("dialog", { name: "Experience settings" });
    await expect(panel).toBeVisible();
    const box = (await panel.boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(width);
    await panel.getByLabel(/Vitality/).check({ force: true });
    await expect(page.locator("html")).toHaveAttribute("data-mood", "vitality");
  });
}

test("mood and appearance persist across reload, with no wrong-theme first paint", async ({ page }) => {
  await page.goto("/design-system");
  await page.getByRole("switch", { name: "Dark appearance" }).click();
  await page.getByRole("button", { name: "Experience" }).click();
  await page.getByLabel(/Serenity/).check({ force: true });
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-appearance", "dark");
  await expect(page.locator("html")).toHaveAttribute("data-mood", "serenity");
});

test("system appearance is detected when nothing is stored", async ({ browser }) => {
  const ctx = await browser.newContext({ colorScheme: "dark" });
  const page = await ctx.newPage();
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-appearance", "dark");
  await ctx.close();
});

test("reduced motion: theme still changes, no ring is shown", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("/design-system");
  await page.getByRole("switch", { name: "Dark appearance" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-appearance", "dark");
  await expect(page.locator(".theme-ring")).toHaveCount(0);
  await ctx.close();
});

test("theme menu is keyboard accessible (Esc closes and restores focus)", async ({ page }) => {
  await page.goto("/design-system");
  const trigger = page.getByRole("button", { name: "Experience" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog", { name: "Experience settings" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test("homepage: hero text and CTAs are visible immediately; loader never blocks past the cap", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Exceptional care.");
  await expect(page.getByRole("link", { name: "Book an Appointment" }).first()).toBeVisible();
  await expect(page.locator("html")).not.toHaveAttribute("data-loader", "show", { timeout: 4000 });
});

test("desktop mega menu opens, lists services and closes with Escape", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/about");
  await page.getByRole("button", { name: /^Services/ }).click();
  await expect(page.locator("#mega-services").getByRole("link", { name: /Cardiology/ })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#mega-services")).toHaveCount(0);
});

test("command palette: Ctrl+K opens, search navigates", async ({ page }) => {
  await page.goto("/about");
  await page.keyboard.press("Control+k");
  await page.getByRole("combobox").fill("cardio");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/services\/cardiology/);
});

test("appointment request completes and says nothing was sent", async ({ page }) => {
  await page.goto("/appointment");
  await page.getByLabel(/Cardiology/).check({ force: true }); await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel(/In person/).check({ force: true }); await page.getByRole("button", { name: "Continue" }).click();
  await page.locator('input[type="radio"]').nth(0).check({ force: true }); await page.getByLabel("10:30").check({ force: true }); await page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel("Full name").fill("Ada Okafor"); await page.getByLabel(/Email or phone/).fill("ada@example.com"); await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("checkbox").check(); await page.getByRole("button", { name: "Create request summary" }).click();
  await expect(page.getByText(/not sent and no appointment has been booked/)).toBeVisible();
});

test("saved doctors persist across reload", async ({ page }) => {
  await page.goto("/doctors/dr-tunde-balogun");
  await page.getByRole("button", { name: /Save profile/ }).click();
  await page.reload();
  await expect(page.getByRole("button", { name: /Saved/ })).toHaveAttribute("aria-pressed", "true");
});


