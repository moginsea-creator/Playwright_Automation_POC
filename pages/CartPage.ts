import { Page, expect } from '@playwright/test';

export class CartPage {
    constructor(private page: Page) {}

    async updateQuantity(productName: string, quantity: number) {
    const productRow = this.page.getByRole('row')
        .filter({ hasText: productName });

    const quantityInput = productRow.getByTestId('product-quantity');

    await quantityInput.fill(String(quantity));

    // Press Enter to apply the updated quantity
    await quantityInput.press('Enter');
}

    //async updateQuantity(productName: string, quantity: number) {
        //const productRow = this.page.getByRole('row')
          //  .filter({ hasText: productName });

       // await productRow.getByTestId('product-quantity')
        //    .fill(String(quantity));
    //}

    async verifyQuantity(productName: string, quantity: number) {
        const productRow = this.page.getByRole('row')
            .filter({ hasText: productName });

        await expect(
            productRow.getByTestId('product-quantity')
        ).toHaveValue(String(quantity));
    }




//added price checking methods
async getProductPrice(productName: string) {
    const productRow = this.page.getByRole('row')
        .filter({ hasText: productName });

    const price = await productRow.getByTestId('product-price')
        .innerText();

    return Number(price.replace(/[^0-9.]/g, ''));
}

async getLineTotal(productName: string) {
    const productRow = this.page.getByRole('row')
        .filter({ hasText: productName });

    const total = await productRow.getByTestId('line-price')
        .innerText();

    return Number(total.replace(/[^0-9.]/g, ''));
}

async getCartTotal() {
    const total = await this.page.getByTestId('cart-total')
        .innerText();

    return Number(total.replace(/[^0-9.]/g, ''));
}



}