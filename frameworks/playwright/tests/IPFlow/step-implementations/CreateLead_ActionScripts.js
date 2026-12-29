'use strict';
const { expect } = require('@playwright/test');
const CreateLead_Ext = require('../pages/CreateLead_Ext.js');

class CreateLead_ActionScripts {
  async clickCreateLead(page) {
    const screen = new CreateLead_Ext(page);
    try {
      await expect(page).toHaveTitle(/.+/, { timeout: 15000 });
      console.log('* * * This function is to open the Create Lead page from the CRM application * * *');
      await expect(screen.createLead_CreateLeadLink).toBeVisible({ timeout: 50000 });
      await screen.createLead_CreateLeadLink.waitFor({ state: 'visible', timeout: 50000 });
      await screen.createLead_CreateLeadLink.click();
      console.log('* * * Create Lead link clicked * * *');
      await expect(page).toHaveTitle('Create Lead | opentaps CRM', { timeout: 15000 });
      console.log('* * * Create Lead destination title validated * * *');
      await expect(screen.createLead_Title).toHaveText('Create Lead', { timeout: 15000 });
      console.log('* * * Create Lead section title validated * * *');
    } catch (error) {
      console.error('Error in clickCreateLead:', error.message);
      throw error;
    }
  }
}
module.exports = CreateLead_ActionScripts;
