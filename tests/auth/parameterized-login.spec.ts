import { test, expect } from '@playwright/test';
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
//npx playwright test tests/auth/parameterized-login.spec.ts --project=chromium --headed