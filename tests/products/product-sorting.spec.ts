import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';

test('A4 - Sort products by name A to Z', async ({ page }) => {

    // STEP 1: Create HomePage object
    const homePage = new HomePage(page);

    // STEP 2: Open homepage
    await homePage.openHomePage();

    // STEP 3: Select Name A-Z
    await homePage.sortProducts('Name (A - Z)');

    // STEP 4: Get product names
    const actualNames = await homePage.getProductNames();

    // STEP 5: Create expected alphabetical order
    const expectedNames = [...actualNames].sort((a, b) =>
        a.trim().localeCompare(b.trim())
    );

    // STEP 6: Verify sorting
    expect(actualNames).toEqual(expectedNames);

});

test('A4 - Sort products by price Low to High', async ({ page }) => {

    // STEP 1: Create HomePage object
    const homePage = new HomePage(page);

    // STEP 2: Open homepage
    await homePage.openHomePage();

    // STEP 3: Select price Low to High
    await homePage.sortProducts('Price (Low - High)');

    // STEP 4: Get actual prices
    const actualPrices = await homePage.getProductPrices();

    // STEP 5: Create expected ascending order
    const expectedPrices = [...actualPrices].sort((a, b) => a - b);

    // STEP 6: Verify prices
    expect(actualPrices).toEqual(expectedPrices);

});

//npx playwright test tests/products/product-sorting.spec.ts --headed