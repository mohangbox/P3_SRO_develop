# Playwright BDD Automation Framework

This project provides an end-to-end browser automation framework for the P3 SRO2 application. It combines Playwright, Playwright-BDD, Gherkin/BDD scenarios, the Page Object pattern, Excel test data, and multiple test-report formats.

The primary suite currently covers the CRM create-lead workflow in the **IP Flow** area.

## Technology Stack

| Component | Purpose |
| --- | --- |
| Node.js | JavaScript runtime |
| Playwright | Browser automation and assertions |
| Playwright-BDD | Converts Gherkin `.feature` files into Playwright tests |
| Cucumber/Gherkin | Human-readable BDD syntax |
| Chromium / Google Chrome | Browser used by the suite |
| SheetJS (`xlsx`) | Reads test data from Excel workbooks |
| Allure | Rich test result and execution reporting |
| JUnit XML | CI-compatible test reporting |
| Playwright HTML Report | Interactive trace, video, screenshot, and test report |
| GitLab CI / SPIDER | Automated pipeline execution |

## Prerequisites

- Windows 10 or later
- Node.js 20 LTS or a compatible supported Node.js release
- npm
- Google Chrome
- Network access to the application configured in `test-data/UserIDs.xlsx`
- Valid application credentials for the roles used by the scenarios

Verify the local tools:

```powershell
node --version
npm --version
google-chrome --version
```

Google Chrome must be available on the normal Windows installation path because `playwright.config.js` uses the Chrome channel.

## Installation

Open a PowerShell terminal in the framework directory:

```powershell
cd D:\Playwright_Automation\P3_SRO2_develop\frameworks\playwright
npm install
npx playwright install chrome
```

Install browser dependencies only if Chrome cannot start:

```powershell
npx playwright install-deps chrome
```

Do not commit `node_modules/`, generated test artifacts, or Playwright reports. These are excluded by `.gitignore`.

## Project Structure

```text
playwright/
|-- bdd.config.js                 # Standalone BDD configuration reference
|-- playwright.config.js          # Main Playwright and Playwright-BDD configuration
|-- package.json                  # npm scripts and dependencies
|-- tests/
|   |-- IPFlow/
|   |   |-- features/
|   |   |   `-- smoke.feature    # Gherkin scenarios and scenario outlines
|   |   |-- step-definitions/     # Maps Gherkin steps to implementation
|   |   |-- step-implementations/ # Reusable business actions
|   |   |-- pages/               # Page locators and page objects
|   |   |-- scripts/
|   |   |   `-- testDataHandler.js
|   |   `-- test-data/
|   |       |-- CreateLead.xlsx
|   |       `-- UserIDs.xlsx
|   |-- scripts/
|   |   `-- videoRenameReporter.js
|   `-- Backup/                   # Archived or legacy sample files
|-- .features-gen/                # Generated Playwright test specifications
|-- test-results/                 # Screenshots, traces, videos, and JUnit output
|-- playwright-report/            # HTML report
|-- allure-results/               # Raw Allure results
|-- videos-passed/                # Copied videos for passed scenarios
`-- videos-failed/                # Copied videos for failed scenarios
```

## Framework Architecture

Test execution follows this flow:

```text
Gherkin feature
      |
      v
Step definition
      |
      v
Step implementation / action script
      |
      v
Page object
      |
      v
Playwright browser API
```

### Gherkin Features

Feature files describe behavior without implementation details. The active smoke scenarios are in [smoke.feature](./tests/IPFlow/features/smoke.feature).

Example:

```gherkin
@smokeTest
Scenario Outline: TC001_E2E_Demo_TestLead
  Given I read test data for test case <TestCase>
  Given 'Manager' logs into Application
  When The user clicks the Create Lead link in the CRM application
  Then The user fills the Create Lead form with the lead details
