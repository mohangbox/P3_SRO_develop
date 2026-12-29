const { expect } = require('@playwright/test');
// Manually converted into Playwright scripts
class CreateLead_Ext {
  constructor(page) {
    this.page = page;
    this.createLead_CreateLeadLink = page.getByRole('link', { name: 'Create Lead', exact: true });
    this.createLead_Title = page.getByText('Create Lead', { exact: true }).nth(3);
    this.createLead_CompanyName = page.locator('#createLeadForm_companyName');
    this.createLead_FirstName = page.locator('#createLeadForm_firstName');
    this.createLead_LastName = page.locator('#createLeadForm_lastName');
    this.createLead_DataSource = page.locator('#createLeadForm_dataSourceId');
    this.createLead_MarketingCampaign = page.locator('#createLeadForm_marketingCampaignId');
    this.createLead_FirstNameLocal = page.locator('#createLeadForm_firstNameLocal');
    this.createLead_LastNameLocal = page.locator('#createLeadForm_lastNameLocal');
    this.createLead_PersonalTitle = page.locator('#createLeadForm_personalTitle');
    this.createLead_BirthDate = page.locator('#createLeadForm_birthDate');
    this.createLead_GeneralProfTitle = page.locator('#createLeadForm_generalProfTitle');
    this.createLead_DepartmentName = page.locator('#createLeadForm_departmentName');
    this.createLead_AnnualRevenue = page.locator('#createLeadForm_annualRevenue');
    this.createLead_Currency = page.locator('#createLeadForm_currencyUomId');
    this.createLead_Industry = page.locator('#createLeadForm_industryEnumId');
    this.createLead_NumberEmployees = page.locator('#createLeadForm_numberEmployees');
    this.createLead_Ownership = page.locator('#createLeadForm_ownershipEnumId');
    this.createLead_SicCode = page.locator('#createLeadForm_sicCode');
    this.createLead_TickerSymbol = page.locator('#createLeadForm_tickerSymbol');
    this.createLead_Description = page.locator('#createLeadForm_description');
    this.createLead_ImportantNote = page.locator('#createLeadForm_importantNote');
    this.createLead_PhoneCountryCode = page.locator('#createLeadForm_primaryPhoneCountryCode');
    this.createLead_PhoneAreaCode = page.locator('#createLeadForm_primaryPhoneAreaCode');
    this.createLead_PhoneNumber = page.locator('#createLeadForm_primaryPhoneNumber');
    this.createLead_PhoneExtension = page.locator('#createLeadForm_primaryPhoneExtension');
    this.createLead_PersonToAskFor = page.locator('#createLeadForm_primaryPhoneAskForName');
    this.createLead_PrimaryEmail = page.locator('#createLeadForm_primaryEmail');
    this.createLead_PrimaryWebUrl = page.locator('#createLeadForm_primaryWebUrl');
    this.createLead_ToName = page.locator('#createLeadForm_generalToName');
    this.createLead_AttnName = page.locator('#createLeadForm_generalAttnName');
    this.createLead_Address1 = page.locator('#createLeadForm_generalAddress1');
    this.createLead_Address2 = page.locator('#createLeadForm_generalAddress2');
    this.createLead_City = page.locator('#createLeadForm_generalCity');
    this.createLead_StateProvince = page.locator('#createLeadForm_generalStateProvinceGeoId');
    this.createLead_PostalCode = page.locator('#createLeadForm_generalPostalCode');
    this.createLead_Country = page.locator('#createLeadForm_generalCountryGeoId');
    this.createLead_PostalCodeExt = page.locator('#createLeadForm_generalPostalCodeExt');
    this.createLead_SubmitBtn = page.getByRole('button', { name: 'Create Lead', exact: true });
  }
}
module.exports = CreateLead_Ext;
