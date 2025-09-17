import {expect, test } from "@playwright/test";

test.beforeEach('Run before every test',async ({page})=>{
    await page.goto('/');
    await page.getByText('Forms').click();
    await page.getByText('Form Layouts').click();
});

test.skip('locator syntax rules',async ({page})=>{
    await page.locator('#inputEmail1').click();
})

test.skip('Child elements',async ({page})=>{
    // await page.locator('nb-card nb-radio :text-is("Option-1")').click();
    await page.locator('nb-card').locator('nb-radio').locator(':text-is("Option-1")').click();
    await page.locator('nb-card').getByRole('button',{name: "Sign in"}).first().click();
})

test.skip('Parent element', async({page}) =>{
    await page.locator('nb-card', {hasText: "Using the Grid"}).getByRole('textbox', {name: "Email"}).click();
    await page.locator('nb-card', {has: page.locator('#inputEmail1')}).getByRole('textbox', {name: "Email"}).click();
    await page.locator('nb-card').filter({hasText: "Using the Grid"}).getByRole('textbox', {name: "Email"}).click();
})


test.skip('Reusing the locators', async({page}) =>{
    const basicForm = page.locator('nb-card').filter({hasText: "Basic form"});
    const emailField = basicForm.getByRole('textbox', {name: "Email"});
    await emailField.fill('test@test.com');
    await basicForm.getByRole('textbox', {name: "Password"}).fill('test123');
    await basicForm.getByRole('button').click();
    const buttonText =  basicForm.locator('button').textContent();
    expect(buttonText).toEqual('Submit');
    await expect(emailField).toHaveValue('test@test.com');
})

test('Extracting Value', async({page}) => {
    //Single Text value
    const basicForm = page.locator('nb-card').filter({hasText: "Basic form"});
    const buttonText = await basicForm.locator('button').textContent();
    expect(buttonText).toEqual('Submit');
    
    //All text Values
    const allRadioButtons = await page.locator('nb-radio').allTextContents();
    expect(allRadioButtons).toContain('Option 1');

    //Input Value
    const emailField  =  basicForm.getByRole('textbox', {name:'Email'});
    await emailField.fill('example@gmail.com');
    const emailValue = await emailField.inputValue();
    expect(emailValue).toEqual('example@gmail.com');

    const placeholderValue = await emailField.getAttribute('placeholder');
    expect(placeholderValue).toEqual('Email');
})


test('Assertions', async({page}) => {
    const basicFormBtn = page.locator('nb-card').filter({hasText: "Basic form"}).locator('button');
    //General Assertions    no wait
    const value = 5;
    expect(value).toEqual(5);
    
    const text = await basicFormBtn.textContent();
    expect(text).toEqual("Submit");

    //Locator Assertion (Wait for specific time)
    await expect(basicFormBtn).toHaveText("Submit");

    //Soft Assertion
    await expect.soft(basicFormBtn).toHaveText("Submit5");
    await basicFormBtn.click();
})

test('Auto Waiting', async({page}) => {
   
})