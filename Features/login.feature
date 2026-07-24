
Feature: Login Functionality

  Background:
    Given User launches the application

  Scenario: Login with valid credentials
    When User clicks on Login link
    And User enters email "shelkerahul@gamil.com"
    And User enters password "Snehal@1498"
    And User clicks on Login button
    Then User should be logged in successfully

  # Scenario: Login with invalid credentials
  #   When User clicks on Login link
  #   And User enters email "invalid@gmail.com"
  #   And User enters password "wrongpassword"
  #   And User clicks on Login button
  #   Then User should see login error message

        # Examples:
        #     | usename                |  password | 
        #     | shelkerahul@gamil.com |Snehal@1498 | 
           