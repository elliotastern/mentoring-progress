import { test, expect } from "@playwright/test";

const BASE = process.env.PROGRESS_BASE_URL || "http://127.0.0.1:4173/mentoring-progress";

async function open_bonus(page) {
  await page.addInitScript(() => {
    window.__MENTORSHIP_TEST_ISOLATE__ = true;
  });
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  const bonus = page.getByTestId("bonus-freelance");
  await expect(bonus).toBeVisible({ timeout: 20000 });
  await expect(bonus).not.toHaveAttribute("open", "");
  await bonus.locator("summary").click();
  await expect(bonus).toHaveAttribute("open", "");
  return bonus;
}

const saved = (page) =>
  page.evaluate(() => {
    const uid = JSON.parse(localStorage.getItem("mentorship_session_v2")).uid;
    return JSON.parse(localStorage.getItem(`mentorship_progress_test_v2_${uid}`));
  });

const scores = (page) =>
  page.evaluate(() => ({
    header: document.querySelector(".progress-report-summary").textContent,
    modules: [...document.querySelectorAll("[data-testid^=mod-score-]")].map((n) => n.textContent),
  }));

test.describe("bonus module: freelancing", () => {
  test("sits below the modules, saves ticks, and never changes progress", async ({ page }) => {
    const bonus = await open_bonus(page);
    const below = await page.evaluate(
      () =>
        document.querySelector("[data-testid=bonus-module]").getBoundingClientRect().top >=
        document.querySelector("[data-testid=modules-list]").getBoundingClientRect().bottom,
    );
    expect(below).toBe(true);

    const before_scores = await scores(page);
    expect(before_scores.modules.length).toBeGreaterThan(3);
    const before = await saved(page);

    for (const id of ["why", "niche", "pitch"]) {
      await bonus.locator(`[data-bonus-id="${id}"] input`).check();
    }
    await expect(page.getByTestId("bonus-cheer")).toContainText("Decide: done!");
    const boxes = bonus.getByRole("checkbox");
    for (let i = 0; i < (await boxes.count()); i += 1) await boxes.nth(i).check();
    await expect(page.getByTestId("bonus-count")).toHaveText("13 of 13 done");
    await expect(page.getByTestId("bonus-cheer")).toContainText("Bonus Module complete");

    expect(await scores(page)).toEqual(before_scores);
    const after = await saved(page);
    expect(after.checks).toEqual(before.checks);
    expect(after.highest_unlocked).toBe(before.highest_unlocked);
    expect(after.bonus_freelance.ratings).toBe(true);

    await bonus.getByRole("button", { name: "Start a new client" }).click();
    await expect(page.getByTestId("bonus-client").getByRole("checkbox", { checked: true })).toHaveCount(0);
    await bonus.locator('[data-bonus-id="raise"] input').uncheck();

    await page.reload({ waitUntil: "networkidle" });
    await expect(page.getByTestId("bonus-count")).toHaveText("12 of 13 done");
    expect(await scores(page)).toEqual(before_scores);
  });

  test("every guide link opens at a real heading", async ({ page }) => {
    const bonus = await open_bonus(page);
    const hrefs = await bonus.locator("a.doc-link").evaluateAll((els) => [...new Set(els.map((e) => e.href))]);
    const anchors = hrefs.filter((h) => h.includes("#")).map((h) => h.split("#")[1]);
    expect(anchors.length).toBeGreaterThan(8);
    for (const href of hrefs.filter((h) => !h.includes("#"))) {
      await page.goto(href, { waitUntil: "networkidle" });
      await expect(page.locator("#content h1").first()).toContainText(/Freelance/);
      if (!href.includes("plan")) {
        for (const a of anchors) await expect(page.locator(`[id="${a}"]`)).toHaveCount(1);
      }
    }
  });

  test("write-ins sync between the guide and the module, and never change progress", async ({ page, context }) => {
    const bonus = await open_bonus(page);
    const before_scores = await scores(page);
    const before = await saved(page);

    const guide = await context.newPage();
    await guide.goto(`${BASE}/docs/view.html?doc=bonus-freelance.md#why-freelance`, { waitUntil: "networkidle" });
    await expect(guide.locator("textarea[data-note]")).toHaveCount(3);
    await guide.locator('textarea[data-note="why"]').fill("More freedom");
    await guide.locator('textarea[data-note="why"]').blur();

    // Guide -> open Progress tab, live
    await expect(bonus.locator('textarea[data-note="why"]')).toHaveValue("More freedom");
    await expect(bonus.locator('[data-bonus-id="why"] input')).toBeChecked();

    // Progress tab -> open guide, live
    await bonus.locator('textarea[data-note="why"]').fill("More freedom and income");
    await bonus.locator('textarea[data-note="niche"]').fill("Sports analytics");
    await bonus.locator('textarea[data-note="niche"]').blur();
    await expect(bonus.locator('[data-bonus-id="niche"] input')).toBeChecked();
    await expect(guide.locator('textarea[data-note="why"]')).toHaveValue("More freedom and income");
    await expect(guide.locator('textarea[data-note="niche"]')).toHaveValue("Sports analytics");

    await page.reload({ waitUntil: "networkidle" });
    await expect(bonus.locator('textarea[data-note="why"]')).toHaveValue("More freedom and income");
    expect(await scores(page)).toEqual(before_scores);
    const after = await saved(page);
    expect(after.checks).toEqual(before.checks);
    expect(after.answers).toEqual(before.answers);

    // Clearing a line stays cleared
    await bonus.locator('textarea[data-note="niche"]').fill("");
    await page.reload({ waitUntil: "networkidle" });
    await expect(bonus.locator('textarea[data-note="niche"]')).toHaveValue("");
  });

  test("fits a phone screen", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await open_bonus(page);
    const over = await page
      .getByTestId("bonus-module")
      .evaluate((el) => [...el.querySelectorAll("*")].filter((n) => n.getBoundingClientRect().right > innerWidth + 1).length);
    expect(over).toBe(0);
  });
});
