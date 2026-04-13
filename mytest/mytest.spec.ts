import {test,expect} from '@playwright/test';

test('Should load homepage with correct title', async ({page}) => {
    await page.goto('https://katalon-demo-cura.herokuapp.com/');
    await page.getByRole('link', { name: 'Make Appointment' }).click();
    await page.getByLabel('Username').click();
    await page.getByLabel('Username').fill('John Doe');
    await page.getByLabel('Password').click();
    await page.getByLabel('Password').fill('ThisIsNotAPassword');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.getByLabel('Facility').selectOption('Hongkong CURA Healthcare Center');
    await page.getByRole('checkbox', { name: 'Apply for hospital readmission' }).check();
    await page.getByRole('radio', { name: 'Medicare' }).check();
    await page.getByRole('textbox', { name: 'Visit Date (Required)' }).click();
    await page.getByRole('cell', { name: '23' }).click();
    await page.getByRole('textbox', { name: 'Comment' }).click();
    await page.getByRole('textbox', { name: 'Comment' }).fill('fver');
    await page.goto('https://katalon-demo-cura.herokuapp.com/');
    await page.getByRole('heading', { name: 'We Care About Your Health' }).click();
    await page.getByRole('link', { name: 'Make Appointment' }).click();
    await page.getByLabel('Username').click();
    await page.getByLabel('Usernam  e').click();
    await page.getByLabel('Username').click();await page.getByRole('button', { name: 'Book Appointment' }).click();
    await page.getByRole('link', { name: 'Go to Homepage' }).click();
    
   // await page.getByText('Login failed! Please ensure').click();
   
   // await expect(page.locator('#login')).toContainText('Login Please login to make appointment. Login failed! Please ensure the username and password are valid. Demo account Username Password Login');

})


