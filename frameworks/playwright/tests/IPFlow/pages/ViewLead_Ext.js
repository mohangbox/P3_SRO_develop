const { expect } = require('@playwright/test');
// Manually converted into Playwright scripts
class ViewLead_Ext {
  constructor(page) {
    this.page = page;
    this.viewLead_Title = page.getByText('View Lead', { exact: true });
  }
}
module.exports = ViewLead_Ext;
