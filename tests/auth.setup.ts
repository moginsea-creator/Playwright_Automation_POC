import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import fs from 'node:fs';

const authFile = 'playwright/.auth/user.json';

setup('Authenticate customer', async ({ request, page }) => {

    // STEP 1: Create a unique email
    const email = `amit${Date.now()}@example.com`;

    // STEP 2: Get password from .env
    const password = process.env.TEST_USER_PASSWORD;

    if (!password) {
        throw new Error('Password is missing from .env');
    }

    // STEP 3: Register customer through API
    const response = await request.post(
        'https://api.practicesoftwaretesting.com/users/register',
        {
            data: {
                first_name: 'Amit',
                last_name: 'Rajput',
                email: email,
                password: password
            }
        }
    );

    // STEP 4: Verify registration
    expect(response.status()).toBe(201);

    console.log('Customer registered:', email);

    // STEP 5: Create LoginPage object
    const loginPage = new LoginPage(page);

    // STEP 6: Open login page
    await loginPage.openLoginPage();

    // STEP 7: Login customer
    await loginPage.login(email, password);

    // STEP 8: Verify login
    await loginPage.verifyLogin('Amit');

    // STEP 9: Create authentication folder
    fs.mkdirSync('playwright/.auth', { recursive: true });

    // STEP 10: Save authentication state
    await page.context().storageState({
        path: authFile
    });

    console.log('Authentication state saved successfully!');

});