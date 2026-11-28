import {test, expect} from '@playwright/test';

test('Verify ToolShop Homepage', async ({page}) =>{

    await page.goto('https://practicesoftwaretesting.com');

    await expect(page).toHaveURL('https://practicesoftwaretesting.com');
});

//npx playwright  test tests/homepage.spec.ts --project=chromium --headed
