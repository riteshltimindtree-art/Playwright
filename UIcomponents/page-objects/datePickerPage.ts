import { expect, Page } from "@playwright/test";
import { HelperBase } from "./helperBase";

export class DatePickerPage extends HelperBase{

    constructor(page : Page){
        super(page);
    }

    async selectCommonDatePickerDateFromToday (numberOfDaysFromToday: number){
        const calendarInputField = this.page.getByPlaceholder('Form picker');
        calendarInputField.click();
        const dateToVerify = await this.selectTheDateInTheCaldendar(numberOfDaysFromToday);
        await expect(calendarInputField).toHaveValue(dateToVerify);
    }
    
    async selectTheDateInTheRange(startDayFromToday : number, endDayFromToday : number){
        const calendarInputField = this.page.getByPlaceholder('Range picker');
        calendarInputField.click();
        const startDateVerify = await this.selectTheDateInTheCaldendar(startDayFromToday);
        const endDateVerify = await this.selectTheDateInTheCaldendar(endDayFromToday);
        const dateToVerify = `${startDateVerify} - ${endDateVerify}`;
        await expect(calendarInputField).toHaveValue(dateToVerify);
    }

    private async selectTheDateInTheCaldendar (numberOfDaysFromToday: number){

        //automatically select the date for tomorrow, next week, next month
        let date = new Date();
        date.setDate(date.getDate() + numberOfDaysFromToday);
        const expectedDate = date.getDate().toString();
        const expectedMonthShort = date.toLocaleString('En-US',{month: 'short'});
        const expectedMonthLong = date.toLocaleString('En-US',{month: 'long'});
        const expectedYear = date.getFullYear();
        const dateToVerify = `${expectedMonthShort} ${expectedDate}, ${expectedYear}`;
      
        //Assertion of the month and year
        let calendarMonthAndYear = await this.page.locator('nb-calendar-view-mode').textContent();
        const expectedMonthAndYear = `${expectedMonthLong} ${expectedYear}`;
        while(!calendarMonthAndYear.includes(expectedMonthAndYear)){
          await this.page.locator('.next-month').click();
          calendarMonthAndYear = await this.page.locator('nb-calendar-view-mode').textContent();
        }
        await this.page.locator('.day-cell.ng-star-inserted').getByText(expectedDate,{exact: true}).click();
        return dateToVerify;
    }

}