```

### Step Definitions

Files under `tests/IPFlow/step-definitions/` bind Gherkin text to JavaScript functions through `playwright-bdd`.

### Step Implementations

Files under `tests/IPFlow/step-implementations/` contain workflow actions such as login, navigation, form entry, and result validation.

### Page Objects

Files under `tests/IPFlow/pages/` store element locators and keep selectors separate from workflow logic. The locators use Playwright APIs such as `getByRole()` and `locator()`.

### Test Data

Excel files are loaded through `tests/IPFlow/scripts/testDataHandler.js`.

- `CreateLead.xlsx` supplies scenario data. The data-handler reads the `SIT` worksheet or the first worksheet as a fallback.
- `UserIDs.xlsx` supplies application URLs and role-specific user IDs/passwords.
- `TestCase` values in the Excel workbook must match scenario outline values in the feature file.
- The application URL is taken from the `Application` role row.
- Role matching is case-insensitive and ignores whitespace.

Sensitive credentials should be stored and supplied securely. Do not commit real passwords or private URLs to source control.

## Running Tests

Run all discovered BDD feature scenarios:

```powershell
npm test
```

Generate the Playwright BDD test files and run the suite:

```powershell
npm run bdd:test
```

Generate the `.features-gen` Playwright specifications without executing them:

```powershell
npm run bdd
```

Run by Playwright title/BDD name:

```powershell
npm run test:grep -- "TC001"
npm run bdd:grep -- "TC001"
```

Run by Cucumber tag:

```powershell
npm run tag -- "@smokeTest"
npm run tag -- "@E2E_Demo_TestLead_TC001"
npm run bdd:grep -- "@smokeTest"
```

Run the configured Chromium project:

```powershell
npm run test:chromium -- "TC001"
```

For direct Playwright commands:

```powershell
npx bddgen --config playwright.config.js
npx playwright test --config playwright.config.js --grep "@smokeTest"
npx playwright test --config playwright.config.js --project=chromium
npx playwright test --config playwright.config.js --headed
```

## Configuration

The main settings are in [playwright.config.js](./playwright.config.js):

- **Browser:** Chromium using the `chrome` channel
- **Headless mode:** Disabled by default for visible local execution
- **Viewport:** `1920 x 1080`
- **Workers:** `1`
- **Parallel execution:** Disabled
- **Retries:** `0` locally and `3` when `CI` is set
- **Test timeout:** 1000 seconds
- **Navigation timeout:** 45 seconds
- **Expect timeout:** 30 seconds
- **Screenshots:** Always
- **Videos:** Always
- **Traces:** Always
- **HTTPS certificate errors:** Ignored

BDD discovery is also configured in `playwright.config.js`:

- Features: `tests/**/*.feature`
- JavaScript step files: `tests/**/*.js`
- Generated tests: `.features-gen`

Environment variables can be provided through the shell or CI configuration:

```powershell
$env:CI="true"
npm test
Remove-Item Env:CI
```

## Reports and Artifacts

The framework produces:

| Artifact | Location |
| --- | --- |
| Playwright HTML report | `playwright-report/` |
| JUnit XML | `test-results/junit.xml` |
| Screenshots, traces, and videos | `test-results/` |
| Allure raw results | `allure-results/` |
| Allure HTML report | `allure-report/` |
| Passed scenario videos | `videos-passed/` |
| Failed scenario videos | `videos-failed/` |

Open reports:

```powershell
npm run report
npm run allure:open
npm run allure:serve
npm run allure:generate
```

The custom `videoRenameReporter` copies the original Playwright video into a descriptive, timestamped file under `videos-passed/` or `videos-failed/`. It does not move or delete the original video used by the Playwright report.

## Tags

The smoke feature uses tags for selection and pipeline filtering:

- `@smokeTest` - all smoke scenarios
- `@smokeTest01` through `@smokeTest08` - individual smoke scenarios
- `@E2E_Demo_TestLead_TC001` through `@E2E_Demo_TestLead_TC008` - individual test cases

Select one or more tags with Playwright's `--grep` option:

```powershell
npx playwright test --config playwright.config.js --grep "@smokeTest01"
npx playwright test --config playwright.config.js --grep "@smokeTest.*TC004"
```

## CI/CD

The repository includes [.gitlab-ci.yml](../../.gitlab-ci.yml), which uses reusable SPIDER pipeline templates:

- `SPIDER_DOMAIN=p3`
- `SPIDER_PWROOT=tests`
- `SPIDER_AUTO_RUN_SUITE=true`
- `SPIDER_TEST_SUITE_PK` - required by the pipeline job

Set `SPIDER_TEST_SUITE_PK` to the intended test suite identifier in GitLab CI/CD variables before running the pipeline.

The pipeline uses three stages conceptually:

1. Prepare and publish test artifacts.
2. Run the Playwright suite.
3. Publish Playwright/Allure/JUnit results through the shared SPIDER templates.

CI execution enables retry behavior because `retries` is set to `3` whenever `process.env.CI` is truthy.

## Adding a New Feature

1. Add a `.feature` file under `tests/<Flow>/features/`.
2. Add matching rows to the appropriate Excel test-data workbook.
3. Create page objects under `tests/<Flow>/pages/`.
4. Add reusable actions under `tests/<Flow>/step-implementations/`.
5. Bind Gherkin expressions under `tests/<Flow>/step-definitions/`.
6. Generate and run the suite:

```powershell
npm run bdd:test
```

Keep responsibilities separated:

- Features express business behavior.
- Step definitions translate Gherkin text.
- Step implementations orchestrate browser actions.
- Page objects own selectors.
- Test-data handlers own Excel and data filtering.

## Troubleshooting

### Chrome does not start

Verify Chrome and try reinstalling the browser:

```powershell
npx playwright install chrome
npx playwright install-deps chrome
```

### Login or application URL is missing

Verify:

- `tests/IPFlow/test-data/UserIDs.xlsx` exists.
- It contains an `Application` role row.
- The row contains `ApplicationURL`.
- The Manager/User role rows contain `UserID` and `Password`.

### TestCase data is not found

Verify that the exact scenario `<TestCase>` value also exists in the Excel workbook's `TestCase` or `testCase` column.

### Playwright-BDD generation fails

Run generation directly to expose mapping errors:

```powershell
npx bddgen --config playwright.config.js
```

Check that every Gherkin step has exactly one matching step definition and that all JavaScript files are valid.

### Reports do not open

Run the test suite first, then open the report:

```powershell
npm test
npm run report
npm run allure:generate
npm run allure:open
```

### Browser actions are slow or timing out

The project already uses an extended global timeout and 30-second action assertions. Before changing shared timeouts, confirm the application is reachable and review network load or CI resource constraints.
