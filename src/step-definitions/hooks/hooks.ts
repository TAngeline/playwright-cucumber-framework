import { AfterAll, Before, BeforeAll, After } from "@cucumber/cucumber";
import { Browser, chromium } from "playwright";
import { pageFixture } from "./browserContextFixture";

let browser: Browser;

BeforeAll(async function() {
    console.log('\nExecuting test suite...');
})

AfterAll(async function() {
    console.log('\nTest suite execution completed.');
})

Before(async function() {
    browser = await chromium.launch({ headless: false });

    pageFixture.context = await browser.newContext({
        viewport: { width: 1920, height: 1080 }
    });

    pageFixture.page = await pageFixture.context.newPage();
})

After(async function() {
    await pageFixture.page.close();
    await pageFixture.context.close();
    await browser.close();
})