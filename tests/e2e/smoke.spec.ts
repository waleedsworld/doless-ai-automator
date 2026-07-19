import { test, expect } from "@playwright/test";

test.describe("DoLessWork marketing site — smoke", () => {
  test("home page loads with brand and hero", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/.+/);
    // Brand appears in the sticky header.
    await expect(
      page.getByRole("link", { name: "DoLessWork" }).first()
    ).toBeVisible();
    // Contact bar phone number is present.
    await expect(page.getByText(/734 336-2695/)).toBeVisible();
  });

  test("navigates to the Automation Tool page via the nav", async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("link", { name: "Automation Tool" })
      .first()
      .click();
    await expect(page).toHaveURL(/\/automation-tool$/);
    await expect(
      page.getByRole("button", { name: /Generate Automation/i })
    ).toBeVisible();
  });

  test("navigates to the About page directly", async ({ page }) => {
    const res = await page.goto("/about");
    expect(res?.status()).toBeLessThan(400);
    await expect(
      page.getByRole("link", { name: "DoLessWork" }).first()
    ).toBeVisible();
  });

  test("unknown route renders the 404 page", async ({ page }) => {
    await page.goto("/this-route-does-not-exist");
    await expect(
      page.getByRole("heading", { name: "404" })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Return to Home/i })
    ).toBeVisible();
  });

  test("mobile menu toggle opens the nav on small viewports", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Open menu" });
    await expect(toggle).toBeVisible();
    await toggle.click();
    await expect(
      page.getByRole("button", { name: "Close menu" })
    ).toBeVisible();
  });
});
