"use strict";
const { createBdd } = require('playwright-bdd');
const CreateLead_ActionScripts = require('../step-implementations/CreateLead_ActionScripts');
const { When } = createBdd();

let createLeadActionScripts = new CreateLead_ActionScripts();

When('The user clicks the Create Lead link in the CRM application and navigates to the Create Lead page', async ({ page }) => {
  await createLeadActionScripts.clickCreateLead(page);
  console.log(' ');
});

When('The user fills the Create Lead form with the lead details', async ({ page }) => {
  await createLeadActionScripts.fillCreateLeadForm(page);
  await page.waitForTimeout(20000);
  console.log(' ');
});
