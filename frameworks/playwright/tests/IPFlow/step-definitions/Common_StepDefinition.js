"use strict";
const {createBdd} = require('playwright-bdd');
const testDataHandler = require('../scripts/testDataHandler').dataHandlerInstance;
const Common_ActionScripts = require('../step-implementations/Common_ActionScripts');

const {Given, When, Then} = createBdd();

const commonActionScripts = new Common_ActionScripts();

Given('User should access and opens application url using {string} role', async ({ page }, role) => {
  await commonActionScripts.logindirectlyUsingBrowserCookies(page, role);
  console.log(" ");
});

Given('{string} logs into Application', async ({ page }, role) => {
  console.log("* * * Logging into Portal with Role : " + role + " * * *");
  await testDataHandler.readSpecificUserIDTestData(role);
  const sUserID = await testDataHandler.getUserIDTestData("UserID");
  const sUserPwd = await testDataHandler.getUserIDTestData("Password");
  await commonActionScripts.loginToApplication(page, sUserID, sUserPwd);
  console.log(" ");
});

Given('I read state data from Common Selection', async ({ }) => {
  await testDataHandler.readCommonSelectionDataAll();
  await testDataHandler.readActiveCommonSelection();
  console.log(" ");
});

When('IP select date quote needed in policy info screen', async ({ page }) => {
  await commonActionScripts.enteringQuoteDatePolicyInfo(page);
  console.log(" ");
});