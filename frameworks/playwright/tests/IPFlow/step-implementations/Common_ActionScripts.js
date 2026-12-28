"use strict";
const Login_Ext = require('../pages/login_Ext.js');
const testDataHandler = require('../scripts/testDataHandler').dataHandlerInstance;

class CommonActionScripts {

    async logindirectlyUsingBrowserCookies(page, role) {
        let sRole = role;
        await testDataHandler.readSpecificUserIDTestData(sRole);
        let applicationUrl = await testDataHandler.getApplicationURL();
        console.log("* * * Accessing Application URL : " + applicationUrl + " using Role : " + sRole + " * * *");
        await page.goto(applicationUrl);
        await page.setViewportSize({ width: 1920, height: 1080 });
        await page.waitForLoadState('domcontentloaded', { timeout: 10000 });
        await page.waitForLoadState('networkidle', { timeout: 10000 });
    }

    async loginToApplication(page, sID, sPwd) {
        try {
            console.log("* * * This function is to login to the Application * * * ");
            const login_Ext = new Login_Ext(page);
            await login_Ext.usernameInput.waitFor({ state: 'visible', timeout: 10000 });
            await login_Ext.usernameInput.fill(sID);
            await login_Ext.passwordInput.waitFor({ state: 'visible', timeout: 10000 });
            await login_Ext.passwordInput.fill(sPwd);
            await login_Ext.loginButton.waitFor({ state: 'visible', timeout: 10000 });
            await login_Ext.loginButton.click();
            if (await login_Ext.loginButton.isVisible({ timeout: 5000 })) {
                console.error("* * * Successfully logged into the application * * *");
            } else {
                console.error("* * * Login failed. Please check the credentials or application status. * * *");
            }
        } catch (error) {
            console.error("Error occurred while logging into the application: ", error);
            throw error;
        }
    }

}
module.exports = CommonActionScripts;