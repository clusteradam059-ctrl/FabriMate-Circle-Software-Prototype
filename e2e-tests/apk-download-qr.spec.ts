import { test, expect } from "@playwright/test";

test("configure an APK download QR code in settings", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("forgeline-language", "en");
    localStorage.removeItem("fabrimate-apk-download-url");
  });
  await page.goto("/settings");

  const bodyText = await page.locator("body").innerText();
  if (!bodyText.includes("Settings")) throw new Error(`Unexpected settings page content:\n${bodyText.slice(0, 2500)}`);
  await expect(page.getByRole("heading", { name: "Settings" })).toBeVisible();

  const apkUrl = "https://downloads.example.com/fabrimate-circle.apk";
  await page.getByLabel("APK download URL").fill(apkUrl);

  await expect(page.getByAltText("QR code for the FabriMate Circle APK download")).toBeVisible();
  await expect(page.getByRole("link", { name: "Download APK" })).toHaveAttribute("href", apkUrl);
});
