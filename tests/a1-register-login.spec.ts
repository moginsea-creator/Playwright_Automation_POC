import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

test('A1 - Register user through API and login through UI', async ({ request, page }) => {

    // STEP 1: Generate unique email
    const email = `amit${Date.now()}@example.com`;

    // STEP 2: Get password from environment variable
    const password = process.env.TEST_USER_PASSWORD;

    if (!password) {
        throw new Error('TEST_USER_PASSWORD is missing in .env file');
    }

    // STEP 3: Register user through API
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

    // STEP 4: Verify API registration
    expect(response.status()).toBe(201);

    console.log('User registered successfully:', email);

    // STEP 5: Create LoginPage object
    const loginPage = new LoginPage(page);

    // STEP 6: Open login page
    await loginPage.openLoginPage();

    // STEP 7: Login using API-created user
    await loginPage.login(email, password);

    // STEP 8: Verify successful login
    await loginPage.verifyLogin('Amit');
   // await expect(page.getByTestId('page-title')).toHaveText('My account');

});
//npx playwright test tests/a1-register-login.spec.ts --headed  --project=chromium --debug --config=playwright.config.ts --workers=1 --reporter=html










/* 

other example of API call
import { test, expect } from '@playwright/test';

test('A1 - Register user through API and login through UI', async ({ request, page }) => {

    // STEP 1: Generate unique email
    const email = `amit${Date.now()}@example.com`;

    // STEP 2: Get password from environment variable
    const password = process.env.TEST_USER_PASSWORD;

    if (!password) {
        throw new Error('TEST_USER_PASSWORD is missing in .env file');
    }

    // STEP 3: Register user through API
    const response = await request.post(
        'https://api.practicesoftwaretesting.com/users/register',
        {
            data: {
                first_name: 'Amit',
                last_name: 'Rajput',
                email,
                password
            }
        }
    );

    // STEP 4: Verify API registration
    expect(response.status()).toBe(201);
    console.log('User registered successfully:', email);

    // STEP 5: Open login page
    await page.goto('/auth/login');

    // STEP 6: Enter login credentials
    await page.getByTestId('email').fill(email);
    await page.getByTestId('password').fill(password);
    await page.getByTestId('login-submit').click();

    // STEP 7: Verify successful login
    await expect(page.getByTestId('page-title')).toHaveText('My account');







const reponce = await request.post ( 'url',{
data: {
key: value,
key2: value2

}}
);

expect(response.status()).toBe(201);
const responsebody = await response.json();
console.log('response body:', responsebody);





*/