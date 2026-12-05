import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';

test.use({
    storageState: {
        cookies: [],
        origins: [],
    },
});

const loginScenarios = [
    {
        name: 'Valid login',
        emailType: 'registered',
        passwordType: 'correct',
        shouldLogin: true,
    },
    {
        name: 'Wrong password',
        emailType: 'registered',
        passwordType: 'wrong',
        shouldLogin: false,
    },
    {
        name: 'Empty email and password',
        emailType: 'empty',
        passwordType: 'empty',
        shouldLogin: false,
    },
    {
        name: 'Invalid email format',
        emailType: 'invalid',
        passwordType: 'correct',
        shouldLogin: false,
    },
];

for (const scenario of loginScenarios) {

    test(`A8 - ${scenario.name}`, async ({ page, request }) => {

        // STEP 1: Get password from environment variable
        const password = process.env.TEST_USER_PASSWORD;

        if (!password) {
            throw new Error('TEST_USER_PASSWORD is missing in .env');
        }

        // STEP 2: Generate a fresh email
        const email = `amit${Date.now()}@example.com`;

        // STEP 3: Register a user only when required
        if (scenario.emailType === 'registered') {

            const response = await request.post(
                'https://api.practicesoftwaretesting.com/users/register',
                {
                    data: {
                        first_name: 'Amit',
                        last_name: 'Rajput',
                        email: email,
                        password: password,
                    },
                }
            );

            expect(response.status()).toBe(201);

            console.log('User registered:', email);
        }

        // STEP 4: Decide which email to use
        let loginEmail = email;

        if (scenario.emailType === 'empty') {
            loginEmail = '';
        }

        if (scenario.emailType === 'invalid') {
            loginEmail = 'invalid-email';
        }

        // STEP 5: Decide which password to use
        let loginPassword = password;

        if (scenario.passwordType === 'wrong') {
            loginPassword = 'WrongPassword123!';
        }

        if (scenario.passwordType === 'empty') {
            loginPassword = '';
        }

        // STEP 6: Create LoginPage object
        const loginPage = new LoginPage(page);

        // STEP 7: Open login page
        await loginPage.openLoginPage();

        // STEP 8: Perform login
        await loginPage.login(loginEmail, loginPassword);

        // STEP 9: Verify result
        if (scenario.shouldLogin) {

            await expect(page).toHaveURL(/account/);

        } else {

            await expect(page).toHaveURL(/login/);

        }

    });
}
//npx playwright test tests/auth/parameterized-login.spec.ts --project=chromium --headed



/*import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.use({
    storageState: {
        cookies: [],
        origins: [],
    },
});

const loginScenarios = [
    {
        name: 'Valid login',
        email: process.env.TEST_USER_EMAIL!,
        password: process.env.TEST_USER_PASSWORD!,
        shouldLogin: true,
    },
    {
        name: 'Wrong password',
        email: process.env.TEST_USER_EMAIL!,
        password: 'WrongPassword123!',
        shouldLogin: false,
    },
    {
        name: 'Empty email and password',
        email: '',
        password: '',
        shouldLogin: false,
    },
    {
        name: 'Invalid email format',
        email: 'invalid-email',
        password: process.env.TEST_USER_PASSWORD!,
        shouldLogin: false,
    },
];

for (const scenario of loginScenarios) {

    test(`A8 - ${scenario.name}`, async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.openLoginPage();

        await loginPage.login(
            scenario.email,
            scenario.password
        );

        if (scenario.shouldLogin) {

            await expect(page).toHaveURL(/account/);

        } else {

            await expect(page).toHaveURL(/login/);

        }

    });
    }
*/
//npx playwright test tests/auth/parameterized-login.spec.ts --project=chromium --headed