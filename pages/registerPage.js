import { expect } from "@playwright/test";
import fs from "fs";
const registerData = JSON.parse(fs.readFileSync(new URL("../config/registerData.json", import.meta.url), "utf-8"));
import {logger} from "../utilities/logger.js";


export class RegisterPage {
    constructor(page) {
        this.page = page;
        this.profileIcon = this.page.locator("//i[@class='fas fa-user']");
        this.listOfLinks = this.page.locator("//div[@class='list-group mb-3']//a");
        this.personalDetails = this.page.locator("//form[@id='form-register']");
        this.firstName = this.page.getByPlaceholder("First Name");
        this.lastName = this.page.getByPlaceholder("Last Name");
        this.email = this.page.getByPlaceholder("E-Mail");
        this.password = this.page.getByPlaceholder("Password");
        this.subscribe = this.page.locator("//input[@id='input-newsletter']");
        this.agreeCondition = this.page.locator("//input[@name='agree']");
        this.continueBtn = this.page.getByRole("button", { name: "Continue" });
    }

    async navigateToAccountPage() {
        await this.profileIcon.click();
        await expect.soft(this.page).toHaveURL(registerData.applicationDetails.accountUrl);
        logger.info(`Navigated to: ${registerData.applicationDetails.accountUrl}...!`);
    }

    async navigateToRegisterPage() 
    {
        const links = this.listOfLinks;
        const registerLink = await links.filter({hasText:"Register"});
        await expect.soft(registerLink).toBeVisible();
        await registerLink.click();

        await expect.soft(this.page).toHaveURL(registerData.applicationDetails.registerUrl);
        logger.info(`Navigated to: ${registerData.applicationDetails.registerUrl}...!`);
       
        await this.personalDetails.scrollIntoViewIfNeeded();
    }

    async registerForm(firstName,lastName,email,password)
    {
        await this.firstName.fill(firstName);
        logger.info(`Filled First Name: ${firstName}...!`);

        await this.lastName.fill(lastName);
        logger.info(`Filled Last Name: ${lastName}...!`);

        await this.email.fill(email);
        logger.info(`Filled Email: ${email}...!`);

        await this.password.fill(password);
        logger.info("Filled Password: ********...!");

        await this.subscribe.check();
        logger.info("Checked Subscribe checkbox...!");

        await this.agreeCondition.check();
        logger.info("Checked Agree to Terms & Conditions checkbox...!");

        await this.continueBtn.click();
        logger.info("Clicked Continue button...!");

        await this.page.waitForURL((url) => url.href.includes(registerData.applicationDetails.accountSuccessUrl));
        await expect.soft(this.page.url()).toContain(registerData.applicationDetails.accountSuccessUrl);
        logger.info(`Navigated to: ${this.page.url()}...!`);
        await expect.soft(this.page).toHaveTitle("Your Account Has Been Created!");
        logger.pass("Verified page title: Your Account Has Been Created!...!");
    }
}