import { test, expect } from '@playwright/test';

test('A9 - Get products through API', async ({ request }) => {

    const response = await request.get(
        `${process.env.API_BASE_URL}/products`
    );

    expect(response.status()).toBe(200);

    expect(response.headers()['content-type']).toContain('application/json');

    const responseBody = await response.json();

    expect(Array.isArray(responseBody.data)).toBeTruthy();

    expect(responseBody.data.length).toBeGreaterThan(0);

    const firstProduct = responseBody.data[0];

    expect(firstProduct).toHaveProperty('id');
    expect(firstProduct).toHaveProperty('name');
    expect(firstProduct).toHaveProperty('price');

});

//npx playwright test tests/api/get-products.spec.ts --project=chromium