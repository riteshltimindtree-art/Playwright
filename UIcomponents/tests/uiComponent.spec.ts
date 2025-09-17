import { test, expect } from "@playwright/test";

test.beforeEach("Before each test", async ({ page }) => {
  await page.goto("/");
});

test.describe("Form Layout", async () => {
  test.beforeEach(async ({ page }) => {
    await page.getByText("Forms").click();
    await page.getByText("Form Layouts").click();
  });

  // UI Components

  test("Input fields", async ({ page }) => {
    const usingTheGridEmailInput = page
      .locator("nb-card", { hasText: "Using the Grid" })
      .getByRole("textbox", { name: "email" });
    await usingTheGridEmailInput.fill("Test@test.com");
    await usingTheGridEmailInput.clear();
    await usingTheGridEmailInput.pressSequentially("test@test.com", {
      delay: 500,
    });

    //Generic Assertion
    const inputValue = await usingTheGridEmailInput.inputValue();
    expect(inputValue).toEqual("test@test.com");

    //locator assertion
    await expect(usingTheGridEmailInput).toHaveValue("test@test.com");
  });

  test("Radio Buttons", async ({ page }) => {
    const usingTheGridForm = page
      .locator("nb-card", { hasText: "Using the Grid" })
      .getByRole("textbox", { name: "email" });
    await usingTheGridForm
      .getByRole("radio", { name: "Option 1" })
      .check({ force: true });
    const radioStatus = await usingTheGridForm
      .getByRole("radio", { name: "Option 1" })
      .isChecked();
    expect(radioStatus).toBeTruthy();

    await expect(
      usingTheGridForm.getByRole("radio", { name: "Option 1" })
    ).toBeChecked();

    await usingTheGridForm
      .getByRole("radio", { name: "Option 2" })
      .check({ force: true });
    expect(
      await usingTheGridForm
        .getByRole("radio", { name: "Option 1" })
        .isChecked()
    ).toBeFalsy();
    expect(
      await usingTheGridForm
        .getByRole("radio", { name: "Option 1" })
        .isChecked()
    ).toBeTruthy();
  });
});


test("Checkbox", async ({ page }) => {
  await page.getByText("Modal & Overlays").click();
  await page.getByText("Toastr").click();
  await page.getByRole('checkbox',{name: 'Hide on click'}).uncheck({force:true});
  await page.getByRole('checkbox',{name: 'Prevent arising of duplicate toast'}).check({force:true});
  const allBoxes = page.getByRole('checkbox');
  for(const box of await allBoxes.all()){
    await box.uncheck({force:true});
    expect(await box.isChecked()).toBeFalsy();
  }
});

test("List and dropdowns", async ({ page }) => {
  const dropdownMenu = page.locator('ngx-header nb-select');
  await dropdownMenu.click();
  // page.getByRole('list');  when the list have ul tag
  // page.getByRole('listitem'); when the list have li tag  

  const optionList = page.locator('nb-option-list nb-option');
  await expect(optionList).toHaveText(["Light","Dark","Cosmic","Corporate"]);
  await optionList.filter({hasText:"Cosmic"}).click();
  const header = page.locator('nb-layout-header');
  await expect(header).toHaveCSS('background-color', 'rgb(50, 50, 89)'); 

  const colors = {
    "Light": "rgb(255, 255, 255)",
    "Dark": "rgb(34, 43, 69)",
    "Cosmic": "rgb(50, 50, 89)",
    "Corporate":"rgb(255, 255, 255)"
  }
  await dropdownMenu.click();
  for(const color in colors){
    await optionList.filter({hasText: color}).click();
    await expect(header).toHaveCSS('background-color',colors[color]); 
    if(color != "Corporate"){
      await dropdownMenu.click();
    }
  }
});

test("Tooltips", async ({ page }) => {
  await page.getByText("Modal & Overlays").click();
  await page.getByText("Tooltip").click();

  const tootTipCard = page.locator('nb-card',{hasText: 'Tooltip Placements'});
  await tootTipCard.getByRole('button',{name: 'Top'}).hover();

  page.getByRole('tooltip'); //Only works if you have a role tooltip created
  const tooltip =  await page.locator('nb-tooltip').textContent();
  expect(tooltip).toEqual('This is a tooltip');
});


