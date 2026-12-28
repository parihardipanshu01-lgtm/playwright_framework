# Demoblaze Playwright Framework

End-to-end tests for the [Demoblaze demo store](https://www.demoblaze.com/#carouselExampleIndicators), using Playwright Test and JavaScript.

## Requirements

- Node.js 20 or newer
- npm

## Setup

```powershell
npm ci
npx playwright install
```

## Run tests

```powershell
npm test
npm run test:chromium
npm run test:headed
npm run test:ui
npm run report
npm run test:demo-failure
npm run report:demo
```

`npm test` runs the suite in Chromium, Firefox, and WebKit. Install all three browsers with `npx playwright install` before running the full suite. Use `npm run test:chromium` to run only Chromium.

`npm run test:demo-failure` runs a separate, deliberately failing assertion to demonstrate how failures appear in Playwright. It is excluded from the normal test suite and exits with a failure status by design. Open its separate report with `npm run report:demo`.

Set `BASE_URL` to run against another compatible environment:

```powershell
$env:BASE_URL = "https://www.demoblaze.com/"
npm run test:chromium
```

Copy `.env.example` to `.env` and set `BASE_URL`, `TEST_USERNAME`, and `TEST_PASSWORD` for local runs. The local `.env` file is git-ignored. Environment variables already supplied by Jenkins take precedence over values in `.env`.

If `TEST_USERNAME` and `TEST_PASSWORD` are not supplied, the tests automatically use a generated demo account. For stable reuse in CI, configure optional GitHub Actions secrets named `TEST_USERNAME` and `TEST_PASSWORD`; `BASE_URL` may also be supplied and defaults to the Demoblaze demo store.

## Jenkins

Run this pipeline on a Windows agent with Node.js 20 or newer. Add two **Secret text** credentials in Jenkins with IDs `TEST_USERNAME` and `TEST_PASSWORD`; the pipeline binds them only while running the tests. Do not put credentials in the `Jenkinsfile`.

The pipeline installs dependencies and Playwright browsers, runs all configured browser projects, then publishes and archives the Playwright report and test results. It sets `CI=true` to enable the CI worker and retry settings in `playwright.config.js`. The Jenkins HTML Publisher and Credentials Binding plugins must be installed.

## Coverage

- Signup or reuse of the configured account followed by login, plus invalid-login alerts
- Product category filtering and product detail information
- Add-to-cart, cart contents and total, and order checkout

## Structure

- `playwright.config.js` — browser projects, base URL, retries, and reports
- `tests/fixtures/test.js` — shared page-object and environment-based credential fixtures
- `tests/pages/` — page objects for account, catalog, product, and cart flows
- `tests/*.spec.js` — end-to-end specifications

The authentication tests use the configured account. They accept an already-existing account so the same credentials can be reused across local and Jenkins runs.
