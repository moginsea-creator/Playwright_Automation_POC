import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { ProductPage } from '../../pages/ProductPage';
import { CheckoutPage } from '../../pages/CheckoutPage';

test('A6 - Complete checkout using Cash on Delivery', async ({ page }) => {

    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const checkoutPage = new CheckoutPage(page);

    // STEP 1: Open homepage
    await homePage.openHomePage();

    // STEP 2: Search for product
    await homePage.searchProduct('Pliers');

    // STEP 3: Open product
    await productPage.openProduct('Pliers');

    // STEP 4: Add product to cart
    await productPage.addToCart();

    // STEP 5: Verify cart count
    await productPage.verifyCartCount('1');

    // STEP 6: Open cart
    await productPage.openCart();

    // STEP 7: Proceed from sign-in
    await checkoutPage.proceedFromSignIn();

        // STEP 7.1: Proceed from sign-in
    await checkoutPage.proceedFromSignIn2();

    // STEP 8: Fill billing address
    await checkoutPage.fillBillingAddress();

    // STEP 9: Proceed from billing address
    await checkoutPage.proceedFromBilling();

    // STEP 10: Select payment method
    await checkoutPage.selectPaymentMethod('Cash on Delivery');

    // STEP 11: Check payment
    await checkoutPage.checkPayment();

    // STEP 12: Confirm payment
    await checkoutPage.confirmPayment();

    // STEP 13: Verify successful payment
    await checkoutPage.verifyPaymentSuccess();

});

//npx playwright test tests/products/checkout.spec.ts --project=chromium --headed --debug