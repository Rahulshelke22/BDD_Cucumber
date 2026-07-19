import {Before,After, BeforeAll, AfterAll, setDefaultTimeout} from '@cucumber/cucumber';

import {chromium,firefox,webkit,Browser,BrowserContext,Page} from '@playwright/test';
import { config } from '../Utils/config';

setDefaultTimeout(60 * 1000);

let browser: Browser;
let context: BrowserContext;
export let page: Page;

BeforeAll(async () => {

    //const browserName = process.env.BROWSER || "chromium";

    // switch (browserName.toLowerCase()) {

    //     case "firefox":
    //         browser = await firefox.launch({
    //             headless: false
    //         });
    //         break;

    //     case "webkit":
    //         browser = await webkit.launch({
    //             headless: false
    //         });
    //         break;

    //     default:
    //         browser = await chromium.launch({
    //             headless: false
    //         });
    // }
      browser=await chromium.launch()
      headless:false
});

Before(async () => {

    context = await browser.newContext();

    page = await context.newPage();

});

After(async function () {

    // if (scenario.result?.status === "FAILED") {

    //     const screenshot = await page.screenshot({
    //         path: `screenshots/${Date.now()}.png`,
    //         fullPage: true
    //     });

    //     await this.attach(screenshot, "image/png");
    // }

    await page.close();

    await context.close();

});

AfterAll(async () => {

    await browser.close();

});