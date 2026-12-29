# Feature: Scalable Buy Issue for WI VPP with multiple coverages and special characters in quote fields

#   # Excel Test Data: Quote
#   Background:
#     Given I read test data for transaction Quote

#   @E2E_QuoteBuyIssue_TC001 @smokeTest01 @P3_VPP_Scalable_BuyIssue_CoverageSet @P3-Smoke-WI-Scalable_AutoData
#   Scenario Outline: TC001_E2E_NB_WI_VPP_Playwright_Deployment_Tech_Sports_DemoScripts
#     Given I read test data for test case <TestCase>
#     Given Launch GWPC with login and search policy submission number
#     When IP click on Resume button if available
#     When IP select date quote needed in policy info screen
#     When IP clicks on Next button in policy info page
#     When IP clicks on Next button in Locations page
#     When IP navigate to Personal Inland Marine screen and select Bicycle coverage
#     Then IP enters Sports Equipment details
#     Then IP clicks on Next button in Sports Equipment page
#     Then IP enters Technology details
#     Then IP clicks on Next button in Technology page
#     Then IP clicks on Next button in Deployment page
#     Then IP clicks on Next button in Additional Insured page
#     Then IP clicks on Next button in Loss History page
#     Then IP selects Consent on Policy Acknowledgement page and click on Next button
#     Then IP clicks on Quote button in Risk Analysis page
#     Then IP validates the Quote created
#     Then IP should be able to issue the Policy successfully

#     Examples:
#       | TestCase                                                          |
#       | TC001_E2E_NB_WI_VPP_Playwright_Deployment_Tech_Sports_DemoScripts |

#   @E2E_QuoteBuyIssue_TC002 @smokeTest02 @P3_VPP_Scalable_BuyIssue_CoverageSet @P3-Smoke-WI-Scalable_AutoData
#   Scenario Outline: TC002_E2E_NB_WI_VPP_Playwright_Issue the policy with all blanket coverage Jewelry, Camera, Musical Instruments
#     Given I read test data for test case <TestCase>
#     Given Launch GWPC with login and search policy submission number
#     When IP click on Resume button if available
#     When IP select date quote needed in policy info screen
#     When IP clicks on Next button in policy info page
#     When IP clicks on Next button in Locations page
#     When IP navigate to Personal Inland Marine screen and select Sports Equipment Bicycle and Deployment coverage
#     Then IP selects checkboxes for Jewelry Blanket Coverage and Jewelry Scheduled Coverage
#     Then IP clicks on Next button in Jewelry page
#     Then IP selects checkboxes for Camera Blanket Coverage and Camera Scheduled Coverage
#     Then IP clicks on Next button in Camera page
#     Then IP selects checkboxes for Musical Instrument Blanket Coverage and Musical Instrument Scheduled Coverage
#     Then IP clicks on Next button in Musical Instrument page
#     Then IP clicks on Next button in Additional Insured page
#     Then IP clicks on Next button in Loss History page
#     Then IP selects Consent on Policy Acknowledgement page and click on Next button
#     Then IP clicks on Quote button in Risk Analysis page
#     Then IP validates the Quote created
#     Then IP should be able to issue the Policy successfully

#     Examples:
#       | TestCase                                                                                                       |
#       | TC002_E2E_NB_WI_VPP_Playwright_Issue the policy with all blanket coverage Jewelry, Camera, Musical Instruments |


#   @E2E_QuoteBuyIssue_TC003 @smokeTest03 @P3_VPP_Scalable_BuyIssue_CoverageSet @P3-Smoke-WI-Scalable_AutoData
#   Scenario Outline: TC003_E2E_NB_WI_VPP_Playwright_Issue the policy with all 4 scheduled Jewelry, Camera, Musical Instruments, Guns & Bows coverage
#     Given I read test data for test case <TestCase>
#     Given Launch GWPC with login and search policy submission number
#     When IP click on Resume button if available
#     When IP select date quote needed in policy info screen
#     When IP clicks on Next button in policy info page
#     When IP clicks on Next button in Locations page
#     When IP navigate to Personal Inland Marine screen and select Sports Equipment Bicycle and Deployment coverage
#     Then IP selects checkboxes for Jewelry Blanket Coverage and Jewelry Scheduled Coverage
#     Then IP enters Jewelry Scheduled Coverage details
#     Then IP clicks on Next button in Jewlery page
#     Then IP selects checkboxes for Camera Blanket Coverage and Camera Scheduled Coverage
#     Then IP enters Camera Scheduled Coverage details
#     Then IP clicks on Next button in Camera page
#     Then IP selects checkboxes for Musical Instrument Blanket Coverage and Musical Instrument Scheduled Coverage
#     Then IP enters Musical Instrument Scheduled Coverage details
#     Then IP clicks on Next button in Musical Instrument page
#     Then IP enters Gun and Bow Scheduled Coverage details
#     Then IP clicks on Next button in Gun and Bow page
#     Then IP clicks on Next button in Additional Insured page
#     Then IP clicks on Next button in Loss History page
#     Then IP selects Consent on Policy Acknowledgement page and click on Next button
#     Then IP clicks on Quote button in Risk Analysis page
#     Then IP validates the Quote created
#     Then IP should be able to issue the Policy successfully

