import { test, expect } from '@playwright/test';

test('A1 - Register a new user through API', async ({ request }) => {

    // Step 1: Generate a unique email
    const email = `amit${Date.now()}@example.com`;

    // Step 2: Get password from .env file
    const password = process.env.TEST_USER_PASSWORD!;

    // Step 3: Send POST request to register user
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

    // Step 4: Verify API status
    expect(response.status()).toBe(201);

    // Step 5: Read API response
    const responseBody = await response.json();

    // Step 6: Print response in terminal
    console.log('Registration Email:', email);
    console.log('API Response:', responseBody);

});
//npx playwright test tests/api/register-user.spec.ts --headed  --project=chromium --config=playwright.config.ts --workers=1 --reporter=html