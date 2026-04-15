import { test, expect } from '@playwright/test';

test.describe('Make Appointments', () => {

    test.beforeEach("Login with valid credentials", async ({ page }) => {
        await page.goto('https://katalon-demo-cura.herokuapp.com/');
        await page.getByRole('link', { name: 'Make Appointment' }).click();
        await page.getByLabel('Username').fill('John Doe');
        await page.getByLabel('Password').fill('ThisIsNotAPassword');
        await page.getByRole('button', { name: 'Login' }).click();
    });

    test('Book Appointment', async ({ page }) => {

        await page.getByLabel('Facility').selectOption('Hongkong CURA Healthcare Center');
        await page.getByRole('radio', { name: 'Medicaid' }).check();
        
        await page.getByRole('textbox', { name: 'Visit Date (Required)' }).click();
        await page.getByRole('textbox', { name: 'Visit Date (Required)' }).fill('30/12/2024');
       // await page.getByRole('textbox', { name: 'Visit Date (Required)' }).press('Enter');
       
       
        await page.getByRole('textbox', { name: 'Comment' }).fill('This is multi line comment - playwright');
        await page.getByRole('button', { name: 'Book Appointment' }).click();

        await expect(page.locator('h2')).toContainText('Appointment Confirmation');
        await expect(page.getByText('Please be informed that your')).toBeVisible();
        await expect(page.locator('#summary')).toContainText('Go to Homepage');
    });

});