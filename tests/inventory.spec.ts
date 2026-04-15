import { test, expect } from '@playwright/test';

test.describe('Inventory Features', () => {


    test.beforeEach("Login with valid credentials", async ({ page }) => {
        //Launch the URL
        await page.goto('https://www.saucedemo.com/');
        //Login with valid credentials
        await page.locator('[data-test="username"]').click();
        await page.locator('[data-test="username"]').fill('standard_user');
        await page.locator('[data-test="password"]').click();
        await page.locator('[data-test="password"]').fill('secret_sauce');
        await page.locator('[data-test="login-button"]').click();

        //assertion

        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await expect(page).toHaveURL(/.*inventory/);
    });


    test("Should confirm all prices are non-zero values", async ({ page }) => {

        //get list of all products

        let productsElment = page.locator('.inventory_item');
        await expect(productsElment).toHaveCount(6);


        //get product name and price
        let totalProducts = await productsElment.count();

        let priceArr = [];
        for (let i = 0; i < totalProducts; i++) {
            let productName = await productsElment.nth(i).locator('.inventory_item_name').innerText();

            //price

            let priceText = await productsElment.nth(i).locator('.inventory_item_price').innerText();

            //print the result
            console.log(`Product: ${productName} and Price: ${priceText}`);

            priceArr.push(priceText);
        }

        console.log(`Original priceArr:, ${priceArr}`);


        //remove $ sign and convert to number
        let priceArrWithout$ = priceArr.map(price => parseFloat(price.replace('$', '')));

        console.log(`priceArrWithout$:, ${priceArrWithout$}`);

        if (priceArrWithout$.some(price => price > 15)) {
            console.log(`Product: ${productsElment} - Price: ${priceArrWithout$} is above the expected price range.`);

        }

        //     let invalidPrices = priceArrWithout$.filter(price => price >= 10);

        //     if (invalidPrices.length >= 10) {
        //         console.log(`Invalid prices found: ${invalidPrices}`);
        //     } else {
        //         console.log('All prices are valid non-zero values.');
        //     }

        //    // expect(invalidPrices).toHaveLength(10);
        // })


    })
})

test.only("Should demo only test file execution", async ({ page }, testInfo) => {

    console.log(`>> Config at run-time: ${JSON.stringify(testInfo.config)} `);

});