Feature: CreateLead

  # Excel Test Data: CreateLead
  Background:
    Given I read test data for transaction CreateLead

  @E2E_Demo_TestLead_TC001 @smokeTest01 @smokeTest
  Scenario Outline: TC001_E2E_Demo_TestLead
    Given I read test data for test case <TestCase>


    Examples:
      | TestCase                |
      | TC001_E2E_Demo_TestLead |


  @E2E_Demo_TestLead_TC002 @smokeTest02 @smokeTest01
  Scenario Outline: TC002_E2E_Demo_TestLead
    Given I read test data for test case <TestCase>


    Examples:
      | TestCase                |
      | TC002_E2E_Demo_TestLead |