# Feature: USAA-PersonalPropertyPlus-E2E_SR02_BusinessScenarios

#   # Excel Test Data: E2E_SR02_NB
#   Background:
#     Given I read test data for transaction E2E_SR02_NB

#   @E2E_Prequote_Trap_TC001 @E2E_SR02_Prequote_Trap @E2E_Data_dependent @E2E_SR02_Pre-Quote
#   Scenario Outline: TC001_E2E_Prequote_Spin-Off Policy_future date more than 60 days in the future
#     # Pre-requisite:
#     # 1. Create member with married and child under 'Create Vanilla Test Member' in TDM
#     # 2. Intiate a p3 policy with primary number (Update the primary member number in test data sheet)
#     # 3. After issue the policy in GW, then from policy summary when we initiate spin off we have drop down to select to spouse/child
#     Given I read test data for test case <TestCase>
#     Given IP generates member number and opens PC through direct router url with browser cookies using 'MSRPortal' role
#     Given 'MSRPolicyCenter' logs into Policy Center from Router
#     When IP should land on to the Policy info Page in GW PC
#     When IP click on Resume button if available
#     When Policy Effective Date entered as current date plus one
#     When IP clicks on Next button in policy info page
#     When IP should be able to add New address from scenario or common address, set as Primary address and click on Next button in Locations page
#     When IP clicks on Next button in Locations page
#     Then IP adds required coverages with random details for any location without conversion coverages for SRO
#     Then IP clicks on Next button in Additional Insured page
#     Then IP clicks on Next button in Loss History page
#     Then IP selects Consent on Policy Acknowledgement page and click on Next button