#     Examples:
#       | TestCase                                                                                                                        |
#       | TC003_E2E_NB_WI_VPP_Playwright_Issue the policy with all 4 scheduled Jewelry, Camera, Musical Instruments, Guns & Bows coverage |

#   # NOTE: The screenshot cuts off the end of the TC003 title at "Guns & Bows covera". "coverage" is assumed here. Verify against the source file.

#   @E2E_QuoteBuyIssue_TC004 @smokeTest04 @P3_VPP_Scalable_BuyIssue_CoverageSet @P3-Smoke-WI-Scalable_AutoData
#   Scenario Outline: TC004_E2E_NB_WI_VPP_Playwright_Bicycle_DemoScripts
#     Given I read test data for test case <TestCase>
#     Given Launch GWPC with login and search policy submission number
#     When IP click on Resume button if available
#     When IP select date quote needed in policy info screen
#     When IP clicks on Next button in policy info page
#     When IP clicks on Next button in Locations page
#     When IP navigate to Personal Inland Marine screen and select Bicycle coverage
#     Then IP enters multiple Bicycle Scheduled Coverage random details for scalable
#     Then IP clicks on Next button in Bicycle page for Scalable
#     Then IP clicks on Next button in Additional Insured page
#     Then IP clicks on Next button in Loss History page
#     Then IP selects Consent on Policy Acknowledgement page and click on Next button
#     Then IP clicks on Quote button in Risk Analysis page
#     Then IP validates the Quote created
#     Then IP should be able to issue the Policy successfully

#     Examples:
#       | TestCase                                           |
#       | TC004_E2E_NB_WI_VPP_Playwright_Bicycle_DemoScripts |

#   @E2E_QuoteBuyIssue_TC005 @smokeTest05 @P3_VPP_Scalable_BuyIssue_Coverage1Set
#   Scenario Outline: TC005_E2E_NB_WI_VPP_Playwright_issue the policy with old coverages (Silverware, Fur, Coin, FineArt, Stamp)
#     Given I read test data for test case <TestCase>
#     Given Launch GWPC with login and search policy submission number
#     When IP click on Resume button if available
#     When IP select date quote needed in policy info screen
#     When IP clicks on Next button in policy info page
#     When IP clicks on Next button in Locations page
#     Then IP adds required coverages for VPP for WI location including conversion coverage
#     Then IP clicks on Next button in Additional Insured page
#     Then IP clicks on Next button in Loss History page
#     Then IP selects Consent on Policy Acknowledgement page and click on Next button
#     Then IP clicks on Quote button in Risk Analysis page
#     Then IP validates the Quote created
#     Then IP should be able to issue the Policy successfully

#     Examples:
#       | TestCase                                                                                                   |
#       | TC005_E2E_NB_WI_VPP_Playwright_issue the policy with old coverages (Silverware, Fur, Coin, FineArt, Stamp) |

#   @E2E_QuoteBuyIssue_TC006 @smokeTest06 @P3_VPP_Scalable_BuyIssue_CoverageSet @P3-Smoke-WI-Scalable_AutoData
#   Scenario Outline:TC54_E2E_NB_WI VPP_EARMP1_Minimum Premium_Scalable
#     Given I read test data for test case <TestCase>
#     # Given Launch GWPC with login and search policy submission number
#     # When IP click on Resume button if available
#     # When IP select date quote needed in policy info screen
#     Then  IP generates member number and opens PC through direct router url
#     Then Login as IP from Router
#     Then Handle ID Proofing for account
#     Then Policy Effective Date entered as current date plus one
#     When IP clicks on Next button in policy info page
#     Then IP should be able to add New address by selecting the New Location button and Standardize for Policy Change
#     Then IP adds required Scalable coverages with random details for WI location
#     Then IP clicks on Next button in Additional Insured page
#     Then IP clicks on Next button in Loss History page
#     Then IP selects Consent on Policy Acknowledgement page and click on Next button
#     Then IP clicks on Quote button in Risk Analysis page
#     Then IP should be able to validate that Submission is quoted successfully and Minimum Premium is calculated and displayed instead of Calculated
#     Then IP clicks on return to quote page in premium calculation page
#     Then IP should be able to issue the Policy successfully
#     Examples:
#       | TestCase                                           |
#       | TC54_E2E_NB_WI VPP_EARMP1_Minimum Premium_Scalable |

