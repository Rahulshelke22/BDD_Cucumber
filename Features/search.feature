Feature: search Functionality

  Background:
    Given User launches the page

  Scenario: User is able to search 
    When User put the search item in search box
    Then User user click on search button
    And User click on 1st product
    Then User click on addtocart button
    