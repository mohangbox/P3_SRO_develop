const { expect } = require('@playwright/test');
// Manually converted into Playwright scripts
class CreateLead_Ext {
  constructor(page) {
    this.page = page;
    this.createLead_CreateLeadLink = page.getByRole('link', { name: 'Create Lead', exact: true });
    this.createLead_Title = page.getByText('Create Lead', { exact: true }).nth(3);
  }
}
module.exports = CreateLead_Ext;
