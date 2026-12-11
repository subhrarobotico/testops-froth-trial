const { test, expect } = require("@playwright/test");

// Test data
const username_step2 = "standard_user";
const password_step3 = "secret_sauce";
const firstName_step12 = "John";
const lastName_step13 = "Doe";
const zipPostalCode_step14 = "560001";

test("SauceDemo buy cheapest item (vague steps)", async ({ page }) => {
  // Step 1: navigate https://www.saucedemo.com
  await page.setViewportSize({ width: 1280, height: 2000 }).then(() => page.goto("https://www.saucedemo.com"));

  // Step 2: Type into Username
  await page.getByLabel("Username").first().fill(username_step2);

  // Step 3: Type into Password
  await page.getByLabel("Password").first().fill(password_step3);

  // Step 4: Click Login
  await page.getByRole("button", { name: "Login", exact: true }).first().click();
  await expect(page).toHaveURL(new RegExp("^https://www\\.saucedemo\\.com\\/inventory\\.html\\/?(?:[?#]|$)"), { timeout: 15000 });

  // Step 5: Select in Sort products
  await page.getByRole("combobox", { name: "Sort products", exact: true }).first().selectOption({ label: "Price (low to high)" });

  // Step 6: Click Add to cart
  await page.locator("#add-to-cart-sauce-labs-onesie").first().click();

  // Step 7: Click Add to cart
  await page.locator("#add-to-cart-sauce-labs-bolt-t-shirt").first().click();

  // Step 8: Click Cart, 2 items
  await page.getByRole("button", { name: "Cart, 2 items", exact: true }).first().click();
  await expect(page).toHaveURL(new RegExp("^https://www\\.saucedemo\\.com\\/cart\\.html\\/?(?:[?#]|$)"), { timeout: 15000 });

  // Step 9: Verify "Sauce Labs Onesie" is shown
  await expect(page.getByText("Sauce Labs Onesie").first()).toBeVisible({ timeout: 10000 });

  // Step 10: Verify "Sauce Labs Bolt T-Shirt" is shown
  await expect(page.getByText("Sauce Labs Bolt T-Shirt").first()).toBeVisible({ timeout: 10000 });

  // Step 11: Click Checkout
  await page.getByRole("button", { name: "Checkout", exact: true }).first().click();
  await expect(page).toHaveURL(new RegExp("^https://www\\.saucedemo\\.com\\/checkout-step-one\\.html\\/?(?:[?#]|$)"), { timeout: 15000 });

  // Step 12: Type into First Name
  await page.getByLabel("First Name").first().fill(firstName_step12);

  // Step 13: Type into Last Name
  await page.getByLabel("Last Name").first().fill(lastName_step13);

  // Step 14: Type into Zip/Postal Code
  await page.getByLabel("Zip/Postal Code").first().fill(zipPostalCode_step14);

  // Step 15: Verify "Checkout: Your Information" is shown
  await expect(page.getByText("Checkout: Your Information").first()).toBeVisible({ timeout: 10000 });

  // Step 16: Click Continue
  await page.getByRole("button", { name: "Continue", exact: true }).first().click();
  await expect(page).toHaveURL(new RegExp("^https://www\\.saucedemo\\.com\\/checkout-step-two\\.html\\/?(?:[?#]|$)"), { timeout: 15000 });

  // Step 17: Verify "Item total: $23.98" is shown
  await expect(page.getByText("Item total: $23.98").first()).toBeVisible({ timeout: 10000 });

  // Step 18: Verify "Total: $25.90" is shown
  await expect(page.getByText("Total: $25.90").first()).toBeVisible({ timeout: 10000 });

  // Step 19: Click Finish
  await page.getByRole("button", { name: "Finish", exact: true }).first().click();
  await expect(page).toHaveURL(new RegExp("^https://www\\.saucedemo\\.com\\/checkout-complete\\.html\\/?(?:[?#]|$)"), { timeout: 15000 });

  // Step 20: Verify "Checkout: Complete!" is shown
  await expect(page.getByText("Checkout: Complete!").first()).toBeVisible({ timeout: 10000 });

  // Step 21: Verify "Thank you for your order!" is shown
  await expect(page.getByText("Thank you for your order!").first()).toBeVisible({ timeout: 10000 });

  // Step 22: Verify "Your order has been dispatched, and will arrive just as fast as the pony can get there!" is shown
  await expect(page.getByText("Your order has been dispatched, and will arrive just as fast as the pony can get there!").first()).toBeVisible({ timeout: 10000 });

});
