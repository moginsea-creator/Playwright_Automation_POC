import { Page, expect } from '@playwright/test';

export class HomePage {

    constructor(private page: Page) {}

    // Open homepage
    async openHomePage() {

        await this.page.goto('/');

    }

    // Search for a product
    async searchProduct(productName: string) {

        await this.page.getByTestId('search-query').fill(productName);

        await this.page.getByRole('button', { name: 'Search' }).click();

    }

    // Sort products
    async sortProducts(sortOption: string) {

        await this.page.getByTestId('sort').selectOption({
            label: sortOption
        });

    }
    // Get all product names
async getProductNames() {

    return await this.page.locator('[data-test="product-name"]')
        .allTextContents();

}
// Get all product prices
async getProductPrices() {

    const prices = await this.page.locator('[data-test="product-price"]')
        .allTextContents();

    return prices.map(price =>
        Number(price.replace(/[^0-9.]/g, ''))
    );

}

}



/*
// To Filter products by category
async filterByCategory(categoryName: string) {

    await this.page.getByRole('checkbox', {
        name: categoryName
    }).check();

}

*/ 