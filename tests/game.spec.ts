import { test, expect } from "@playwright/test";

test("select numbers, correct them and restart", async ({ page }) => {
  await page.goto("http://localhost:3000");

  // pick two numbers manually
  await page.getByRole("gridcell", { name: "1", exact: true }).click();
  await page.getByRole("gridcell", { name: "2", exact: true }).click();

  // fill remaining with randomize
  await page.getByRole("button", { name: /Slumpa nummer/ }).click();

  // button should now be enabled
  const correctButton = page.getByRole("button", { name: /Rätta mina nummer/ });
  await expect(correctButton).toBeEnabled();
  await correctButton.click();

  // result view appears
  await expect(page.getByRole("heading", { name: /Resultat/ })).toBeVisible();
  await expect(page.getByRole("button", { name: /Spela igen/ })).toBeVisible();

  // restart returns to grid
  await page.getByRole("button", { name: /Spela igen/ }).click();
  await expect(page.getByRole("grid")).toBeVisible();
});
