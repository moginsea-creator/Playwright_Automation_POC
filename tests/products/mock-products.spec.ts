import { test, expect } from '@playwright/test';

test('A10 - Mock products API and verify empty products', async ({ page }) => {

    // Intercept the products API request
    await page.route('**/products*', async (route) => {

        // Return our own fake API response
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({
                data: []
            })
        });

    });

    // Open the application
    await page.goto('/');

     // Print the visible text from the webpage
    //console.log(await page.locator('body').innerText());

    await expect(
    page.locator('[data-test="product-name"]')
).toHaveCount(0);
    
});

//npx playwright test tests/products/mock-products.spec.ts --project=chromium --headed