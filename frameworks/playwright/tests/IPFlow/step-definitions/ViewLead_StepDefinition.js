"use strict";
const { createBdd } = require('playwright-bdd');
const ViewLead_ActionScripts = require('../step-implementations/ViewLead_ActionScripts');
const { When } = createBdd();

let viewLeadActionScripts = new ViewLead_ActionScripts();

When('The user views the View Lead page after create lead page', async ({ page }) => {
  await viewLeadActionScripts.validateViewLeadPage(page);
  console.log(' ');
});
