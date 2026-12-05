import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { ProductPage } from '../../pages/ProductPage';
import { CheckoutPage } from '../../pages/CheckoutPage';

test.beforeEach(async ({ page }) => {

    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Add product to cart
    await homePage.openHomePage();
    await homePage.searchProduct('Pliers');
    await productPage.openProduct('Pliers');
    await productPage.addToCart();

    // Open cart
    await productPage.openCart();

    // Proceed from sign-in
    await checkoutPage.proceedFromSignIn();
// Proceed from sign-in AGAIN REQUIRED 
    await checkoutPage.proceedFromSignIn2();
});

test('A7.1 - Verify checkout with missing postal code', async ({ page }) => {

    const checkoutPage = new CheckoutPage(page);

    // Fill billing address with postal code missing
    await page.getByTestId('country').selectOption({ label: 'India' });
    await page.getByTestId('house_number').fill('42');
    await page.getByTestId('street').fill('Test Street');
    await page.getByTestId('city').fill('New Delhi');
    await page.getByTestId('state').fill('Delhi');

    // Verify checkout button remains disabled
    await expect(page.getByTestId('proceed-3')).toBeDisabled();

});

test('A7.2 - Verify checkout with valid billing information', async ({ page }) => {

    const checkoutPage = new CheckoutPage(page);

    // Fill valid billing information
    await checkoutPage.fillBillingAddress();

    // Verify checkout button is enabled
    console.log('Checkout button enabled:',
    await expect(page.getByTestId('proceed-3')).toBeEnabled()
    );

});

//npx playwright test tests/products/negative-checkout.spec.ts --project=chromium --headed --debug