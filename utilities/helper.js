import {expect} from "@playwright/test";
import fs from "fs";
const registerData = JSON.parse(fs.readFileSync(new URL("../config/registerData.json", import.meta.url), "utf-8"));

export async function urlLaunch(page)
{
    await page.goto(registerData.applicationDetails.baseUrl);
    await expect(page).toHaveURL(/ecommerce-playground.lambdatest.io/);
    await expect(page).toHaveTitle(/Your Store/);
}