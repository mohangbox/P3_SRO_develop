const { expect } = require('@playwright/test');

class Login_Ext {
    constructor(page) {
        this.page = page;
        this.usernameInput = page.locator('input#username');
        this.passwordInput = page.locator('input#password');
        this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
    }
}
module.exports = Login_Ext;