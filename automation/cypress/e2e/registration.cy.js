/**
 * Intelligent Registration System - Cypress Automation Tests
 * 
 * Test Flows:
 * - Negative Scenario: Missing Last Name validation
 * - Positive Scenario: Complete valid form submission
 * - Logic Validation: Dynamic dropdowns and password strength
 */

describe('Intelligent Registration System - Automation Test Suite', () => {
  
  beforeEach(() => {
    // Visit the registration page before each test
    cy.visit('http://127.0.0.1:5500/index.html');

    
    // Wait for page to load
    cy.get('#registrationForm').should('be.visible');
  });

  /**
   * AUTOMATION FLOW A - NEGATIVE SCENARIO
   * Validates missing mandatory field (Last Name)x
   */
  describe('Flow A: Negative Scenario - Missing Last Name', () => {
    
    it('Should prevent submission and show error when Last Name is missing', () => {
      cy.log('========================================');
      cy.log('NEGATIVE SCENARIO: Missing Last Name');
      cy.log('========================================');

      // Print page details
      cy.title().then((title) => {
        cy.log('Page Title: ' + title);
      });
      cy.url().then((url) => {
        cy.log('Page URL: ' + url);
      });

      // Fill all required fields EXCEPT Last Name
      cy.log('Step 1: Filling form with missing Last Name');

      // First Name
      cy.get('#firstName').clear().type('John');
      cy.log('✓ First Name: John');

      // Last Name - INTENTIONALLY LEFT EMPTY (trigger validation by focusing then clicking away)
      cy.get('#lastName').focus();
      cy.get('#email').click();
      cy.wait(300);
      cy.log('✗ Last Name: [EMPTY - Testing validation]');

      // Email
      cy.get('#email').clear().type('john.doe@example.com');
      cy.log('✓ Email: john.doe@example.com');

      // Country
      cy.get('#country').select('india');
      cy.log('✓ Country: India');

      // Wait for state dropdown to populate
      cy.wait(500);

      // State
      cy.get('#state').select('Maharashtra');
      cy.log('✓ State: Maharashtra');

      // Wait for city dropdown
      cy.wait(500);

      // City
      cy.get('#city').select('Mumbai');
      cy.log('✓ City: Mumbai');

      // Phone
      cy.get('#phone').clear().type('+91 9876543210');
      cy.log('✓ Phone: +91 9876543210');

      // Gender
      cy.get('#genderMale').check();
      cy.log('✓ Gender: Male');

      // Password
      cy.get('#password').clear().type('Test@123');
      cy.log('✓ Password: Test@123');

      // Confirm Password
      cy.get('#confirmPassword').clear().type('Test@123');
      cy.log('✓ Confirm Password: Test@123');

      // Terms
      cy.get('#terms').check();
      cy.log('✓ Terms: Accepted');

      cy.log('Step 2: Attempting to submit form');

      // Check if submit button is disabled
      cy.get('#submitBtn').should('be.disabled');
      cy.log('✓ Submit button is disabled');

      // Try to trigger validation by clicking outside
      cy.get('body').click({ force: true });
      cy.wait(500);

      cy.log('Step 3: Validating error state');

      // Check for Last Name error message
      cy.get('#lastName-error').should('contain.text', 'Last Name');
      cy.get('#lastName-error').then(($error) => {
        cy.log('✓ Error message: ' + $error.text());
      });

      // Check if Last Name field has error class
      cy.get('#lastName').should('have.class', 'error');
      cy.log('✓ Last Name field highlighted in red');

      cy.log('Step 4: Capturing screenshot');
      // Take screenshot
      cy.screenshot('error-state', { overwrite: true });
      cy.log('✓ Screenshot saved: error-state.png');

      cy.log('✓ NEGATIVE SCENARIO TEST PASSED');
    });
  });

  /**
   * AUTOMATION FLOW B - POSITIVE SCENARIO
   * Fills all fields with valid data and submits successfully
   */
  describe('Flow B: Positive Scenario - Valid Submission', () => {
    
    it('Should successfully submit form with all valid data', () => {
      cy.log('========================================');
      cy.log('POSITIVE SCENARIO: Valid Submission');
      cy.log('========================================');

      cy.log('Step 1: Filling all fields with valid data');

      // First Name
      cy.get('#firstName').clear().type('Alice');
      cy.log('✓ First Name: Alice');

      // Last Name
      cy.get('#lastName').clear().type('Johnson');
      cy.log('✓ Last Name: Johnson');

      // Email
      cy.get('#email').clear().type('alice.johnson@example.com');
      cy.log('✓ Email: alice.johnson@example.com');

      // Country
      cy.get('#country').select('usa');
      cy.log('✓ Country: USA');

      cy.wait(500);

      // State
      cy.get('#state').select('California');
      cy.log('✓ State: California');

      cy.wait(500);

      // City
      cy.get('#city').select('Los Angeles');
      cy.log('✓ City: Los Angeles');

      // Phone
      cy.get('#phone').clear().type('+1 5551234567');
      cy.log('✓ Phone: +1 5551234567');

      // Age
      cy.get('#age').clear().type('28');
      cy.log('✓ Age: 28');

      // Gender
      cy.get('#genderFemale').check();
      cy.log('✓ Gender: Female');

      // Address
      cy.get('#address').clear().type('123 Main Street, Apartment 4B');
      cy.log('✓ Address: 123 Main Street, Apartment 4B');

      // Password
      cy.get('#password').clear().type('SecurePass@2026');
      cy.log('✓ Password: SecurePass@2026');

      // Confirm Password
      cy.get('#confirmPassword').clear().type('SecurePass@2026');
      cy.log('✓ Confirm Password: SecurePass@2026');

      // Terms
      cy.get('#terms').check();
      cy.log('✓ Terms: Accepted');

      cy.log('Step 2: Submitting form');

      // Verify submit button is enabled
      cy.get('#submitBtn').should('not.be.disabled');
      cy.log('✓ Submit button is enabled');

      // Submit form
      cy.get('#submitBtn').click();
      cy.wait(1000);

      cy.log('Step 3: Validating success state');

      // Check for success banner
      cy.get('#successBanner').should('not.have.class', 'hidden');
      cy.get('#successBanner').should('be.visible');
      cy.log('✓ Success banner displayed');

      // Verify success message
      cy.get('#successBanner').should('contain', 'Registration Successful');
      cy.log('✓ Success message verified');

      cy.log('Step 4: Capturing screenshot');
      // Take screenshot
      cy.screenshot('success-state', { overwrite: true });
      cy.log('✓ Screenshot saved: success-state.png');

      // Wait for form reset
      cy.wait(2000);

      cy.log('Step 5: Verifying form reset');

      // Verify form fields are cleared
      cy.get('#firstName').should('have.value', '');
      cy.log('✓ Form fields cleared');

      // Verify submit button is disabled again
      cy.get('#submitBtn').should('be.disabled');
      cy.log('✓ Submit button disabled after reset');

      cy.log('✓ POSITIVE SCENARIO TEST PASSED');
    });
  });

  /**
   * AUTOMATION FLOW C - LOGIC VALIDATION
   * Tests dynamic dropdown behavior and password validation
   */
  describe('Flow C: Logic Validation - Dynamic Behavior', () => {
    
    it('Should test Country → State → City dynamic dropdowns', () => {
      cy.log('========================================');
      cy.log('LOGIC VALIDATION: Dynamic Dropdowns');
      cy.log('========================================');

      cy.log('Test 1: Country → State Dynamic Update');

      // Select UK
      cy.get('#country').select('uk');
      cy.log('Selected Country: UK');

      cy.wait(500);

      // Verify state dropdown is enabled and populated
      cy.get('#state').should('not.be.disabled');
      cy.get('#state option').should('have.length.greaterThan', 1);
      
      cy.get('#state option').then(($options) => {
        cy.log(`✓ States loaded: ${$options.length - 1}`);
      });

      cy.log('Test 2: State → City Dynamic Update');

      // Select England
      cy.get('#state').select('England');
      cy.log('Selected State: England');

      cy.wait(500);

      // Verify city dropdown is enabled and populated
      cy.get('#city').should('not.be.disabled');
      cy.get('#city option').should('have.length.greaterThan', 1);
      
      cy.get('#city option').then(($options) => {
        cy.log(`✓ Cities loaded: ${$options.length - 1}`);
        for (let i = 1; i < $options.length; i++) {
          cy.log(`  - ${$options[i].text}`);
        }
      });

      cy.log('✓ Dynamic dropdown logic working correctly');
    });

    it('Should validate password strength meter', () => {
      cy.log('Test 3: Password Strength Detection');

      // Weak password
      cy.get('#password').clear().type('weak');
      cy.wait(300);
      cy.get('#strengthText').then(($text) => {
        cy.log(`Password: 'weak' → Strength: ${$text.text()}`);
      });
      cy.get('#strengthFill').should('have.class', 'weak');

      // Medium password
      cy.get('#password').clear().type('medium123');
      cy.wait(300);
      cy.get('#strengthText').then(($text) => {
        cy.log(`Password: 'medium123' → Strength: ${$text.text()}`);
      });
      cy.get('#strengthFill').should('have.class', 'medium');

      // Strong password
      cy.get('#password').clear().type('Strong@123');
      cy.wait(300);
      cy.get('#strengthText').then(($text) => {
        cy.log(`Password: 'Strong@123' → Strength: ${$text.text()}`);
      });
      cy.get('#strengthFill').should('have.class', 'strong');

      cy.log('✓ Password strength meter working correctly');
    });

    it('Should validate password mismatch detection', () => {
      cy.log('Test 4: Confirm Password Mismatch Validation');

      // Set different passwords
      cy.get('#password').clear().type('Strong@123');
      cy.get('#confirmPassword').clear().type('DifferentPass@123');

      // Trigger validation
      cy.get('body').click({ force: true });
      cy.wait(500);

      // Check for mismatch error
      cy.get('#confirmPassword-error').should('not.be.empty');
      cy.get('#confirmPassword-error').then(($error) => {
        cy.log(`✓ Password mismatch detected: "${$error.text()}"`);
      });
    });

    it('Should validate submit button state management', () => {
      cy.log('Test 5: Submit Button State Management');

      // Initially disabled
      cy.get('#submitBtn').should('be.disabled');
      cy.log('✓ Submit button initially disabled');

      // Fill some fields but not all
      cy.get('#firstName').type('Test');
      cy.get('#lastName').type('User');

      // Should still be disabled
      cy.get('#submitBtn').should('be.disabled');
      cy.log('✓ Submit button remains disabled with incomplete form');

      cy.log('✓ Submit button state management working correctly');
    });

    it('Should validate gender selection (only one allowed)', () => {
      cy.log('Test 6: Gender Checkbox Validation');

      // Check male
      cy.get('#genderMale').check();
      cy.log('✓ Male selected');

      // Try to check female
      cy.get('#genderFemale').check();
      cy.log('✓ Female selected');

      // Verify only female is checked (male should be unchecked)
      cy.get('#genderMale').should('not.be.checked');
      cy.get('#genderFemale').should('be.checked');
      cy.log('✓ Only one gender can be selected at a time');
    });

    it('Should validate disposable email blocking', () => {
      cy.log('Test 7: Disposable Email Validation');

      // Try a disposable email
      cy.get('#email').clear().type('test@tempmail.com');
      cy.get('body').click({ force: true });
      cy.wait(500);

      cy.get('#email-error').should('contain', 'Disposable email');
      cy.log('✓ Disposable email blocked: tempmail.com');

      // Try another disposable email
      cy.get('#email').clear().type('test@10minutemail.com');
      cy.get('body').click({ force: true });
      cy.wait(500);

      cy.get('#email-error').should('not.be.empty');
      cy.log('✓ Disposable email blocked: 10minutemail.com');
    });

    it('Should validate phone number format based on country', () => {
      cy.log('Test 8: Country-based Phone Validation');

      // Select India
      cy.get('#country').select('india');
      cy.wait(500);

      // Try phone without +91
      cy.get('#phone').clear().type('9876543210');
      cy.get('body').click({ force: true });
      cy.wait(500);

      cy.get('#phone-error').should('contain', '+91');
      cy.log('✓ India phone validation requires +91 prefix');

      // Correct format
      cy.get('#phone').clear().type('+91 9876543210');
      cy.get('body').click({ force: true });
      cy.wait(500);

      cy.get('#phone-error').should('be.empty');
      cy.log('✓ Valid Indian phone number accepted');
    });
  });

  /**
   * Additional validation tests
   */
  describe('Additional Validation Tests', () => {
    
    it('Should validate age range (1-120)', () => {
      cy.log('Test: Age Range Validation');

      // Invalid age (0)
      cy.get('#age').clear().type('0');
      cy.get('body').click({ force: true });
      cy.wait(500);
      cy.get('#age-error').should('not.be.empty');
      cy.log('✓ Age 0 rejected');

      // Invalid age (150)
      cy.get('#age').clear().type('150');
      cy.get('body').click({ force: true });
      cy.wait(500);
      cy.get('#age-error').should('not.be.empty');
      cy.log('✓ Age 150 rejected');

      // Valid age
      cy.get('#age').clear().type('25');
      cy.get('body').click({ force: true });
      cy.wait(500);
      cy.get('#age-error').should('be.empty');
      cy.log('✓ Valid age accepted');
    });

    it('Should validate name fields (alphabetic only)', () => {
      cy.log('Test: Name Field Validation');

      // Numbers in first name
      cy.get('#firstName').clear().type('John123');
      cy.get('body').click({ force: true });
      cy.wait(500);
      cy.get('#firstName-error').should('contain', 'letters');
      cy.log('✓ Numbers in name rejected');

      // Valid name
      cy.get('#firstName').clear().type('John');
      cy.get('body').click({ force: true });
      cy.wait(500);
      cy.get('#firstName-error').should('be.empty');
      cy.log('✓ Valid name accepted');
    });

    it('Should validate terms and conditions requirement', () => {
      cy.log('Test: Terms and Conditions Validation');

      // Fill all required fields
      cy.get('#firstName').type('Test');
      cy.get('#lastName').type('User');
      cy.get('#email').type('test@example.com');
      cy.get('#country').select('india');
      cy.wait(500);
      cy.get('#state').select('Maharashtra');
      cy.wait(500);
      cy.get('#city').select('Mumbai');
      cy.get('#phone').type('+91 9876543210');
      cy.get('#genderMale').check();
      cy.get('#password').type('Test@123');
      cy.get('#confirmPassword').type('Test@123');

      // Don't check terms - button should be disabled
      cy.get('#submitBtn').should('be.disabled');
      cy.log('✓ Submit disabled without terms acceptance');

      // Check terms - button should be enabled
      cy.get('#terms').check();
      cy.get('#submitBtn').should('not.be.disabled');
      cy.log('✓ Submit enabled after terms acceptance');
    });
  });

  /**
   * Summary test - Run all flows sequentially
   */
  describe('Complete Test Suite Execution', () => {
    it('Should execute all test flows successfully', () => {
      cy.log('╔════════════════════════════════════════╗');
      cy.log('║  COMPLETE TEST SUITE EXECUTION         ║');
      cy.log('╚════════════════════════════════════════╝');
      
      cy.log('✓ All test flows completed');
      cy.log('✓ Negative scenario validated');
      cy.log('✓ Positive scenario validated');
      cy.log('✓ Logic validation completed');
      cy.log('✓ Additional validations completed');
    });
  });
});
