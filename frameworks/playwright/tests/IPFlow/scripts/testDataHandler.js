//Don't change anything in this file, it is used to configure the playwright-bdd framework.
const XLSX = require('xlsx');
const path = require('node:path');
const fs = require('node:fs');

var filteredData, filteredFieldValData, filteredUserIDsTestData, filteredUserIDsTestDataForRole, filteredClaimsData, filteredTaxesData;
var filteredPermissionData;
var filteredCommonSelectionData, filteredActiveCommonSelection, filteredActiveCommonSelectionByLocation;
var sGlobalTC;

class DataHandler {

    constructor() {
    }

    async readTestDataAll(datasheet) {
        var workBook;
        console.log('* * * Reading test data from:', datasheet + '.xlsx', '* * *');
        const dsPath = path.join(__dirname, '..', 'test-data', datasheet + '.xlsx');
        workBook = XLSX.readFile(dsPath);
        var workSheet = workBook.Sheets['SIT'] || workBook.Sheets[workBook.SheetNames[0]];
        var json_data = XLSX.utils.sheet_to_json(workSheet);
        filteredData = json_data;
        console.log('-- Total rows loaded from', datasheet + '.xlsx:', filteredData.length, '--');
    }
    getCurrentTestCase() {
        return sGlobalTC || null;
    }

    async readingSpecificTestData(testCase) {
        console.log('* * * Filtering test data for test case:', testCase, '* * *');
        filteredData = filteredData.filter((data) => (data.TestCase || data.testCase) === testCase);
        sGlobalTC = testCase;
        if (filteredData.length === 0) {
            console.warn('WARNING: No test data rows found for TestCase =', testCase);
        } else {
            //console.log('-- Test data loaded for:', testCase, '|Columns:', Object.keys(filteredData[0]).join(', '), '--');
        }
    }

    async readTestDataForFieldValidation(datasheet) {
        var workBook1;
        const dsPath = path.join(__dirname, '..', 'test-data', datasheet + '.xlsx');
        workBook1 = XLSX.readFile(dsPath);
        var workSheet1 = workBook1.Sheets['FieldConditions'] || workBook1.Sheets[workBook1.SheetNames[0]];
        var json_data1 = XLSX.utils.sheet_to_json(workSheet1);
        filteredFieldValData = json_data1;
    }

    async readSpecificFieldData(sPage, sFieldName, sBaseLocation) {
        filteredFieldValData = filteredFieldValData.filter((data) => (data.FieldName === sFieldName && data.Page === sPage && data.State === sBaseLocation));
        return filteredFieldValData;
    }

    async readAllFieldData(sPage) {
        filteredFieldValData = filteredFieldValData.filter((data) => (data.Page === sPage));
        return filteredFieldValData;
    }

    async readTestData(testCase) {
        var workBook;
        let dsPath = path.join(__dirname, '..', 'Test_Data', 'MasterTestData_SIT.xlsx');
        if (!fs.existsSync(dsPath)) {
            const quotePath = path.join(__dirname, '..', 'test-data', 'Quote.xlsx');
            if (fs.existsSync(quotePath)) dsPath = quotePath;
            else throw new Error('No test data file found: ensure MasterTestData_SIT.xlsx or test-data/Quote.xlsx exists');
        }
        workBook = XLSX.readFile(dsPath);
        var workSheet = workBook.Sheets['SIT'] || workBook.Sheets[workBook.SheetNames[0]];
        var json_data = XLSX.utils.sheet_to_json(workSheet);
        filteredData = json_data.filter((data) => data.TestCase === testCase);
    }

    async getTestData(testField) {
        //console.log("TC Name: "+sGlobalTC+" Field: "+testField);
        var filteredarray = filteredData[0];
        return filteredarray[testField];
    }

    async getFieldData(testField) {
        var filteredfieldarray = filteredFieldValData[0];
        return filteredfieldarray[testField];
    }

    async getFieldDataFromJSONItems(iJSONItemNo, testField) {
        var filteredfieldarray = filteredFieldValData[iJSONItemNo];
        return filteredfieldarray[testField];
    }

    async readUserIDsTestDataAll(datasheet) {
        var workBook;
        const dsPath = path.join(__dirname, '..', 'test-data', datasheet + '.xlsx');
        workBook = XLSX.readFile(dsPath);
        var workSheet = workBook.Sheets['UserIDs'] || workBook.Sheets[workBook.SheetNames[0]];
        var json_data = XLSX.utils.sheet_to_json(workSheet);
        filteredUserIDsTestData = json_data;
    }

