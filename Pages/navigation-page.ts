
import { Page } from "@playwright/test";


export class NavigationPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateToAmazon() {
        await this.page.goto('https://www.amazon.in/');
    }
}