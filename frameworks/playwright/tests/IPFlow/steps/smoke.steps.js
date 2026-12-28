"use strict";
const { createBdd } = require('playwright-bdd');
const testDataHandler = require('../scripts/testDataHandler').dataHandlerInstance;
// const Common_ActionScripts = require('../../step-implementations/pp/Common_ActionScripts');
// const Product_Model_ActionScripts = require('../../step-implementations/pp/Product_Model_ActionScripts');
// const initiateQuote_ActionScripts = require('../../step-implementations/pp/InitiateQuote_ActionScripts');
// const BuyPurchasePolicy_ActionScripts = require('../../step-implementations/pp/BuyPurchasePolicy_ActionScripts');
// const Additional_Insured_ActionScripts = require('../../step-implementations/pp/Additional_Insured_ActionScripts');
// const Account_ActionScripts = require('../../step-implementations/pp/Account_ActionScripts');
// const Modify_Address_ActionScripts = require('../../step-implementations/pp/Address_Modification_ActionScripts');
// let account_ActionScripts = new Account_ActionScripts();

const { Given } = createBdd();

// const commonActionScripts = new Common_ActionScripts();
// const productModelActionScripts = new Product_Model_ActionScripts();
// const additionalInsuredActionScripts = new Additional_Insured_ActionScripts();
// const initiateQuoteActionScripts = new initiateQuote_ActionScripts();
// const buyPurchasePolicyActionScripts = new BuyPurchasePolicy_ActionScripts();
// const modifyAddressActionScripts = new Modify_Address_ActionScripts();

Given(/^I read test data for transaction (.*)$/, async ({ }, datasheet) => {
    const sheet = Array.isArray(datasheet) ? datasheet[0] : datasheet;
    console.log('* * * Reading test data for transaction:', sheet, '* * *');
    await testDataHandler.readTestDataAll(sheet);
    await testDataHandler.readUserIDsTestDataAll('UserIDs');
    global.datasheet = sheet;
    console.log(" ");
});

Given(/^I read test data for test case (.*)$/, async ({ }, testCase) => {
    const tc = Array.isArray(testCase) ? testCase[0] : testCase;
    console.log('* * * Reading test data for test case:', tc, '* * *');
    await testDataHandler.readingSpecificTestData(tc);
    global.__CURRENT_TEST_DATA__ = testDataHandler;
    console.log(" ");
});

Given('I read state data from Common Selection', async ({ }) => {
    await testDataHandler.readCommonSelectionDataAll();
    await testDataHandler.readActiveCommonSelection();
    console.log(" ");
});

// When('IP select date quote needed in policy info screen', async ({ page }) => {
//   await commonActionScripts.enteringQuoteDatePolicyInfo(page);
// // NOTE: The source continues past line 46 and was not captured in the screenshots.
// // Lines 47 onward (the rest of this step, and every step after it) must be copied from the source file.
// // Do not treat this file as complete until those lines are added.
