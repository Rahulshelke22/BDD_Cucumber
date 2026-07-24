import{Locator, Page,expect} from "@playwright/test"

export class Search{

    private readonly page:Page;
    private readonly searchtab:Locator;
    private readonly seachbutton:Locator;

    constructor(page:Page){
        this.page=page
        this.searchtab=page.locator("#small-searchterms")
        this.seachbutton=page.locator(".search-box-button")
    }

    async searchOntab(search:string){
        await this.searchtab.fill(search)
    }

    async clickOnSerachButton(){
        await this.seachbutton.click()
    }
}