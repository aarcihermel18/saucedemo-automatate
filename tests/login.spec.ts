import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import * as fs from 'node:fs';

const csvData = fs.readFileSync(
    'test-data/login.csv', 'utf-8'
);

const credentials = csvData.match(/"([^"]+)"/)![1];
const [username, password] = credentials.split(',');

test('Successful login using CSV', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login(username, password);

    await expect(page).toHaveURL(/inventory.html/);
});