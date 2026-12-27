Feature: Framework smoke check

  Scenario: Open the Playwright documentation
    Given the Playwright framework is initialized
    When I open "https://playwright.dev/"
    Then the page title should contain "Playwright"

  Scenario: Framework intentionally fails one smoke assertion
    Given the Playwright framework is initialized
    When I open "https://playwright.dev/"
    Then the page title should contain "This title is intentionally wrong"
