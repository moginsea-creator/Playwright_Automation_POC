import { Page, expect } from '@playwright/test';

export class CheckoutPage {
    constructor(private page: Page) {}

    // Proceed from sign-in step
    async proceedFromSignIn() {
        await this.page.getByTestId('proceed-1').click();
    }

    async proceedFromSignIn2() {
        await this.page.getByTestId('proceed-2').click();
    }
    // Proceed from billing address
    async proceedFromBilling() {
        const proceedButton = this.page.getByTestId('proceed-3');    
        await expect(proceedButton).toBeEnabled();


    await proceedButton.click();
    }

    // Select payment method
    async selectPaymentMethod(method: string) {
        await this.page.getByTestId('payment-method')
            .selectOption({ label: method });
    }

    // Click Check payment
    async checkPayment() {
        await this.page.getByRole('button', {
            name: 'Check payment'
        }).click();
    }

    // Click Confirm
    async confirmPayment() {
        await this.page.getByRole('button', {
            name: 'Confirm'
        }).click();
    }

    // Verify successful payment
    async verifyPaymentSuccess() {
        await expect(
            this.page.getByTestId('payment-success-message')
        ).toHaveText('Payment was successful');
    }


async fillBillingAddress() {

    // Select country
    await this.page.getByTestId('country')
        .selectOption({ label: 'India' });

    // Enter postal code
    await this.page.getByTestId('postal_code')
        .fill('110001');

    // Enter house number
    await this.page.getByTestId('house_number')
        .fill('42');

    // Enter street
    await this.page.getByTestId('street')
        .fill('Test Street');

    // Enter city
    await this.page.getByTestId('city')
        .fill('New Delhi');

    // Enter state
    await this.page.getByTestId('state')
        .fill('Delhi');
}
}