    async getApplicationURL() {
        if (!filteredUserIDsTestData || filteredUserIDsTestData.length === 0) {
            await this.readUserIDsTestDataAll('UserIDs');
        }

        const applicationRow = filteredUserIDsTestData.find((data) =>
            String(data.Role || '').replace(/\s+/g, '').toLowerCase() === 'application');
        if (!applicationRow) {
            throw new Error("No UserIDs row found for role 'Application'.");
        }

        const applicationUrl = String(applicationRow.ApplicationURL || '').trim();
        if (!applicationUrl) {
            throw new Error("ApplicationURL is empty for role 'Application' in UserIDs.xlsx.");
        }
        return applicationUrl;
    }

    async readSpecificUserIDTestData(role) {
        if (!filteredUserIDsTestData || filteredUserIDsTestData.length === 0) {
            await this.readUserIDsTestDataAll('UserIDs');
        }
        const normalize = (str) => str.replace(/\s+/g, '').toLowerCase();
        const key = normalize(role || '');
        filteredUserIDsTestDataForRole = filteredUserIDsTestData.filter((data) => normalize(data.Role || '') === key);

        if (filteredUserIDsTestDataForRole.length === 0) {
            const availableRoles = [...new Set(filteredUserIDsTestData.map(d => d.Role).filter(Boolean))].join(', ');
            throw new Error(`No UserIDs row found for role '${role}'. Available roles: ${availableRoles}`);
        }
    }

    async getUserIDTestData(testField) {
        if (!filteredUserIDsTestDataForRole || filteredUserIDsTestDataForRole.length === 0) {
            throw new Error(`UserID data not loaded for role. Call readSpecificUserIDTestData(role) first.`);
        }
        var filteredUserIDarray = filteredUserIDsTestDataForRole[0];
        if (!(testField in filteredUserIDarray)) {
            throw new Error(`Field '${testField}' not found in UserIDs row for role. Available fields: ${Object.keys(filteredUserIDarray)}`);
        }
        return filteredUserIDarray[testField];
    }

    async readTestDataForPermissions(datasheet) {
        console.log("Reading test data for permissions from datasheet: " + datasheet);
        var workBook1;
        const dsPath = path.join(__dirname, '..', 'test-data', datasheet + '.xlsx');
        workBook1 = XLSX.readFile(dsPath);
        var workSheet1 = workBook1.Sheets['Permissions_Role_Wise'] || workBook1.Sheets[workBook1.SheetNames[0]];
        var json_data1 = XLSX.utils.sheet_to_json(workSheet1);
        filteredPermissionData = json_data1;
    }

    async readcolumnTestDataForPermissions(role) {
        let codeCSV = [];
        filteredPermissionData.forEach((element, i) => {
            //console.log("element: " + i + " is: " + JSON.stringify(element[role]));
            if (JSON.stringify(element[role]) == undefined) {
                //console.log("");
            }
            else {
                codeCSV.push(JSON.stringify(element[role]));
            }
        });
        return codeCSV;
    }

    async readClaimsTestDataAll(datasheet) {
        var workBook;
        const dsPath = path.join(__dirname, '..', 'test-data', datasheet + '.xlsx');
        workBook = XLSX.readFile(dsPath);
        var workSheet = workBook.Sheets['MultipleClaims'] || workBook.Sheets[workBook.SheetNames[0]];
        var json_data = XLSX.utils.sheet_to_json(workSheet);
        filteredClaimsData = json_data;
    }

    async readTestCaseSpecificClaimsTestData(testCase) {
        filteredClaimsData = filteredClaimsData.filter((data) => data.TestCase === testCase);
    }

    async getClaimsTestData(testField, iClaims) {
        var sFilteredClaimsArray = filteredClaimsData[iClaims];
        return sFilteredClaimsArray[testField];
    }

    async readTestDataAllTaxes(datasheet) {
        var workBook;
        const dsPath = path.join(__dirname, '..', 'test-data', datasheet + '.xlsx');
        workBook = XLSX.readFile(dsPath);
        var workSheet = workBook.Sheets['Taxes'] || workBook.Sheets[workBook.SheetNames[0]];
        var json_data = XLSX.utils.sheet_to_json(workSheet);
        filteredTaxesData = json_data;
    }

    async readingSpecificLocationTaxes(testCase) {
        console.log("* * * This function will filter specific test case data* * *");
        filteredTaxesData = filteredTaxesData.filter((data) => data.Location === testCase);
    }

