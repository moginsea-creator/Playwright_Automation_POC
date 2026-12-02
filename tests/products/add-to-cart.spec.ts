import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { ProductPage } from '../../pages/ProductPage';

test('A5 - Add multiple products to cart', async ({ page }) => {

    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);

    // Add first product
    await homePage.openHomePage();
    await homePage.searchProduct('Pliers');//('Combination Pliers');

    await productPage.openProduct('Pliers');//('Combination Pliers');
    await productPage.addToCart();
    await productPage.verifyCartCount('1');

    

    // Add second product
    await homePage.openHomePage();
    await homePage.searchProduct('Claw Hammer');

    await productPage.openProduct('Claw Hammer');
    await productPage.addToCart();

    // Verify cart count
    //await expect(
    //page.getByTestId('nav-cart')
      //  ).toContainText('2', { timeout: 20000 });

    await expect(
       page.getByTestId('nav-cart')
            ).toContainText('2');
// Open cart
    await productPage.openCart();
});


//npx playwright test tests/products/add-to-cart.spec.ts --headed