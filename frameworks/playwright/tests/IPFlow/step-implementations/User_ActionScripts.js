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
}
module.exports = User_ActionScripts;
