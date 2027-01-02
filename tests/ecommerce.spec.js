import {test} from "../fixtures/base.js";
import {RegisterPage} from "../pages/registerPage.js";
import { generateAndSaveCredentials } from "../utilities/encrypt.js";
import {logger} from "../utilities/logger.js";
import { decrypt } from "../utilities/decrypt.js";
import fs from "fs";
const registerData = JSON.parse(fs.readFileSync(new URL("../config/registerData.json", import.meta.url), "utf-8"));


test.beforeEach(async({page}) => 
{
  // urlLaunch(page) already runs automatically via fixtures/base.js
  logger.info("Test Execution Starting...!");
});


test("Registration Functionality", async({page}) =>
{
    // Generate random email & password, encrypt & save to .env
    const {email, password} = generateAndSaveCredentials();    
   
    // urlLaunch(page) already ran via fixtures/base.js!
    const registerPage = new RegisterPage(page);
    
    // Navigation Actions
    await registerPage.navigateToAccountPage();
    logger.info("User Successfully Navigated on Account Page...!")
    await registerPage.navigateToRegisterPage();
    logger.info("User Successfully Navigated On Register Page...!")

    // Fill Register Form
    await registerPage.registerForm(registerData.personalDetails.firstName,registerData.personalDetails.lastName,email,password);
    logger.info("Registration Successfully Done...!")
});


test("Login Functionality", async({page,loginPage}) =>
{
    // urlLaunch(page) AND clickOnLoginLink() already ran via fixtures/base.js!
    const email = decrypt(process.env.USEREMAIL);
    const password = decrypt(process.env.USERPASSWORD);

    await loginPage.loginToApplication(email,password);
    logger.info("User Successfully Logged In And Navigated to My Account...!")

});


test.afterAll(() => 
{
    logger.info("Test Execution Completed...!");
    logger.separator();
  });