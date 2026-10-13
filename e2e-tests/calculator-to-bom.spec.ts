import { test, expect } from "@playwright/test";

test("create and save a BOM from a calculator", async ({ page }) => {
  await page.goto("/calculators");

  await expect(page.getByRole("heading", { name: "Metal weight calculators" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Use in BOM" })).toBeEnabled();

  await page.getByRole("button", { name: "Use in BOM" }).click();
  await expect(page).toHaveURL(/\/cutting/);
  await expect(page.getByRole("heading", { name: "Cutting lists & BOM" })).toBeVisible();

  await page.getByRole("button", { name: "New BOM" }).click();
  await page.getByRole("button", { name: "Add to list" }).click();
  await expect(page.getByText("Cut item", { exact: true })).toBeVisible();

  await page.getByRole("button", { name: "Save BOM" }).click();
  await expect(page.getByText("New cutting list", { exact: true })).toBeVisible();
});
