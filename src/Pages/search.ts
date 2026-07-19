import{Locator,Page,expect} from "@playwright/test"

export class SearchTab{

    private readonly page:Page;
    private  readonly inputbox:Locator;
    private readonly  seachbutton:Locator

    constructor(page:Page){
        this.page=page;
        this.inputbox=page.locator("#small-searchterms")
        this.seachbutton=page.locator(".search-box-button")
        
    }

    async navigate(url: string) {
        await this.page.goto(url);
    }

     async EnterValue(value:string){
        await this.inputbox.fill(value)
     }

     async clickOnSearch(){
        await this.seachbutton.click()
     }

     
}