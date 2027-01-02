import {test} from "../fixtures/base.js";
import {RegisterPage} from "../pages/registerPage.js";
import { generateAndSaveCredentials } from "../utilities/encrypt.js";
import {logger} from "../utilities/logger.js";
import fs from "fs";
const registerData = JSON.parse(fs.readFileSync(new URL("../config/registerData.json", import.meta.url), "utf-8"));


test("Perform smoke testing of the E-Commerce module to verify its core functionalities", async({page}) =>
{
    // Generate random email & password, encrypt & save to .env
    const {email, password} = generateAndSaveCredentials();    
   
    // urlLaunch(page) already ran via fixtures/base.js!
    const registerPage = new RegisterPage(page);
    
    // Navigation Actions
    await registerPage.navigateToAccountPage();
    logger.info("Successfully Done Navigation For Account Page...!")
    await registerPage.navigateToRegisterPage();
    logger.info("Successfully Done Navigation For Register Page...!")

    // Fill Register Form
    await registerPage.RegisterForm(registerData.personalDetails.firstName,registerData.personalDetails.lastName,email,password);
    logger.info("Registration Successfully Done...!")
    await page.waitForTimeout(5000);

});