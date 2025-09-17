import { test } from "../test-options";
import { PageManager } from "../page-objects/pageManager";
import {faker} from '@faker-js/faker'


test("Parameterized methods for inline form", async ({ page, formLayoutPage }) => {
  const pm = new PageManager(page);
  const randomFullName = faker.person.fullName();
  const randomEmail = `${randomFullName.replace(' ','')}${faker.number.int(100)}@gmail.com`
  await pm.onFormLayoutPage().submitUsingTheGripFormWithCredentialsAndSelectOption(process.env.USERNAME,process.env.PASSWORD, 'Option 2');
  await pm.onFormLayoutPage().submitInlineFormWithCredentialsAndCheckbox(randomFullName,randomEmail,true);
});