import { When,Then,Given } from "@cucumber/cucumber";
import{test,Page,Expect} from "@playwright/test"
import { LoginPage } from '../Pages/login1';
import { page } from '../Hooks/hooks';
import { Search } from "../Pages/Search1";
import { config } from '../Utils/config';

let loginPage:LoginPage
let search:Search

Given('User launches the page', async function () {
   loginPage = new LoginPage(page);
   search=new Search(page)
       
      await loginPage.navigate(config.baseUrl);
});

When('User put the search item in search box', async function () {
    await search.searchOntab('computer')
});

Then('User user click on search button', async function () {
    await search.clickOnSerachButton()
});

Then('User click on 1st product', async function () {
    await search.selectTheProduct()
});

Then('User click on addtocart button', async function () {
    await search.clickOnAddto()
});