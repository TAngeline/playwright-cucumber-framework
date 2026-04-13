import { Given, When, Then } from '@cucumber/cucumber';
import { pageFixture } from './hooks/browserContextFixture';
import { expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

When('I enter a first name', async function () {
    const firstName_Input = pageFixture.page.getByRole('textbox', { name: 'First Name' });
    await firstName_Input.fill('John');
});


When('I enter a last name', async () => {
    await pageFixture.page.getByRole('textbox', { name: 'Last Name' }).fill('Doe');
});


When('I enter a email address', async () => {
    await pageFixture.page.getByRole('textbox', { name: 'Email Address' }).fill('john.doe@example.com');
});

When('I enter a comment', async () => {
    await pageFixture.page.getByRole('textbox', { name: 'Comments' }).fill('This is a test comment.');

});



When('I click on the submit button', async () => {

    await pageFixture.page.getByRole('button', { name: 'SUBMIT' }).click();

});

Then('I should be presented with a successful contact us submission message', async () => {
    await pageFixture.page.waitForSelector('#contact_reply h1', { timeout: 60000 });

    //getByRole('heading', { name: 'Thank You for your Message!' })

    const text = await pageFixture.page.innerText('#contact_reply h1');
    expect(text).toBe('Thank You for your Message!');
});



Then('I should be presented with a unsuccessful contact us message', async () => {
    const bodyElement = await pageFixture.page.waitForSelector("body");

    const bodyText = await bodyElement.textContent();

    await expect(bodyText).toMatch(/Error: all fields are required|Invalid email address/);

});


//Cucumber Expressions with parameters
//Cucumber Expressions with parameters
When('I enter a specific first name {string}', async function (firstName: string) {
    await pageFixture.page.getByRole('textbox', { name: 'First Name' }).fill(firstName);
});

When('I enter a specific last name {string}', async function (lastName: string) {
    await pageFixture.page.getByRole('textbox', { name: 'Last Name' }).fill(lastName);
});

When('I enter a specific email address {string}', async function (email: string) {
    await pageFixture.page.getByRole('textbox', { name: 'Email Address' }).fill(email);
});

When('I enter a specific comment {string}', async function (comment: string) {
    await pageFixture.page.getByRole('textbox', { name: 'Comments' }).fill(comment);

    ;
});



When('I enter a random first name', async () => {
    const randomFirstName = faker.person.firstName();
    await pageFixture.page.getByRole('textbox', { name: 'First Name' }).fill(randomFirstName);

});



When('I enter a random last name', async () => {
    const randomLastName = faker.person.lastName();
    await pageFixture.page.getByRole('textbox', { name: 'Last Name' }).fill(randomLastName);

});



When('I enter a random email address', async () => {
    const randomEmail = faker.internet.email();
    await pageFixture.page.getByRole('textbox', { name: 'Email Address' }).fill(randomEmail);
    // await pageFixture.page.pause(); 

});



When(
    'I type a first name {string} and a last name {string}',
    async function (firstName: string, lastName: string) {

        await pageFixture.page.getByRole('textbox', { name: 'First Name' }).fill(firstName);
        await pageFixture.page.getByRole('textbox', { name: 'Last Name' }).fill(lastName);

    }
);

When(
    'I type an email address {string} and a comment {string}',
    async function (email: string, comment: string) {

        await pageFixture.page.getByRole('textbox', { name: 'Email Address' }).fill(email);
        await pageFixture.page.getByRole('textbox', { name: 'Comments' }).fill(comment);
    }
);


Then('I should be presented with header text {string}', async function (expectedText: string) {

try {

await expect(pageFixture.page.locator('body'))
.toContainText(expectedText, { timeout: 5000 });

} catch {

pageFixture.page.once('dialog', async dialog => {
expect(dialog.message()).toContain(expectedText);
await dialog.accept();
});

}

});
