import { test, expect } from '@playwright/test';
import { ApiClient } from '../api/ApiClient';

test('GET - Validate user details', async ({ request }) => {
    const apiClient = new ApiClient(request);

    const response = await apiClient.get(
        'https://jsonplaceholder.typicode.com/users/1'
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.id).toBe(1);
    expect(body.name).toBeTruthy();

    expect(response.headers()['content-type'])
        .toContain('application/json');
});