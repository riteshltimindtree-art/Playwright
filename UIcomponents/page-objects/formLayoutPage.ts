import { Page } from "@playwright/test";
import { HelperBase } from "./helperBase";

export class FormLayoutPage extends HelperBase{

    constructor(page : Page){
        super(page);
    }

    async submitUsingTheGripFormWithCredentialsAndSelectOption(email : string, password: string, optionText: string){
        const usingTheGridForm = this.page.locator("nb-card", { hasText: "Using the Grid" });
        await usingTheGridForm.getByRole("textbox", { name: "Email" }).fill(email);
        await usingTheGridForm.getByRole("textbox", { name: "Password" }).fill(password);
        await usingTheGridForm.getByRole("radio", { name: optionText }).check({ force: true });
        await usingTheGridForm.getByRole('button').click();
    }

   /**
    * This function will fill out the inline form with credentials 
    * @param name - should be first name and last name
    * @param email - should be the email of the user
    * @param remeberMe - should be true or false
    */
    async submitInlineFormWithCredentialsAndCheckbox(name : string, email: string, remeberMe: boolean){
        const usingTheGridForm = this.page.locator("nb-card", { hasText: "Inline Form" });
        await usingTheGridForm.getByRole("textbox", { name: "Jane Doe" }).fill(name);
        await usingTheGridForm.getByRole("textbox", { name: "Email" }).fill(email);
        if(remeberMe)
            await usingTheGridForm.getByRole("checkbox").check({ force: true });
        await usingTheGridForm.getByRole('button').click();
    }
}