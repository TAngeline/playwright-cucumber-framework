import { test, expect } from '@playwright/test';

test.describe('Make Appointments', () => {

    test.beforeEach("Login with valid credentials", async ({ page }) => {
        await page.goto('https://katalon-demo-cura.herokuapp.com/');
        
        await page.getByRole('link', { name: 'Make Appointment' }).click();
        //await page.getByRole('link', { name: 'Make Appointment' }).press('Enter');
        // await page.getByRole('link', { name: 'Make Appointment' }).dblclick();
       // await page.getByRole('link', { name: 'Make Appointment' }).click({button: 'right'});
       // await page.getByRole('link', { name: 'Make Appointment' }).hover();
       // await page.getByRole('link', { name: 'Make Appointment' }).click({timeout: 10000});


        await page.getByLabel('Username').fill('John Doe');
        // await page.getByLabel('Username').clear();
        // await page.getByLabel('Username').fill('John Doe');
        // await page.getByLabel('Username').pressSequentially('John Doe', {delay: 300});



        await page.getByLabel('Password').fill('ThisIsNotAPassword');
        await page.getByRole('button', { name: 'Login' }).click();
    });

    test('Book Appointment', async ({ page }) => {

        await expect(page.getByLabel("Facility")).toHaveValue('Tokyo CURA Healthcare Center');
      //  await page.getByLabel('Facility').selectOption('Hongkong CURA Healthcare Center');
      //  await page.getByLabel('Facility').selectOption({ label: 'Seoul CURA Healthcare Center' });
        // await page.getByLabel('Facility').selectOption({ index: 1});

        // let dropdownOptionsElement = page.getByLabel('Facility').locator('option')
        // await expect(dropdownOptionsElement).toHaveCount(3);

        // let listDropDownElements = await page.getByLabel("Facility").all()
        // let listofOptions = []
        // for(let ele of listDropDownElements){
        //     let text = await ele.textContent();
        //     if(text){
        //     listofOptions.push(text);
        //     }
        // }

        // console.log(listofOptions);


        



        await  expect(page.getByText("Medicare")).toBeChecked();
        await page.getByRole('radio', { name: 'Medicaid' }).click();

        expect(page.getByRole('radio', { name: 'Medicare' })).not.toBeChecked();



        await page.getByRole('textbox', { name: 'Visit Date (Required)' }).click();
        await page.getByRole('cell', { name: '30' }).nth(1).click();
        await page.getByRole('textbox', { name: 'Comment' }).fill('This is multi line comment - playwright');
        await page.getByRole('button', { name: 'Book Appointment' }).click();

        await expect(page.locator('h2')).toContainText('Appointment Confirmation');
        await expect(page.getByText('Please be informed that your')).toBeVisible();
        await expect(page.locator('#summary')).toContainText('Go to Homepage');
    });

});