import { Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, Browser, BrowserContext, Page } from '@playwright/test';

export let browser: Browser;
export let context: BrowserContext;
export let page: Page;
setDefaultTimeout(60 * 1000);
Before(async () => {
    browser = await chromium.launch({
        headless: false,
        //slowMo: 500, // optional, helps you see the actions
    });

    context = await browser.newContext();
    page = await context.newPage();
});

After(async () => {
    await browser.close();
});