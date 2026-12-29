Feature: CreateLead

  # Excel Test Data: CreateLead
  Background:
    Given I read test data for transaction CreateLead

  @E2E_Demo_TestLead_TC001 @smokeTest01 @smokeTest
  Scenario Outline: TC001_E2E_Demo_TestLead
    Given I read test data for test case <TestCase>
    Given User should access and opens application url using 'Manager' role
    Given 'Manager' logs into Application
    Then The user lands on the user landing page and displays the Welcome message
    When The user clicks the CRMSFA link on the user landing page to open the CRM application
    When The user clicks the Create Lead link in the CRM application and navigates to the Create Lead page
    When The user fills the Create Lead form with the lead details
    When The user views the View Lead page after create lead page

    Examples:
      | TestCase                |
      | TC001_E2E_Demo_TestLead |


  @E2E_Demo_TestLead_TC002 @smokeTest02 @smokeTest
  Scenario Outline: TC002_E2E_Demo_TestLead
    Given I read test data for test case <TestCase>
    Given User should access and opens application url using 'User' role
    Given 'User' logs into Application
    Then The user lands on the user landing page and displays the Welcome message
    When The user clicks the CRMSFA link on the user landing page to open the CRM application
    When The user clicks the Create Lead link in the CRM application and navigates to the Create Lead page
    When The user fills the Create Lead form with the lead details
    When The user views the View Lead page after create lead page

    Examples:
      | TestCase                |
      | TC002_E2E_Demo_TestLead |

  @E2E_Demo_TestLead_TC003 @smokeTest03 @smokeTest
  Scenario Outline: TC003_E2E_Demo_TestLead
    Given I read test data for test case <TestCase>
    Given User should access and opens application url using 'User' role
    Given 'User' logs into Application
    Then The user lands on the user landing page and displays the Welcome message
    When The user clicks the CRMSFA link on the user landing page to open the CRM application
    When The user clicks the Create Lead link in the CRM application and navigates to the Create Lead page
    When The user fills the Create Lead form with the lead details
    When The user views the View Lead page after create lead page

    Examples:
      | TestCase                |
      | TC003_E2E_Demo_TestLead |

  @E2E_Demo_TestLead_TC004 @smokeTest04 @smokeTest
  Scenario Outline: TC004_E2E_Demo_TestLead
    Given I read test data for test case <TestCase>
    Given User should access and opens application url using 'Manager' role
    Given 'Manager' logs into Application
    Then The user lands on the user landing page and displays the Welcome message
    When The user clicks the CRMSFA link on the user landing page to open the CRM application
    When The user clicks the Create Lead link in the CRM application and navigates to the Create Lead page
    When The user fills the Create Lead form with the lead details
    When The user views the View Lead page after create lead page

    Examples:
      | TestCase                |
      | TC004_E2E_Demo_TestLead |

  @E2E_Demo_TestLead_TC005 @smokeTest05 @smokeTest
  Scenario Outline: TC005_E2E_Demo_TestLead
    Given I read test data for test case <TestCase>
    Given User should access and opens application url using 'User' role
    Given 'User' logs into Application
    Then The user lands on the user landing page and displays the Welcome message
    When The user clicks the CRMSFA link on the user landing page to open the CRM application
    When The user clicks the Create Lead link in the CRM application and navigates to the Create Lead page
    When The user fills the Create Lead form with the lead details
    When The user views the View Lead page after create lead page

    Examples:
      | TestCase                |
      | TC005_E2E_Demo_TestLead |

  @E2E_Demo_TestLead_TC006 @smokeTest06 @smokeTest
  Scenario Outline: TC006_E2E_Demo_TestLead
    Given I read test data for test case <TestCase>
    Given User should access and opens application url using 'User' role
    Given 'User' logs into Application
    Then The user lands on the user landing page and displays the Welcome message
    When The user clicks the CRMSFA link on the user landing page to open the CRM application
    When The user clicks the Create Lead link in the CRM application and navigates to the Create Lead page
    When The user fills the Create Lead form with the lead details
    When The user views the View Lead page after create lead page

    Examples:
      | TestCase                |
      | TC006_E2E_Demo_TestLead |

  @E2E_Demo_TestLead_TC007 @smokeTest07 @smokeTest
  Scenario Outline: TC007_E2E_Demo_TestLead
    Given I read test data for test case <TestCase>
    Given User should access and opens application url using 'User' role
    Given 'User' logs into Application
    Then The user lands on the user landing page and displays the Welcome message
    When The user clicks the CRMSFA link on the user landing page to open the CRM application
    When The user clicks the Create Lead link in the CRM application and navigates to the Create Lead page
    When The user fills the Create Lead form with the lead details
    When The user views the View Lead page after create lead page

    Examples:
      | TestCase                |
      | TC007_E2E_Demo_TestLead |


  @E2E_Demo_TestLead_TC008 @smokeTest08 @smokeTest
  Scenario Outline: TC008_E2E_Demo_TestLead
    Given I read test data for test case <TestCase>
    Given User should access and opens application url using 'User' role
    Given 'User' logs into Application
    Then The user lands on the user landing page and displays the Welcome message
    When The user clicks the CRMSFA link on the user landing page to open the CRM application
    When The user clicks the Create Lead link in the CRM application and navigates to the Create Lead page
    When The user fills the Create Lead form with the lead details
    When The user views the View Lead page after create lead page

    Examples:
      | TestCase                |
      | TC008_E2E_Demo_TestLead |