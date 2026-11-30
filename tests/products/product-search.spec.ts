import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';

test('A3 - Search for a product', async ({ page }) => {

    // STEP 1: Create HomePage object
    const homePage = new HomePage(page);

    // STEP 2: Open website
    await homePage.openHomePage();

    // STEP 3: Search for Pliers
    await homePage.searchProduct('Pliers');

    // STEP 4: Verify search results
    await expect(page.getByText('Pliers', { exact: false }).first())
        .toBeVisible();

});

//npx playwright test tests/products/product-search.spec.ts --headed