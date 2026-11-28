import { Page, expect } from '@playwright/test';

export class LoginPage {

    constructor(private page: Page) {}

    // Open login page
    async openLoginPage() {

        await this.page.goto('https://practicesoftwaretesting.com/auth/login');

    }

    // Login using email and password
    async login(email: string, password: string) {

        await this.page.getByTestId('email').fill(email);

        await this.page.getByTestId('password').fill(password);

        await this.page.getByRole('button', { name: 'Login' }).click();

    }

    // Verify successful login
    async verifyLogin(firstName: string) {

        await expect(this.page.getByText(firstName)).toBeVisible();

    }

}