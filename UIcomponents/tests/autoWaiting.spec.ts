import {expect, test } from "@playwright/test";

test.beforeEach('Run before every test',async ({page})=>{
    await page.goto(process.env.URL);
    await page.getByText('Button Triggering AJAX Request').click();
});

test.skip('auto waiting', async ({page}) => {
    const successButton = page.locator('.bg-success');
    // await successButton.click();
    // const text = await successButton.textContent();

    // await successButton.waitFor({state: "attached"});
    // const text = await successButton.allTextContents();
    // expect(text).toContain('Data loaded with AJAX get request.');


    expect(successButton).toHaveText('Data loaded with AJAX get request.', {timeout:20000});

})


test('Alternative Waits' ,async ({page})=>{
    const successButton = page.locator('.bg-success');
    
    //Wait for element
    await page.waitForSelector('.bg-success');

    //wait for particular response 
    await page.waitForResponse('http://uitestingplayground.com/ajaxdata');

    //wait for network calls to be completed (not recommended)
    await page.waitForLoadState('networkidle');

    await page.waitForTimeout(5000);
})