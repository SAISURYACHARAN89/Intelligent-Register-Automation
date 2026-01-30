# Setup and Installation Guide

## Quick Start (Windows)

### 1. Running the Application

#### Option A: Direct Browser Open

1. Navigate to: `C:\Users\psais\OneDrive\Desktop\Frugal`
2. Double-click `index.html`
3. Application will open in your default browser

#### Option B: Local Server (Recommended)

**Using Python:**

```powershell
cd C:\Users\psais\OneDrive\Desktop\Frugal
python -m http.server 8000
```

Then open: http://localhost:8000

**Using Node.js:**

```powershell
cd C:\Users\psais\OneDrive\Desktop\Frugal
npx http-server -p 8000
```

Then open: http://localhost:8000

---

## Setting Up Automation Tests

### Selenium (Java) Setup

#### Step 1: Verify Java Installation

```powershell
java -version
```

Expected output: Java 11 or higher

If not installed, download from: https://adoptium.net/

#### Step 2: Verify Maven Installation

```powershell
mvn -version
```

If not installed, download from: https://maven.apache.org/download.cgi

#### Step 3: Navigate to Selenium Directory

```powershell
cd C:\Users\psais\OneDrive\Desktop\Frugal\automation\selenium
```

#### Step 4: Install Dependencies

```powershell
mvn clean install
```

This will download:

- Selenium WebDriver
- ChromeDriver (automatic)
- Apache Commons IO
- All required dependencies

#### Step 5: Run Selenium Tests

```powershell
mvn exec:java -Dexec.mainClass="com.registration.tests.RegistrationAutomationTest"
```

#### Expected Output:

```
╔════════════════════════════════════════════════╗
║  INTELLIGENT REGISTRATION SYSTEM               ║
║  Selenium Automation Test Suite                ║
╚════════════════════════════════════════════════╝

Setting up Selenium WebDriver...
✓ Chrome WebDriver initialized successfully

Opening Registration Page...
Page URL: file:///C:/Users/psais/OneDrive/Desktop/Frugal/index.html
Page Title: Intelligent Registration System
✓ Registration page loaded successfully

FLOW A: NEGATIVE SCENARIO - Missing Last Name
...
✓ NEGATIVE SCENARIO TEST PASSED

FLOW B: POSITIVE SCENARIO - Valid Submission
...
✓ POSITIVE SCENARIO TEST PASSED

FLOW C: LOGIC VALIDATION - Dynamic Behavior
...
✓ LOGIC VALIDATION TEST PASSED

╔════════════════════════════════════════════════╗
║  ALL TESTS COMPLETED SUCCESSFULLY ✓            ║
╚════════════════════════════════════════════════╝
```

#### Screenshots Location:

```
automation/selenium/screenshots/
├── error-state.png
└── success-state.png
```

---

### Cypress (JavaScript) Setup

#### Step 1: Verify Node.js Installation

```powershell
node -version
npm -version
```

Expected: Node.js 16+ and npm

If not installed, download from: https://nodejs.org/

#### Step 2: Navigate to Cypress Directory

```powershell
cd C:\Users\psais\OneDrive\Desktop\Frugal\automation\cypress
```

#### Step 3: Install Dependencies

```powershell
npm install
```

This will install:

- Cypress testing framework
- All required dependencies

#### Step 4: Run Cypress Tests

**Interactive Mode (Test Runner):**

```powershell
npm run cy:open
```

- Opens Cypress Test Runner GUI
- Select E2E Testing
- Choose Chrome browser
- Click on `registration.cy.js`
- Watch tests execute in real-time

**Headless Mode (Command Line):**

```powershell
npm run cy:run
```

**Run in Chrome:**

```powershell
npm run cy:run:chrome
```

**Run with visible browser:**

```powershell
npm run cy:run:headed
```

#### Expected Output:

