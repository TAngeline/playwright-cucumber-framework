import { Given, When, Then } from '@cucumber/cucumber';
import { pageFixture } from './hooks/browserContextFixture';

const url = "https://webdriveruniversity.com/";

Given('I navigate to the webdriveruniversity.com homepage', async function () {
    await pageFixture.page.goto(url);
});

When('I click on the Contact Us button', async function () {
    const contactUs_Button = pageFixture.page.getByRole('link', { name: 'CONTACT US Contact Us Form' });
    await contactUs_Button.click();
});

When('I switch to the new browser tab', async function () {
    await pageFixture.context.waitForEvent('page');

    const allPages = await pageFixture.context.pages();

    pageFixture.page = allPages[allPages.length - 1];

    await pageFixture.page.bringToFront();

    await pageFixture.page.setViewportSize({ width: 1920, height: 1080 });
});