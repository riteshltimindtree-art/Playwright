import { test, expect } from "@playwright/test";
import { PageManager } from "../page-objects/pageManager";
import {faker} from '@faker-js/faker'

test.beforeEach("Before each test", async ({ page }) => {
  await page.goto("/");
});


test("Navigation page", async ({ page }) => {
    const pm = new PageManager(page);
    await pm.navigateTo().formLayoutPage();
    await pm.navigateTo().toastrPage();
    await pm.navigateTo().datePickerPage();
    await pm.navigateTo().smartTablePage();
    await pm.navigateTo().tooltipPage();
});

test("Parameterized methods for using the grid", async ({ page }) => {
  const pm = new PageManager(page);
  await pm.navigateTo().formLayoutPage();
  await pm.onFormLayoutPage().submitUsingTheGripFormWithCredentialsAndSelectOption("abc@gmail.com","abc@123","Option 1");
});


test("Parameterized methods for inline form", async ({ page }) => {
  const pm = new PageManager(page);
  const randomFullName = faker.person.fullName();
  const randomEmail = `${randomFullName.replace(' ','')}${faker.number.int}@gmail.com`
  await pm.navigateTo().formLayoutPage();
  await pm.onFormLayoutPage().submitInlineFormWithCredentialsAndCheckbox(randomFullName,"abc@gmail.com",true);
});

test("Date Picker methods", async ({ page }) => {
  const pm = new PageManager(page);
  await pm.navigateTo().datePickerPage();
  await page.screenshot({path: 'screenshot/datePicker.png'})
  const buffer = await page.screenshot();
  console.log(buffer.toString('base64'));
  await pm.onDatePickerPage().selectCommonDatePickerDateFromToday(10);
  await pm.onDatePickerPage().selectTheDateInTheRange(3,5);
});
  