'use strict';
const { expect } = require('@playwright/test');
const ViewLead_Ext = require('../pages/ViewLead_Ext.js');

class ViewLead_ActionScripts {
  async validateViewLeadPage(page) {
    const screen = new ViewLead_Ext(page);
    try {
      await expect(page).toHaveTitle('View Lead | opentaps CRM', { timeout: 15000 });
      console.log('* * * This function is to validate the View Lead page title * * *');
      await expect(screen.viewLead_Title).toBeVisible({ timeout: 15000 });
      await expect(screen.viewLead_Title).toHaveText('View Lead', { timeout: 15000 });
      console.log('* * * View Lead page title validated * * *');
    } catch (error) {
      console.error('Error in validateViewLeadPage:', error.message);
      throw error;
    }
  }
}
module.exports = ViewLead_ActionScripts;