test("Dialog box", async ({ page }) => {
  await page.getByText("Tables & Data").click();
  await page.getByText("Smart Table").click();  
  page.on('dialog',dialog =>{
    expect(dialog.message()).toEqual('Are you sure you want to delete?');
    dialog.accept();
  });
  await page.getByRole('table').locator('tr',{hasText:"mdo@gmail.com"}).locator('.nb-trash').click();

  await expect(page.locator('table tr').first()).not.toHaveText('mdo@gmail.com');
});


test("Web Table 1", async ({ page }) => {
  await page.getByText("Tables & Data").click();
  await page.getByText("Smart Table").click();  
  
  //Get the row by any text in the row
  const targetRow = page.getByRole('row', {name:'twitter@outlook.com'});
  await targetRow.locator('.nb-edit').click();
  await page.locator('input-editor').getByPlaceholder('Age').clear();
  await page.locator('input-editor').getByPlaceholder('Age').fill('20');

  //Get the row based on the value in the specific column
  await page.locator('.ng2-smart-pagination').getByText('2').click();
  const targetRowById = page.getByRole('row',{name:'11'}).filter({has: page.locator('td').nth(1).getByText('11')});
  targetRowById.locator('.nb-edit').click();
  await page.locator('input-editor').getByPlaceholder('E-mail').clear();
  await page.locator('input-editor').getByPlaceholder('E-mail').fill('xyz@gmail.com');
  await page.locator('.nb-checkmark').click();
  await expect(targetRowById.locator('td').nth(5)).toHaveText('xyz@gmail.com');
});



test("Web Table 2", async ({ page }) => {
  await page.getByText("Tables & Data").click();
  await page.getByText("Smart Table").click();  

  //filter of the table
  const ages = ["20","30","40","200"];
  for(let age of ages){
    await page.locator('input-filter').getByPlaceholder('Age').clear();
    await page.locator('input-filter').getByPlaceholder('Age').fill(age);
    await page.waitForTimeout(500);
    const ageRows = page.locator('tbody tr');   
    for(let row of await ageRows.all()){
      const cellValue = await row.locator('td').last().textContent();
      if(age == '200'){
        expect(await page.getByRole('table').textContent()).toContain('No data found');    
      }
      else{
       expect(cellValue).toEqual(age);
      }   
    }
  }
});

test("Date picker 1", async ({ page }) => {
  await page.getByText("Forms").click();
  await page.getByText("Datepicker").click();

  const calendarInputField = page.getByPlaceholder('Form picker');
  calendarInputField.click();

  //automatically select the date for tomorrow, next week, next month
  let date = new Date();
  date.setDate(date.getDate() + 1);
  const expectedDate = date.getDate().toString();
  //1st method
  const month = date.getMonth();
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May" , "Jun", "Jul", "Aug", "Sept", "Oct", "Nov", "Dec",];
  const monthExp = monthNames[month];
  //2nd method
  const expectedMonthShort = date.toLocaleString('EN-US',{month: 'short'});
  const expectedYear = date.getFullYear();
  const dateToVerify = `${monthExp} ${expectedDate}, ${expectedYear}`;

  //Assertion of the month and year
  let calendarMonthAndYear = await page.locator('nb-calendar-view-mode').textContent();
  const expectedMonthLong = date.toLocaleString('EN-US',{month: 'long'});
  const expectedMonthAndYear = ` ${expectedMonthLong} ${expectedYear} `;
  while(!calendarMonthAndYear.includes(expectedMonthAndYear)){
    await page.locator('.next-month').click();
    calendarMonthAndYear = await page.locator('nb-calendar-view-mode').textContent();
  }
  await page.locator('[class = "day-cell ng-star-inserted"]').getByText(expectedDate,{exact: true}).click();
  await expect(calendarInputField).toHaveValue(dateToVerify);
});


test("Sliders", async ({ page }) => {
  //Update attributes
  const tempGauge = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger circle')
  tempGauge.evaluate( node=>{
    node.setAttribute('cx','232.6309883354377');
    node.setAttribute('cy','232.6309883354377');
  })
  await tempGauge.click();

  //Actual Mouse Movements
  const tempBox = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger')
  await tempBox.scrollIntoViewIfNeeded();
  const box = await tempBox.boundingBox();
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x,y);
  await page.mouse.down();
  //Left
  await page.mouse.move(x-100,y);
  await page.mouse.move(x-100,y+100);
  await page.mouse.up();
  await expect(tempBox).toContainText('12');
});