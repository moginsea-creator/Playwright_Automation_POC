import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { ProductPage } from '../../pages/ProductPage';
import { CartPage } from '../../pages/CartPage';

test('A5 - Add multiple products and update quantity', async ({ page }) => {

    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);

    // STEP 1: Add first product
    await homePage.openHomePage();
    await homePage.searchProduct('Pliers');

    await productPage.openProduct('Pliers');
    await productPage.addToCart();

    await productPage.verifyCartCount('1');

    // STEP 2: Add second product
    await homePage.openHomePage();
    await homePage.searchProduct('Claw Hammer');

    await productPage.openProduct('Claw Hammer');
    await productPage.addToCart();

    // STEP 3: Verify cart count
    await expect(page.getByTestId('nav-cart')).toContainText('2');

    // STEP 4: Open cart
    await productPage.openCart();

    // STEP 5: Update Pliers quantity
    await cartPage.updateQuantity('Pliers', 2);

    // STEP 6: Verify updated quantity
    await cartPage.verifyQuantity('Pliers', 2);

    // STEP 7: Get product price
    const productPrice = await cartPage.getProductPrice('Pliers');

   // STEP 8: Calculate expected line total
     const expectedLineTotal = productPrice * 2;

   // STEP 9: Verify individual product total
     await expect.poll(() => cartPage.getLineTotal('Pliers')).toBeCloseTo(expectedLineTotal, 2);

   // STEP 10: Get all line totals
     const pliersTotal = await cartPage.getLineTotal('Pliers');
     const hammerTotal = await cartPage.getLineTotal('Claw Hammer');

   // STEP 11: Calculate expected cart total
      const expectedCartTotal = pliersTotal + hammerTotal;

   // STEP 12: Verify cart total
      await expect.poll(
        () => cartPage.getCartTotal()
        ).toBeCloseTo(expectedCartTotal, 2);
});


//npx playwright test tests/products/cart-quantity.spec.ts --headed


/*import { test } from '@playwright/test';
import { CartPage } from '../../pages/CartPage';

test('A5 - Update product quantity in cart', async ({ page }) => {

    const cartPage = new CartPage(page);

    await page.goto('/checkout');

    await cartPage.updateQuantity('Pliers', 2);

    await cartPage.verifyQuantity('Pliers', 2);
});
*/
