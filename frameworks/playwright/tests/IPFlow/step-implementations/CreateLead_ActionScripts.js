'use strict';
const { expect } = require('@playwright/test');
const XLSX = require('xlsx');
const testDataHandler = require('../scripts/testDataHandler').dataHandlerInstance;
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

  async fillCreateLeadForm(page) {
    const screen = new CreateLead_Ext(page);
    try {
      await expect(page).toHaveTitle('Create Lead | opentaps CRM', { timeout: 15000 });
      console.log('* * * This function is to fill the Create Lead form with the lead details * * *');
      const companyName = await testDataHandler.getTestData('companyName');
      await screen.createLead_CompanyName.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_CompanyName.fill(String(companyName));
      expect(await screen.createLead_CompanyName.inputValue()).toBe(String(companyName));
      console.log('* * * Company Name entered as: ' + companyName + ' * * *');
      const firstName = await testDataHandler.getTestData('firstName');
      await screen.createLead_FirstName.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_FirstName.fill(String(firstName));
      expect(await screen.createLead_FirstName.inputValue()).toBe(String(firstName));
      console.log('* * * Forename entered as: ' + firstName + ' * * *');
      const lastName = await testDataHandler.getTestData('lastName');
      await screen.createLead_LastName.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_LastName.fill(String(lastName));
      expect(await screen.createLead_LastName.inputValue()).toBe(String(lastName));
      console.log('* * * Surname entered as: ' + lastName + ' * * *');
      const dataSourceId = await testDataHandler.getTestData('dataSourceId');
      await screen.createLead_DataSource.waitFor({ state: 'visible', timeout: 30000 });
      const dataSourceValues = await screen.createLead_DataSource.selectOption({ label: String(dataSourceId) });
      await expect(screen.createLead_DataSource).toHaveValue(dataSourceValues[0]);
      console.log('* * * Source selected as: ' + dataSourceId + ' * * *');
      const marketingCampaignId = await testDataHandler.getTestData('marketingCampaignId');
      await screen.createLead_MarketingCampaign.waitFor({ state: 'visible', timeout: 30000 });
      const campaignValues = await screen.createLead_MarketingCampaign.selectOption({ label: String(marketingCampaignId) });
      await expect(screen.createLead_MarketingCampaign).toHaveValue(campaignValues[0]);
      console.log('* * * Marketing Campaign selected as: ' + marketingCampaignId + ' * * *');
      const firstNameLocal = await testDataHandler.getTestData('firstNameLocal');
      await screen.createLead_FirstNameLocal.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_FirstNameLocal.fill(String(firstNameLocal));
      expect(await screen.createLead_FirstNameLocal.inputValue()).toBe(String(firstNameLocal));
      console.log('* * * First Name (Local) entered as: ' + firstNameLocal + ' * * *');
      const lastNameLocal = await testDataHandler.getTestData('lastNameLocal');
      await screen.createLead_LastNameLocal.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_LastNameLocal.fill(String(lastNameLocal));
      expect(await screen.createLead_LastNameLocal.inputValue()).toBe(String(lastNameLocal));
      console.log('* * * Last Name (Local) entered as: ' + lastNameLocal + ' * * *');
      const personalTitle = await testDataHandler.getTestData('personalTitle');
      await screen.createLead_PersonalTitle.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_PersonalTitle.fill(String(personalTitle));
      expect(await screen.createLead_PersonalTitle.inputValue()).toBe(String(personalTitle));
      console.log('* * * Salutation entered as: ' + personalTitle + ' * * *');
      const birthDate = await testDataHandler.getTestData('birthDate');
      let formattedBirthDate;
      if (typeof birthDate === 'number') {
        const d = XLSX.SSF.parse_date_code(birthDate);
        formattedBirthDate = String(d.d).padStart(2, '0') + '/' + String(d.m).padStart(2, '0') + '/' + String(d.y).slice(-2);
      } else {
        formattedBirthDate = String(birthDate);
      }
      await screen.createLead_BirthDate.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_BirthDate.fill(formattedBirthDate);
      expect(await screen.createLead_BirthDate.inputValue()).toBe(formattedBirthDate);
      console.log('* * * Date of birth entered as: ' + formattedBirthDate + ' * * *');
      const generalProfTitle = await testDataHandler.getTestData('generalProfTitle');
      await screen.createLead_GeneralProfTitle.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_GeneralProfTitle.fill(String(generalProfTitle));
      expect(await screen.createLead_GeneralProfTitle.inputValue()).toBe(String(generalProfTitle));
      console.log('* * * Title entered as: ' + generalProfTitle + ' * * *');
      const departmentName = await testDataHandler.getTestData('departmentName');
      await screen.createLead_DepartmentName.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_DepartmentName.fill(String(departmentName));
      expect(await screen.createLead_DepartmentName.inputValue()).toBe(String(departmentName));
      console.log('* * * Department entered as: ' + departmentName + ' * * *');
      const annualRevenue = await testDataHandler.getTestData('annualRevenue');
      await screen.createLead_AnnualRevenue.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_AnnualRevenue.fill(String(annualRevenue));
      expect(await screen.createLead_AnnualRevenue.inputValue()).toBe(String(annualRevenue));
      console.log('* * * Annual Revenue entered as: ' + annualRevenue + ' * * *');
      const currencyUomId = await testDataHandler.getTestData('currencyUomId');
      await screen.createLead_Currency.waitFor({ state: 'visible', timeout: 30000 });
      const currencyValues = await screen.createLead_Currency.selectOption({ label: String(currencyUomId) });
      await expect(screen.createLead_Currency).toHaveValue(currencyValues[0]);
      console.log('* * * Preferred Currency selected as: ' + currencyUomId + ' * * *');
      const industryEnumId = await testDataHandler.getTestData('industryEnumId');
      await screen.createLead_Industry.waitFor({ state: 'visible', timeout: 30000 });
      const industryValues = await screen.createLead_Industry.selectOption({ label: String(industryEnumId) });
      await expect(screen.createLead_Industry).toHaveValue(industryValues[0]);
      console.log('* * * Industry selected as: ' + industryEnumId + ' * * *');
      const numberEmployees = await testDataHandler.getTestData('numberEmployees');
      await screen.createLead_NumberEmployees.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_NumberEmployees.fill(String(numberEmployees));
      expect(await screen.createLead_NumberEmployees.inputValue()).toBe(String(numberEmployees));
      console.log('* * * Number Of Employees entered as: ' + numberEmployees + ' * * *');
      const ownershipEnumId = await testDataHandler.getTestData('ownershipEnumId');
      await screen.createLead_Ownership.waitFor({ state: 'visible', timeout: 30000 });
      const ownershipValues = await screen.createLead_Ownership.selectOption({ label: String(ownershipEnumId) });
      await expect(screen.createLead_Ownership).toHaveValue(ownershipValues[0]);
      console.log('* * * Ownership selected as: ' + ownershipEnumId + ' * * *');
      const sicCode = await testDataHandler.getTestData('sicCode');
      await screen.createLead_SicCode.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_SicCode.fill(String(sicCode));
      expect(await screen.createLead_SicCode.inputValue()).toBe(String(sicCode));
      console.log('* * * SIC Code entered as: ' + sicCode + ' * * *');
      const tickerSymbol = await testDataHandler.getTestData('tickerSymbol');
      await screen.createLead_TickerSymbol.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_TickerSymbol.fill(String(tickerSymbol));
      expect(await screen.createLead_TickerSymbol.inputValue()).toBe(String(tickerSymbol));
      console.log('* * * Ticker Symbol entered as: ' + tickerSymbol + ' * * *');
      const description = await testDataHandler.getTestData('description');
      await screen.createLead_Description.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_Description.fill(String(description));
      expect(await screen.createLead_Description.inputValue()).toBe(String(description));
      console.log('* * * Description entered as: ' + description + ' * * *');
      const importantNote = await testDataHandler.getTestData('importantNote');
      await screen.createLead_ImportantNote.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_ImportantNote.fill(String(importantNote));
      expect(await screen.createLead_ImportantNote.inputValue()).toBe(String(importantNote));
      console.log('* * * Important Note entered as: ' + importantNote + ' * * *');
      const primaryPhoneCountryCode = await testDataHandler.getTestData('primaryPhoneCountryCode');
      await screen.createLead_PhoneCountryCode.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_PhoneCountryCode.fill(String(primaryPhoneCountryCode));
      expect(await screen.createLead_PhoneCountryCode.inputValue()).toBe(String(primaryPhoneCountryCode));
      console.log('* * * Country Code entered as: ' + primaryPhoneCountryCode + ' * * *');
      const primaryPhoneAreaCode = await testDataHandler.getTestData('primaryPhoneAreaCode');
      await screen.createLead_PhoneAreaCode.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_PhoneAreaCode.fill(String(primaryPhoneAreaCode));
      expect(await screen.createLead_PhoneAreaCode.inputValue()).toBe(String(primaryPhoneAreaCode));
      console.log('* * * Area Code entered as: ' + primaryPhoneAreaCode + ' * * *');
      const primaryPhoneNumber = await testDataHandler.getTestData('primaryPhoneNumber');
      await screen.createLead_PhoneNumber.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_PhoneNumber.fill(String(primaryPhoneNumber));
      expect(await screen.createLead_PhoneNumber.inputValue()).toBe(String(primaryPhoneNumber));
      console.log('* * * Phone Number entered as: ' + primaryPhoneNumber + ' * * *');
      const primaryPhoneExtension = await testDataHandler.getTestData('primaryPhoneExtension');
      await screen.createLead_PhoneExtension.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_PhoneExtension.fill(String(primaryPhoneExtension));
      expect(await screen.createLead_PhoneExtension.inputValue()).toBe(String(primaryPhoneExtension));
      console.log('* * * Extension entered as: ' + primaryPhoneExtension + ' * * *');
      const primaryPhoneAskForName = await testDataHandler.getTestData('primaryPhoneAskForName');
      await screen.createLead_PersonToAskFor.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_PersonToAskFor.fill(String(primaryPhoneAskForName));
      expect(await screen.createLead_PersonToAskFor.inputValue()).toBe(String(primaryPhoneAskForName));
      console.log('* * * Person to Ask For entered as: ' + primaryPhoneAskForName + ' * * *');
      const primaryEmail = await testDataHandler.getTestData('primaryEmail');
      await screen.createLead_PrimaryEmail.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_PrimaryEmail.fill(String(primaryEmail));
      expect(await screen.createLead_PrimaryEmail.inputValue()).toBe(String(primaryEmail));
      console.log('* * * E-Mail Address entered as: ' + primaryEmail + ' * * *');
      const primaryWebUrl = await testDataHandler.getTestData('primaryWebUrl');
      await screen.createLead_PrimaryWebUrl.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_PrimaryWebUrl.fill(String(primaryWebUrl));
      expect(await screen.createLead_PrimaryWebUrl.inputValue()).toBe(String(primaryWebUrl));
      console.log('* * * Web Url entered as: ' + primaryWebUrl + ' * * *');
      const generalToName = await testDataHandler.getTestData('generalToName');
      await screen.createLead_ToName.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_ToName.fill(String(generalToName));
      expect(await screen.createLead_ToName.inputValue()).toBe(String(generalToName));
      console.log('* * * To Name entered as: ' + generalToName + ' * * *');
      const generalAttnName = await testDataHandler.getTestData('generalAttnName');
      await screen.createLead_AttnName.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_AttnName.fill(String(generalAttnName));
      expect(await screen.createLead_AttnName.inputValue()).toBe(String(generalAttnName));
      console.log('* * * Attention Name entered as: ' + generalAttnName + ' * * *');
      const generalAddress1 = await testDataHandler.getTestData('generalAddress1');
      await screen.createLead_Address1.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_Address1.fill(String(generalAddress1));
      expect(await screen.createLead_Address1.inputValue()).toBe(String(generalAddress1));
      console.log('* * * Address Line 1 entered as: ' + generalAddress1 + ' * * *');
      const generalAddress2 = await testDataHandler.getTestData('generalAddress2');
      await screen.createLead_Address2.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_Address2.fill(String(generalAddress2));
      expect(await screen.createLead_Address2.inputValue()).toBe(String(generalAddress2));
      console.log('* * * Address Line 2 entered as: ' + generalAddress2 + ' * * *');
      const generalCity = await testDataHandler.getTestData('generalCity');
      await screen.createLead_City.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_City.fill(String(generalCity));
      expect(await screen.createLead_City.inputValue()).toBe(String(generalCity));
      console.log('* * * City entered as: ' + generalCity + ' * * *');
      const generalPostalCode = await testDataHandler.getTestData('generalPostalCode');
      await screen.createLead_PostalCode.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_PostalCode.fill(String(generalPostalCode));
      expect(await screen.createLead_PostalCode.inputValue()).toBe(String(generalPostalCode));
      console.log('* * * Postal Code entered as: ' + generalPostalCode + ' * * *');
      const generalCountryGeoId = await testDataHandler.getTestData('generalCountryGeoId');
      await screen.createLead_Country.waitFor({ state: 'visible', timeout: 30000 });
      const generalStateProvinceGeoId = await testDataHandler.getTestData('generalStateProvinceGeoId');
      const stateProvinceOption = screen.createLead_StateProvince.getByRole('option', { name: String(generalStateProvinceGeoId), exact: true });
      await expect(stateProvinceOption).toHaveCount(1, { timeout: 15000 });
      const previousStateProvinceOption = await stateProvinceOption.elementHandle();
      if (!previousStateProvinceOption) {
        throw new Error('State/Province option was not available before selecting the country.');
      }
      const countryValues = await screen.createLead_Country.selectOption({ label: String(generalCountryGeoId) });
      await expect(screen.createLead_Country).toHaveValue(countryValues[0]);
      console.log('* * * Country selected as: ' + generalCountryGeoId + ' * * *');
      await expect.poll(
        () => previousStateProvinceOption.evaluate(option => option.isConnected),
        {
          message: 'Wait for State/Province options to refresh after selecting the country',
          timeout: 15000,
          intervals: [100, 250, 500, 1000],
        }
      ).toBe(false);
      const generalPostalCodeExt = await testDataHandler.getTestData('generalPostalCodeExt');
      await screen.createLead_PostalCodeExt.waitFor({ state: 'visible', timeout: 30000 });
      await screen.createLead_PostalCodeExt.fill(String(generalPostalCodeExt));
      expect(await screen.createLead_PostalCodeExt.inputValue()).toBe(String(generalPostalCodeExt));
      console.log('* * * Zip/Postal Code Extension entered as: ' + generalPostalCodeExt + ' * * *');
      await screen.createLead_StateProvince.waitFor({ state: 'visible', timeout: 30000 });
      await expect(screen.createLead_StateProvince).toBeEnabled({ timeout: 15000 });
      await expect(screen.createLead_StateProvince.getByRole('option', { name: String(generalStateProvinceGeoId), exact: true })).toHaveCount(1, { timeout: 15000 });
      const stateValues = await screen.createLead_StateProvince.selectOption({ label: String(generalStateProvinceGeoId) });
      await expect(screen.createLead_StateProvince).toHaveValue(stateValues[0]);
      console.log('* * * State/Province selected as: ' + generalStateProvinceGeoId + ' * * *');
      await screen.createLead_SubmitBtn.waitFor({ state: 'visible', timeout: 50000 });
      await screen.createLead_SubmitBtn.click({ timeout: 60000 });
      console.log('* * * Create Lead button clicked * * *');
    } catch (error) {
      console.error('Error in fillCreateLeadForm:', error.message);
      throw error;
    }
  }
}
module.exports = CreateLead_ActionScripts;
