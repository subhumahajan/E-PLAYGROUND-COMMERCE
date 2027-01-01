# E-PLAYGROUND-COMMERCE
Playwright automation project using JavaScript to test the [LambdaTest E-Commerce Playground](https://ecommerce-playground.lambdatest.io/) website.
It covers all main modules (Register, Login, Navigation, Products, Cart, Checkout) using the Page Object Model (POM), encrypted credentials, logging, and CI/CD (GitHub Actions & Jenkins).

---

## Tech Stack
* Playwright (`@playwright/test`)
* JavaScript (`"type": "module"`)
* `dotenv` & Node `crypto` (for encrypting/decrypting passwords)
* Custom Logger (prints to terminal and saves to `ecommerce.log`)
* GitHub Actions & Jenkins

---

## Folder Structure

```text
E-PLAYGROUND-COMMERCE/
├── .github/workflows/playwright.yml   # GitHub Actions setup
├── config/registerData.json           # URLs and test data
├── pages/EG.Page.js                   # Page locators and actions
├── tests/ecommerce.spec.js            # Test files
├── utilities/
│   ├── encrypt.js                     # Encrypts credentials
│   ├── decrypt.js                     # Decrypts credentials
│   ├── helper.js                      # Common helper functions
│   └── logger.js                      # Logs to console & test.log
├── .env                               # Secret keys (not pushed to Git)
├── Jenkinsfile                        # Jenkins pipeline setup
└── package.json