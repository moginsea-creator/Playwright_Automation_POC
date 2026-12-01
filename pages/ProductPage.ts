import { Page, expect } from '@playwright/test';

export class ProductPage {
    constructor(private page: Page) {}

    async openHomePage() {
        await this.page.goto('/');
    }

    async openProduct(productName: string) {
        await this.page.getByRole('heading', {
            name: productName,
            exact: true
        }).click();
    }

      async addToCart() {
       await this.page.locator('[data-test="add-to-cart"]').click();
    }
   // async addToCart() {
    //const addToCartButton = this.page.getByTestId('add-to-cart');

   // await expect(addToCartButton).toBeVisible();
   // await expect(addToCartButton).toBeEnabled();

    //await addToCartButton.click();
//}
    async verifyCartCount(count: string) {
    await expect(
    this.page.getByTestId('nav-cart')
    ).toContainText(count); //, { timeout: 10000 });
}
 

  

    async verifyProductAdded() {
        await expect(
            this.page.getByTestId('nav-cart')
        ).toContainText('1');
    }

    async openCart() {
        await this.page.getByTestId('nav-cart').click();
    }
}