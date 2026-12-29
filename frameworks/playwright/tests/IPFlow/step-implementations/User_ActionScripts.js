'use strict';
const { expect } = require('@playwright/test');
const User_Ext = require('../pages/User_Ext.js');

class User_ActionScripts {
  async validateWelcomeLanding(page) {
    const screen = new User_Ext(page);
    try {
      await expect(page).toHaveTitle('Leaftaps - TestLeaf Automation Platform', { timeout: 15000 });
      console.log('* * * This function is to validate the Welcome message on the user landing page * * *');
      await expect(screen.user_WelcomeHeading).toContainText('Welcome', { timeout: 15000 });
      console.log('* * * Welcome heading validated for the logged-in user * * *');
    } catch (error) {
      console.error('Error in validateWelcomeLanding:', error.message);
      throw error;
    }
  }

  async clickCrmsfa(page) {
    const screen = new User_Ext(page);
    try {
      await expect(page).toHaveTitle('Leaftaps - TestLeaf Automation Platform', { timeout: 15000 });
      console.log('* * * This function is to open CRMSFA from the user landing page * * *');
      await expect(screen.user_CrmsfaLink).toBeVisible({ timeout: 50000 });
      await screen.user_CrmsfaLink.waitFor({ state: 'visible', timeout: 50000 });
      await screen.user_CrmsfaLink.click({ noWaitAfter: true });
      console.log('* * * CRMSFA link clicked * * *');
      await expect(page).toHaveURL(/\/crmsfa\/control\/main(?:\?|$)/, { timeout: 30000 });
      console.log('* * * CRMSFA destination URL validated * * *');
    } catch (error) {
      console.error('Error in clickCrmsfa:', error.message);
      throw error;
    }
  }
}
module.exports = User_ActionScripts;
