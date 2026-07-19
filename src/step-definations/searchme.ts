
import{When,Then,Given} from "@cucumber/cucumber"
import{Locator,Page,expect} from "@playwright/test"
import { SearchTab } from '../Pages/search';

import { page } from '../Hooks/hooks';

let searchPage :SearchTab
//let loginPage :LoginPage


Given('User launches the seachpage', async function () {
     
     searchPage = new SearchTab(page);
    await searchPage.navigate('https://demowebshop.tricentis.com/');
});

When('User put the search item in search box', async function () {
  await searchPage.EnterValue("conputer")
});

Then('User user click on search button', async function () {
  await searchPage.clickOnSearch()
});