    async getTestDataForTaxes(testField) {
        var filteredarray = filteredTaxesData[0];
        return filteredarray[testField];
    }

    async readCommonSelectionDataAll() {
        try {
            console.log("* * * Reading Common Selection data from Common_Selection.xlsx * * *");
            const dsPath = path.join(__dirname, '..', 'test-data', 'Common_Selection.xlsx');

            if (!fs.existsSync(dsPath)) {
                throw new Error(`Common Selection test data file not found: ${dsPath}`);
            }

            const workBook = XLSX.readFile(dsPath);
            const sheetName = workBook.SheetNames.includes('CommonSelection')
                ? 'CommonSelection'
                : workBook.SheetNames[0];
            const workSheet = workBook.Sheets[sheetName];

            if (!workSheet) {
                throw new Error(`Worksheet '${sheetName}' not found in Common_Selection.xlsx`);
            }

            filteredCommonSelectionData = XLSX.utils.sheet_to_json(workSheet);

            if (!filteredCommonSelectionData.length) {
                throw new Error(`No Common Selection data found in sheet '${sheetName}' of Common_Selection.xlsx`);
            }

            console.log(`-- Common Selection data loaded: ${filteredCommonSelectionData.length} rows found--`);
            return filteredCommonSelectionData;
        } catch (error) {
            console.error(`ERROR reading Common_Selection.xlsx: ${error.message}`);
            throw new Error(`Failed to read Common_Selection.xlsx from tests/test-data: ${error.message}`);
        }
    }

    async readActiveCommonSelection() {
        try {
            console.log("* * * Filtering active state from Common Selection data where TransactionState = Y * * *");
            if (!filteredCommonSelectionData || filteredCommonSelectionData.length === 0) {
                throw new Error('Common Selection data not loaded. Call readCommonSelectionDataAll() first.');
            }
            // Filter rows where TransactionState is 'Y' or 'YES' (case-insensitive)
            filteredActiveCommonSelection = filteredCommonSelectionData.filter((data) => {
                const transState = String(data.TransactionState || '').trim().toUpperCase();
                return transState === 'Y' || transState === 'YES';
            });
            // Validate at least one active location exists
            if (filteredActiveCommonSelection.length === 0) {
                throw new Error('No location found with TransactionState = "Y" or "Yes" in Common_Selection.xlsx. Please mark at least one');
            }
            let selectedLocationRow;
            if (filteredActiveCommonSelection.length === 1) {
                selectedLocationRow = filteredActiveCommonSelection[0];
                console.log(`--Only one active location found: ${selectedLocationRow.Location}--`);
            } else {
                // Random select one state fro the active list
                const randomIndex = Math.floor(Math.random() * filteredActiveCommonSelection.length);
                selectedLocationRow = filteredActiveCommonSelection[randomIndex];
                const allLocations = filteredActiveCommonSelection.map(d => d.Location).join(', ');
                console.warn(`WARNING: Multiple locations have TransactionState = "Y" or "Yes": ${allLocations}`);
                console.log(`--Randomly selected active location: ${selectedLocationRow.Location}--`);
            }
            // Always log the selected state for traceability
            console.log(`--Randomly selected active location: ${selectedLocationRow.Location}--`);
            //Retain only the selected location in filteredActiveCommonSelection
            filteredActiveCommonSelection = [selectedLocationRow];
            console.log(`--Common Selection data will be retained throughout test execution--`);
            return selectedLocationRow;
        } catch (error) {
            console.error(`ERROR filtering active Common Selection: ${error.message}`);
            throw error;
        }
    }

    async readCommonSelectionByLocation(locationName) {
        try {
            console.log("* * * Filtering Common Selection data by Location column * * *");
            if (!filteredCommonSelectionData || filteredCommonSelectionData.length === 0) {
                throw new Error('Common Selection data not loaded. Call readCommonSelectionDataAll() first.');
            }

            const normalisedLocationName = String(locationName || '').trim().toUpperCase();
            if (!normalisedLocationName) {
                throw new Error('Location name is required to filter Common Selection data by location Column.');
            }

            const matchingRows = filteredCommonSelectionData.filter((data) => {
                const rowLocation = String(data.Location || '').trim().toUpperCase();
                return rowLocation === normalisedLocationName;
            });

            if (matchingRows.length === 0) {
                throw new Error(`No row found in Common_Selection.xlsx where Location: '${locationName}'.`);
            }

            if (matchingRows.length > 1) {
                console.warn(`WARNING: Multiple rows found for Location: '${locationName}'. Using the first matching row.`);
            }

            filteredActiveCommonSelectionByLocation = [matchingRows[0]];
            console.log(`-- Common Selection row retained for location : ${matchingRows[0].Location} --`);
            return matchingRows[0];
        } catch (error) {
            console.error(`ERROR filtering Common Selection by location '${locationName}':  ${error.message}`);
            throw error;
        }
    }

