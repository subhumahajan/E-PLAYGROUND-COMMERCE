import {test as base} from "@playwright/test";
import {urlLaunch} from "../utilities/helper.js";
import {logger} from "../utilities/logger.js";
import {LoginPage} from "../pages/loginPage.js";


export const test = base.extend
(
    {
        page: async ({page}, use) =>
        {
            logger.info("Launching application URL");
            await urlLaunch(page);
            await use(page)
        },

        loginPage: async ({page}, use) => 
        {
            const loginPage = new LoginPage(page);
            await loginPage.clickOnLoginLink();
            logger.info("User Successfully Navigated On Login Page...!");
            await use(loginPage);
        },
    }
)

