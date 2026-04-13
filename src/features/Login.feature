Feature: Webdriveruniversity - Login Page

    Scenario Outline: Validate valid & invalid login


        Given I navigate to the webdriveruniversity.com homepage
        When I click on the login portal button
        And I switch to the new browser tab
        And I enter a username <username>
        And I enter a password <password>
        And I click on the login button
        Then I should see an alert with a message '<expectedAlertText>'

        Examples:
            | username  | password     | expectedAlertText   |
            | webdriver | webdriver123 | validation suceeded |
            | webdriver | password123  | expectedAlertText   |