    async getCommonSelectionData(fieldName) {
        try {
            if (!filteredActiveCommonSelection || filteredActiveCommonSelection.length === 0) {
                throw new Error('Active Common Selection not loaded. Call readActiveCommonSelection() first.');
            }

            var commonSelectionRow = filteredActiveCommonSelection[0];

            if (!(fieldName in commonSelectionRow)) {
                console.warn(`WARNING: Field '${fieldName}' not found in location-basedCommon Selection. Available fields: ${Object.keys(commonSelectionRow).join(', ')}`);
                return undefined;
            }

            return commonSelectionRow[fieldName];

        } catch (error) {
            console.error(`ERROR getting Common Selection field '${fieldName}': ${error.message}`);
            throw error;
        }
    }

    async getCommonSelectionDataByLocation(fieldName) {
        try {
            if (!filteredActiveCommonSelectionByLocation || filteredActiveCommonSelectionByLocation.length === 0) {
                throw new Error('Location-specific Common Selection not loaded. Call readCommonSelectionByLocation(locationName) first.');
            }

            var commonSelectionRow = filteredActiveCommonSelectionByLocation[0];

            if (!(fieldName in commonSelectionRow)) {
                console.warn(`WARNING: Field '${fieldName}' not found in location-based Common Selection. Available fields: ${Object.keys(commonSelectionRow).join(', ')}`);
                return undefined;
            }
            const fieldValue = commonSelectionRow[fieldName];
            // console.log(`-- Common Selection field '${fieldName}' = ${fieldValue} --`);

            return fieldValue;

        } catch (error) {
            console.error(`ERROR getting Common Selection field '${fieldName}': ${error.message}`);
            throw error;
        }
    }

    // Compatibility helper: load workbook (optional) and return the first matching Testcases row
    async getAllTestDataForTestCase(testCase, preferredXlsxFile) {
        try {
            let ds = preferredXlsxFile;
            if (ds && ds.toLowerCase().endsWith('.xlsx')) ds = ds.substring(0, ds.length - 5);
            if (!ds) ds = 'Quote';
            await this.readTestDataAll(ds);
            if (!filteredData) return null;
            const matched = filteredData.filter((d) => d.TestCase === testCase)
            // populate internal filteredData for older this.getTestData calls
            filteredData = matched;
            sGlobalTC = testCase;
            return matched && matched.length > 0 ? matched[0] : null;
        } catch (e) {
            return null;
        }
    }

    async readTestDataAllTaxes(datasheet) {
        const dsPath = path.join(__dirname, '..', 'test-data', `${datasheet}.xlsx`);

        if (!fs.existsSync(dsPath)) {
            throw new Error(`Tax test data file not found: ${dsPath}`);
        }

        const workBook = XLSX.readFile(dsPath);
        const sheetName = workBook.SheetNames.includes('Taxes')
            ? 'Taxes'
            : workBook.SheetNames[0];
        const workSheet = workBook.Sheets[sheetName];

        if (!workSheet) {
            throw new Error(`Worksheet '${sheetName}' not found in ${datasheet}.xlsx`);
        }

        filteredTaxesData = XLSX.utils.sheet_to_json(workSheet);

        if (!filteredTaxesData.length) {
            throw new Error(`No tax data found in sheet '${sheetName}' of ${datasheet}.xlsx`);
        }

        return filteredTaxesData;
    }
}

const dataHandlerInstance = new DataHandler();

function DataHandlerCompat() {
    return dataHandlerInstance;
}

for (const methodName of Object.getOwnPropertyNames(DataHandler.prototype)) {
    if (methodName === 'constructor') continue;
    Object.defineProperty(DataHandlerCompat, methodName, {
        value: dataHandlerInstance[methodName].bind(dataHandlerInstance),
        enumerable: false,
        configurable: false,
        writable: false,
    });


}


DataHandlerCompat.instance = dataHandlerInstance;
DataHandlerCompat.DataHandler = DataHandler;

module.exports.dataHandlerInstance = dataHandlerInstance;