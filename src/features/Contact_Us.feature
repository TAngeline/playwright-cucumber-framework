Feature: WebdriverUniversity.com
    Background: Pre conditions
        Given I navigate to the webdriveruniversity.com homepage
        When I click on the Contact Us button
        And I switch to the new browser tab

    Scenario: Valid Contact us Form Submission

        And I enter a first name
        And I enter a last name
        And I enter a email address
        And I enter a comment
        And I click on the submit button
        Then I should be presented with a successful contact us submission message


    Scenario: Invalid Contact us Form Submission

        And I enter a first name
        And I enter a last name
        #And I enter a email address
        And I enter a comment
        And I click on the submit button
        Then I should be presented with a unsuccessful contact us message

    Scenario: Invalid Contact us Form Submission

        And I enter a specific first name "Sarah"
        And I enter a specific last name "Smith"
        And I enter a specific email address "sarahtestemail.com"
        And I enter a specific comment "Welcome hi"
        And I click on the submit button
        Then I should be presented with a unsuccessful contact us message

    Scenario: Valid Contact us Form Submission - Using Random Data

        And I enter a random first name
        And I enter a random last name
        And I enter a random email address
        And I enter a specific comment "Welcome hi"
        And I click on the submit button
        Then I should be presented with a unsuccessful contact us message

    Scenario Outline: Validate Contact Us page

        And I type a first name "<firstName>" and a last name "<lastName>"
        And I type an email address "<emailAddress>" and a comment "<comment>"
        And I click on the submit button
        Then I should be presented with header text "<message>"

        Examples:
            | firstName | lastName | emailAddress           | comment     | message                        |
            | John      | Doe      | john.doe@example.com   | Welcome hi  | Thank You for your Message!    |
            | Jane      | Smith    | jane.smith@example.com | Hello there | Thank You for your Message!    |
            | Sarah     | Smith    | sarahtestemail.com     | Welcome hi  | Error: all fields are required |