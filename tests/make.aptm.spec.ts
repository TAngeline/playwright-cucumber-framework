import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('https://katalon-demo-cura.herokuapp.com/');
    await page.getByLabel('Facility').selectOption('Hongkong CURA Healthcare Center');
    await page.getByRole('checkbox', { name: 'Apply for hospital readmission' }).check();
    await page.getByText('Medicaid').click();
    await page.getByRole('textbox', { name: 'Visit Date (Required)' }).click();
    await page.getByRole('cell', { name: '29' }).nth(1).click();
    await page.getByRole('textbox', { name: 'Comment' }).click();
    await page.getByRole('textbox', { name: 'Comment' }).fill('this is multiline comments made by codegen');
    await page.getByRole('button', { name: 'Book Appointment' }).click();
    await expect(page.locator('h2')).toContainText('Appointment Confirmation');
    await expect(page.getByRole('link', { name: 'Go to Homepage' })).toBeVisible();
});