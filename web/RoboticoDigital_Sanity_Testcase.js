const { test, expect } = require("@playwright/test");
const chooseOption = require("./choose-option").chooseOption;

// Test data
const clickName_step51 = "Rajeen Ahamed";
const clickEmail_step53 = "rajeen.ahamed@roboticodigital.com";
const clickPhoneNumber_step55 = "9876543210";
const clickCompanyName_step57 = "Robotico Digital";
const clickMessage_step60 = "Testing the contact form. Please ignore this request.";

const serviceOptions = {
  noun: "service",
  label: "Service *",
  family: { kind: "select" },
  members: [
    { name: "Service *", locators: [{ kind: "css", value: "div:nth-of-type(2) > div > div > div:nth-of-type(1) > div:nth-of-type(5) > select" }, { kind: "css", value: "#root > main > section:nth-of-type(2) > div > div:nth-of-type(2) > div > div > div:nth-of-type(1) > div:nth-of-type(5) > select" }] },
  ],
};

test("RoboticoDigital Sanity Testcase", async ({ page }) => {
  // Step 1: navigate https://roboticodigital.com/
  await page.goto("https://roboticodigital.com/");

  // Step 2: Verify "Robotico Digital" is shown
  await expect(page.getByText("Robotico Digital").first()).toBeVisible({ timeout: 10000 });

  // Step 3: Verify "Home" is shown
  await expect(page.getByText("Home").first()).toBeVisible({ timeout: 10000 });

  // Step 4: Verify "About" is shown
  await expect(page.getByText("About").first()).toBeVisible({ timeout: 10000 });

  // Step 5: Verify "Services" is shown
  await expect(page.getByText("Services").first()).toBeVisible({ timeout: 10000 });

  // Step 6: Verify "Our Products" is shown
  await expect(page.getByText("Our Products").first()).toBeVisible({ timeout: 10000 });

  // Step 7: Verify "Career" is shown
  await expect(page.getByText("Career").first()).toBeVisible({ timeout: 10000 });

  // Step 8: Verify "Blog" is shown
  await expect(page.getByText("Blog").first()).toBeVisible({ timeout: 10000 });

  // Step 9: Verify "Contact us" is shown
  await expect(page.getByText("Contact us").first()).toBeVisible({ timeout: 10000 });

  // Step 10: Click About
  await page.getByRole("link", { name: "About", exact: true }).first().click();
  await expect(page).toHaveURL(new RegExp("^https://roboticodigital\\.com\\/about\\/?(?:[?#]|$)"), { timeout: 15000 });

  // Step 11: Verify the page title contains "about"
  await expect(page).toHaveTitle(new RegExp("about", "i"), { timeout: 10000 });

  // Step 12: Verify the page address is "https://roboticodigital.com/about"
  await expect(page).toHaveURL(new RegExp("https://roboticodigital\\.com/about"), { timeout: 10000 });

  // Step 13: Click Services
  await page.locator("nav.nav-links").getByRole("link", { name: "Services", exact: true }).first().click();
  await expect(page).toHaveURL(new RegExp("^https://roboticodigital\\.com\\/service\\/?(?:[?#]|$)"), { timeout: 15000 });

  // Step 14: Verify "Services" is shown
  await expect(page.getByText("Services").first()).toBeVisible({ timeout: 10000 });

  // Step 15: Click Our Products
  await page.getByText("Our Products").first().click();

  // Step 16: Verify "Froth TestOps" is shown
  await expect(page.getByText("Froth TestOps").first()).toBeVisible({ timeout: 10000 });

  // Step 17: Verify "Froth Desk" is shown
  await expect(page.getByText("Froth Desk").first()).toBeVisible({ timeout: 10000 });

  // Step 18: Click Career
  await page.locator("nav.nav-links").getByRole("link", { name: "Career", exact: true }).first().click();
  await expect(page).toHaveURL(new RegExp("^https://roboticodigital\\.com\\/careers\\/?(?:[?#]|$)"), { timeout: 15000 });

  // Step 19: Verify the page title contains "careers"
  await expect(page).toHaveTitle(new RegExp("careers", "i"), { timeout: 10000 });

  // Step 20: Verify the page address is "https://roboticodigital.com/careers"
  await expect(page).toHaveURL(new RegExp("https://roboticodigital\\.com/careers"), { timeout: 10000 });

  // Step 21: Click Blog
  await page.getByRole("link", { name: "Blog", exact: true }).first().click();
  await expect(page).toHaveURL(new RegExp("^https://roboticodigital\\.com\\/blog\\/?(?:[?#]|$)"), { timeout: 15000 });

  // Step 22: Verify the page title contains "Blog"
  await expect(page).toHaveTitle(new RegExp("Blog", "i"), { timeout: 10000 });

  // Step 23: Verify the page address is "https://roboticodigital.com/blog"
  await expect(page).toHaveURL(new RegExp("https://roboticodigital\\.com/blog"), { timeout: 10000 });

  // Step 24: Click Home
  await page.locator("nav.nav-links").getByRole("link", { name: "Home", exact: true }).first().click();
  await expect(page).toHaveURL(new RegExp("^https://roboticodigital\\.com\\/?(?:[?#]|$)"), { timeout: 15000 });

  // Step 25: Verify the page address is "https://roboticodigital.com/"
  await expect(page).toHaveURL(new RegExp("https://roboticodigital\\.com/"), { timeout: 10000 });

  // Step 26: Click Contact us
  await page.getByRole("link", { name: "Contact us", exact: true }).first().click();
  await expect(page).toHaveURL(new RegExp("^https://roboticodigital\\.com\\/contact\\/?(?:[?#]|$)"), { timeout: 15000 });

  // Step 27: Verify the page title contains "Contact"
  await expect(page).toHaveTitle(new RegExp("Contact", "i"), { timeout: 10000 });

  // Step 28: Verify the page address is "https://roboticodigital.com/contact"
  await expect(page).toHaveURL(new RegExp("https://roboticodigital\\.com/contact"), { timeout: 10000 });

  // Step 29: Verify textbox "contact form" is gone
  await expect.poll(() => page.getByText("contact form", { exact: true }).evaluateAll((els) => els.filter((e) => e.getClientRects().length > 0 && getComputedStyle(e).visibility !== "hidden").length), { timeout: 10000 }).toBe(0);

  // Step 30: Verify textbox "contact form" is gone
  await expect.poll(() => page.getByText("contact form", { exact: true }).evaluateAll((els) => els.filter((e) => e.getClientRects().length > 0 && getComputedStyle(e).visibility !== "hidden").length), { timeout: 10000 }).toBe(0);

  // Step 31: Verify textbox "contact form" is gone
  await expect.poll(() => page.getByText("contact form", { exact: true }).evaluateAll((els) => els.filter((e) => e.getClientRects().length > 0 && getComputedStyle(e).visibility !== "hidden").length), { timeout: 10000 }).toBe(0);

  // Step 32: Verify textbox "contact form" is gone
  await expect.poll(() => page.getByText("contact form", { exact: true }).evaluateAll((els) => els.filter((e) => e.getClientRects().length > 0 && getComputedStyle(e).visibility !== "hidden").length), { timeout: 10000 }).toBe(0);

  // Step 33: Verify textbox "contact form" is gone
  await expect.poll(() => page.getByText("contact form", { exact: true }).evaluateAll((els) => els.filter((e) => e.getClientRects().length > 0 && getComputedStyle(e).visibility !== "hidden").length), { timeout: 10000 }).toBe(0);

  // Step 34: Verify the page title contains "Contact"
  await expect(page).toHaveTitle(new RegExp("Contact", "i"), { timeout: 10000 });

  // Step 35: Verify the page address is "https://roboticodigital.com/contact"
  await expect(page).toHaveURL(new RegExp("https://roboticodigital\\.com/contact"), { timeout: 10000 });

  // Step 36: Verify Enter your name is enabled
  await expect(page.locator("input[placeholder=\"Enter your name\"]").first()).toBeEnabled();

  // Step 37: Verify Enter your email is enabled
  await expect(page.locator("input[placeholder=\"Enter your email\"]").first()).toBeEnabled();

  // Step 38: Verify Enter your mobile number is enabled
  await expect(page.locator("input[placeholder=\"Enter your mobile number\"]").first()).toBeEnabled();

  // Step 39: Verify Enter your company name is enabled
  await expect(page.locator("input[placeholder=\"Enter your company name\"]").first()).toBeEnabled();

  // Step 40: Verify Select a service is enabled
  await expect(page.locator("div:nth-of-type(2) > div > div > div:nth-of-type(1) > div:nth-of-type(5) > select").first()).toBeEnabled();

  // Step 41: Verify Tell us about your project is enabled
  await expect(page.locator("textarea[placeholder=\"Tell us about your project\"]").first()).toBeEnabled();

  // Step 42: Verify Submit is enabled
  await expect(page.getByRole("button", { name: "Submit", exact: true }).first()).toBeEnabled();

  // Step 43: Click Enter your name
  await page.locator("input[placeholder=\"Enter your name\"]").first().click();

  // Step 44: Type into Enter your name
  await page.locator("input[placeholder=\"Enter your name\"]").first().fill(clickName_step51);

  // Step 45: Click Enter your email
  await page.locator("input[placeholder=\"Enter your email\"]").first().click();

  // Step 46: Type into Enter your email
  await page.locator("input[placeholder=\"Enter your email\"]").first().fill(clickEmail_step53);

  // Step 47: Click Enter your mobile number
  await page.locator("input[placeholder=\"Enter your mobile number\"]").first().click();

  // Step 48: Type into Enter your mobile number
  await page.locator("input[placeholder=\"Enter your mobile number\"]").first().fill(clickPhoneNumber_step55);

  // Step 49: Click Enter your company name
  await page.locator("input[placeholder=\"Enter your company name\"]").first().click();

  // Step 50: Type into Enter your company name
  await page.locator("input[placeholder=\"Enter your company name\"]").first().fill(clickCompanyName_step57);

  // Step 51: Choose another service
  await chooseOption(page, serviceOptions);

  // Step 52: Click Tell us about your project
  await page.locator("textarea[placeholder=\"Tell us about your project\"]").first().click();

  // Step 53: Type into Tell us about your project
  await page.locator("textarea[placeholder=\"Tell us about your project\"]").first().fill(clickMessage_step60);

  // Step 54: Verify "Testing the contact form. Please ignore this request." is shown
  await expect(page.getByText("Testing the contact form. Please ignore this request.").first()).toBeVisible({ timeout: 10000 });

  // Step 55: Click Enter your name
  await page.locator("input[placeholder=\"Enter your name\"]").first().click();

});