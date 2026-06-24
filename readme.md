# Playwright Basics

## Taking a Screenshot

In the Playwright documentation, under the Playwright library section, you can see how to take a screenshot in a browser.

```javascript
import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage();

await page.goto("https://playwright.dev/");
await page.screenshot({ path: "screenshot.png" });

await browser.close();
```

## Locating and Filling Inputs

Before filling in the inputs, we have to locate them inside the website. This can be done by opening the browser developer tools (F12) and using the Inspect tool. This allows us to see the ID or other attributes of the input fields, which we can then use to interact with them in Playwright.

This is where the `fill()` method comes in.

The `fill()` method simulates a fast input event. It automatically clears any existing text in the field before inserting the new value.

```javascript
// Locate by label and fill the value
await page.getByLabel("Username").fill("john_doe");

// Locate by placeholder text
await page.getByPlaceholder("Enter your email").fill("hello@example.com");

// Locate using CSS selector (id)
// This is what I used in the assignment since the inputs have unique IDs.
await page.locator("#password-field").fill("SecurePassword123");
```

## Working with the Dropdown Menu

In order to access the dropdown menu that contains the number of employees, I had to locate it using the ID `#employees` and then use the `selectOption()` method to select the desired value.

## Taking the Final Screenshot and Submitting the Form

After filling in all the fields and selecting the desired value from the dropdown menu, I used `page.screenshot()` to capture the completed form.

After that, I navigated to and clicked the **"Request a Call Back"** button to submit the form.

## Verifying Successful Submission

After submitting the form, I waited for a text containing **"Thank you"** to appear. Once the text was visible, I knew that I had successfully reached the Thank You page, and I logged a confirmation message:

```javascript
console.log("I'm at the thank you page");
```

## Links Used to Complete the Assignment

- https://github.com/microsoft/playwright
- https://playwright.dev/docs/input
- https://playwright.dev/docs/api/class-elementhandle#element-handle-wait-for-selector
