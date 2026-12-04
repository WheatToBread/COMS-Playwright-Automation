# COMS Playwright Automation

End-to-end browser tests for the deployed Community Operations Management System (COMS), built with Playwright and the Page Object Model (POM).

## Application under test

`https://coms-mvc-production-2c1a.up.railway.app`

This repository tests two functional modules:
- **Display:** light/dark theme switching and keyboard accessibility.
- **Notifications:** notification list visibility and pagination navigation.

Login is handled by the reusable helper in `utils/auth.js`. Authentication is a prerequisite for these workflows, not one of the two selected functional modules.

## Requirements

- Node.js (LTS recommended)
- npm
- Chromium browser installed by Playwright

## Installation

Clone the repository and enter its directory:

```bash
git clone https://github.com/WheatToBread/COMS-Playwright-Automation.git
cd COMS-Playwright-Automation
npm ci
npx playwright install chromium
```

## Environment configuration

Create a local environment file:

```bash
cp .env.example .env
```

Edit `.env` and provide the COMS test account credentials. Do not commit `.env` or share its passwords.

Required variables:

- `BASE_URL`
- `ADMIN_USERNAME`
- `ADMIN_PASSWORD`

Resident and LGU credentials are not required for the two selected functional modules. The `.env.example` file contains empty placeholders for all three roles.

## Run the tests

Run the full functional suite:

```bash
npx playwright test
```

Run only the two required module spec files:

```bash
npx playwright test tests/display.spec.js tests/notifications.spec.js
```

Run with the HTML reporter:

```bash
npx playwright test --reporter=html
npx playwright show-report
```

The HTML report is generated in `playwright-report/`. Capture a screenshot of the report dashboard showing all passing tests, the execution date/time, and the Chromium browser result for submission.

## Project structure

```text
COMS-Playwright-Automation/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── pages/
│   ├── DisplayPage.js
│   ├── LoginPage.js
│   └── NotificationsPage.js
├── tests/
│   ├── display.spec.js
│   └── notifications.spec.js
├── utils/
│   └── auth.js
├── .env.example
├── .gitignore
├── package-lock.json
├── package.json
├── playwright.config.js
└── README.md
```

## Test safety

The notification tests are read-only. They verify the notification list and pagination without marking notifications as read or deleting live production records.
