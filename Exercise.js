import { chromium } from "playwright";

//The Train of thought can be found in trainOfThouhts.md, and it is attached with this file.

const browser = await chromium.launch();
const page = await browser.newPage();

// 1. Navigate to the URL https://test.netlify.app/
await page.goto("https://test.netlify.app/");

//2. Type values in the Name, Email, Phone, Company and Website fields.
await page.locator("#name").fill("Rouge Nijem");
await page.locator("#email").fill("rougenij@gmail.com");
await page.locator("#phone").fill("123-456-7890");
await page.locator("#company").fill("Jones Automation - Exercise");
await page.locator("#website").fill("https://Jones-Automation-Exercise.com");

//3. Select the value "51-500" from the Employees dropdown.
await page.locator("#employees").selectOption("51-500");

//4.Create a screenshot of the page before clicking the “Request a call back” button.
await page.screenshot({ path: "Exercise-Screenshot.png" });

//5. Click the “Request a call back” button.
//Had .primay button in the locator, but it was timing out. So changed it to button.primary.button
await page.locator("button.primary.button").click();

//6. Write to the console.log when reaching the thank you page.
await page.waitForSelector("text=/thank you/i");
console.log("Reached the Thank you page");

await browser.close();
