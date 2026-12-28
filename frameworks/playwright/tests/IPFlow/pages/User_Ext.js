const { expect } = require('@playwright/test');
// Manually converted into Playwright scripts
class User_Ext {
    constructor(page) {
        this.page = page;
        this.user_WelcomeHeading = page.getByRole('heading', { name: 'Welcome', exact: false });
    }
}
module.exports = User_Ext;
