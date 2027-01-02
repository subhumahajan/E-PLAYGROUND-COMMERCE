import {expect} from "@playwright/test";
import fs from "fs";
const registerData = JSON.parse(fs.readFileSync(new URL("../config/registerData.json", import.meta.url), "utf-8"));
import {logger} from "../utilities/logger.js";
export class LoginPage
{
    constructor(page)
    {
        this.page = page;

        this.myAccount = this.page.locator("//div[@class='pg-nav-account pg-dd']/a");
        this.loginLink = this.page.locator("//div[@class='pg-dd-panel pg-dd-right']/a[1]");
        this.emailAddress = this.page.getByPlaceholder("E-Mail Address");
        this.password = this.page.getByPlaceholder("Password");
        this.loginButton = this.page.getByRole("button", {name:"Login"});
    }

    async clickOnLoginLink()
    {
        await this.myAccount.hover();
        await this.loginLink.click();
        await this.page.waitForURL((url) => url.href.includes(registerData.applicationDetails.accountLoginUrl));
        await expect.soft(this.page.url()).toContain(registerData.applicationDetails.accountLoginUrl); 
        logger.info(`Navigate to: ${this.page.url()}...!`);  
        logger.info("User On Login Page...!");
    }

    async loginToApplication(email,password)
    {
        await this.emailAddress.fill(email);
        logger.info(`Filled Email: ${email}...!`);
        await this.password.fill(password);
        logger.info("Filled Password: ********...!");
        await this.loginButton.click();
        logger.info("User Clicks on Login Button...!")
        
        await this.page.waitForURL((url) => url.href.includes(registerData.applicationDetails.myAccountUrl));
        await expect.soft(this.page.url()).toContain(registerData.applicationDetails.myAccountUrl); 
        logger.info(`Navigate to: ${this.page.url()}...!`);  

        await expect(this.page).toHaveTitle("My Account");
        logger.info("User On My Account")
    }
}