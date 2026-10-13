import { test, expect } from "@playwright/test";

test("configure a PWA access QR code in settings", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("forgeline-language", "en");
    localStorage.removeItem("fabrimate-pwa-access-url");
  });
  await page.goto("/settings");

  await expect(page.getByRole("heading", { name: "Settings" })).toBeVisible();

  const appUrl = "https://app.example.com/fabrimate-circle";
  await page.getByLabel("App access URL").fill(appUrl);

  await expect(page.getByAltText("QR code for the FabriMate Circle app")).toBeVisible();
  await expect(page.getByRole("link", { name: "Open app" })).toHaveAttribute("href", appUrl);
});
