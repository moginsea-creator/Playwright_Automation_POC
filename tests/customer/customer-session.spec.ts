import { test, expect } from '@playwright/test';

test('A2 - Verify customer session is reused', async ({ page }) => {

    // STEP 1: Open Toolshop homepage
    await page.goto('https://practicesoftwaretesting.com');

    // STEP 2: Verify customer is already logged in
    await expect(page.getByText('Amit')).toBeVisible();
    //await expect(page.getByTestId('page-title')).toHaveText('My account');

    console.log('Customer session reused successfully!');

});
//npx playwright test tests/customer/customer-session.spec.ts --headed
