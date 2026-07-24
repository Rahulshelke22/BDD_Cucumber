import{Locator, Page,expect} from "@playwright/test"

export class Search{

    private readonly page:Page;
    private readonly searchtab:Locator;
    private readonly seachbutton:Locator;
    private readonly selectptoduct:Locator
    private readonly addtocart:Locator

    constructor(page:Page){
        this.page=page
        this.searchtab=page.locator("#small-searchterms")
        this.seachbutton=page.locator(".search-box-button")
        this.selectptoduct=page.locator(".product-item .product-title a")
        this.addtocart=page.locator('[value="Add to cart"]')
        
    }

    async searchOntab(search:string){
        await this.searchtab.fill(search)
    }

    async clickOnSerachButton(){
        await this.seachbutton.click()
    }

    async selectTheProduct(){
       let product=(await this.selectptoduct.nth(1).allInnerTexts()).map(text=>text.trim())
       await this.selectptoduct.nth(1).click()
       console.log(product)
        
    }

    async clickOnAddto(){
        await this.addtocart.click()
    }



}