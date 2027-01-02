import {test as base} from "@playwright/test";
import {urlLaunch} from "../utilities/helper.js";
import {logger} from "../utilities/logger.js";

export const test = base.extend
(
    {
        page: async({page}, use) =>
        {
            logger.info("Launching application URL");
            await urlLaunch(page);
            await use(page)
        }
    }
)