```
====================================================================================================

  (Run Starting)

  ┌────────────────────────────────────────────────────────────────────────────────────────────────┐
  │ Cypress:        13.6.2                                                                         │
  │ Browser:        Chrome 120                                                                     │
  │ Node Version:   v20.10.0                                                                       │
  │ Specs:          1 found (registration.cy.js)                                                   │
  └────────────────────────────────────────────────────────────────────────────────────────────────┘


────────────────────────────────────────────────────────────────────────────────────────────────────

  Running:  registration.cy.js                                                              (1 of 1)


  Intelligent Registration System - Automation Test Suite
    Flow A: Negative Scenario - Missing Last Name
      ✓ Should prevent submission and show error when Last Name is missing (2345ms)
    Flow B: Positive Scenario - Valid Submission
      ✓ Should successfully submit form with all valid data (3012ms)
    Flow C: Logic Validation - Dynamic Behavior
      ✓ Should test Country → State → City dynamic dropdowns (1823ms)
      ✓ Should validate password strength meter (1456ms)
      ✓ Should validate password mismatch detection (1234ms)
      ✓ Should validate submit button state management (987ms)
      ✓ Should validate gender selection (only one allowed) (876ms)
      ✓ Should validate disposable email blocking (1123ms)
      ✓ Should validate phone number format based on country (1345ms)
    Additional Validation Tests
      ✓ Should validate age range (1-120) (1098ms)
      ✓ Should validate name fields (alphabetic only) (967ms)
      ✓ Should validate terms and conditions requirement (2134ms)
    Complete Test Suite Execution
      ✓ Should execute all test flows successfully (234ms)


  13 passing (18s)


  (Results)

  ┌────────────────────────────────────────────────────────────────────────────────────────────────┐
  │ Tests:        13                                                                               │
  │ Passing:      13                                                                               │
  │ Failing:      0                                                                                │
  │ Pending:      0                                                                                │
  │ Skipped:      0                                                                                │
  │ Screenshots:  2                                                                                │
  │ Video:        true                                                                             │
  │ Duration:     18 seconds                                                                       │
  └────────────────────────────────────────────────────────────────────────────────────────────────┘


  (Screenshots)

  -  error-state.png                                                                (1280x720)
  -  success-state.png                                                              (1280x720)


  (Video)

  -  Started processing:  Compressing to 32 CRF
  -  Finished processing: registration.cy.js.mp4                                    (5 seconds)


====================================================================================================

  (Run Finished)


       Spec                                              Tests  Passing  Failing  Pending  Skipped
  ┌────────────────────────────────────────────────────────────────────────────────────────────────┐
  │ ✔  registration.cy.js                       00:18       13       13        -        -        - │
  └────────────────────────────────────────────────────────────────────────────────────────────────┘
    ✔  All specs passed!                        00:18       13       13        -        -        -
```

#### Test Artifacts:

```
automation/cypress/
├── screenshots/
│   ├── error-state.png
│   └── success-state.png
└── videos/
    └── registration.cy.js.mp4
```

---

## Troubleshooting

### Common Issues

#### Issue 1: "java is not recognized"

**Solution:** Add Java to PATH

1. Right-click "This PC" → Properties
2. Advanced System Settings → Environment Variables
3. Edit "Path" → Add Java bin directory
4. Example: `C:\Program Files\Eclipse Adoptium\jdk-11.0.16.101-hotspot\bin`

#### Issue 2: "mvn is not recognized"

**Solution:** Add Maven to PATH

1. Extract Maven to `C:\Program Files\Maven`
2. Add to PATH: `C:\Program Files\Maven\bin`

#### Issue 3: "ChromeDriver not found"

**Solution:** Selenium Manager handles this automatically in Selenium 4.6+
If issues persist:

```powershell
# Download ChromeDriver manually
# Place in: C:\WebDriver\chromedriver.exe
# Add to PATH
```

#### Issue 4: Cypress installation fails

**Solution:**

```powershell
# Clear npm cache
npm cache clean --force

# Reinstall
npm install
```

#### Issue 5: Port 8000 already in use

**Solution:**

```powershell
# Use different port
python -m http.server 8080
# or
npx http-server -p 8080
```

---

## Verification Checklist

Before running tests, verify:

- [ ] Java 11+ installed (`java -version`)
- [ ] Maven 3.6+ installed (`mvn -version`)
- [ ] Node.js 16+ installed (`node -version`)
- [ ] Chrome browser installed
- [ ] Internet connection (for downloading dependencies)
- [ ] index.html accessible in browser
- [ ] No antivirus blocking script execution

---

## Test Execution Checklist

### Selenium Tests

- [ ] Navigate to selenium directory
- [ ] Run `mvn clean install`
- [ ] Run test command
- [ ] Verify Chrome browser opens
- [ ] Watch test execution
- [ ] Check console output
- [ ] Verify screenshots in `screenshots/` folder

### Cypress Tests

- [ ] Navigate to cypress directory
- [ ] Run `npm install`
- [ ] Run `npm run cy:open` for GUI
- [ ] Or `npm run cy:run` for headless
- [ ] Watch test execution
- [ ] Check screenshots in `cypress/screenshots/`
- [ ] Check videos in `cypress/videos/`

---

## Getting Help

### Resources

- **Selenium Docs:** https://www.selenium.dev/documentation/
- **Cypress Docs:** https://docs.cypress.io/
- **Maven Guide:** https://maven.apache.org/guides/
- **npm Docs:** https://docs.npmjs.com/

### Support

If you encounter issues:

1. Check error messages carefully
2. Verify all prerequisites are met
3. Review troubleshooting section
4. Check online documentation
5. Search Stack Overflow

---

**Setup Complete! 🎉**

You're now ready to:

- ✅ Run the registration form
- ✅ Execute Selenium automation tests
- ✅ Execute Cypress automation tests
- ✅ View screenshots and videos
- ✅ Analyze test results

Happy Testing! 🚀
