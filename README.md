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

You can also copy `.env.example` to `.env` and set `BASE_URL` there. The local `.env` file is git-ignored.

## Coverage

- Unique-account signup followed by login, plus an invalid-login alert
- Product category filtering and product detail information
- Add-to-cart, cart contents and total, and order checkout

## Structure

- `playwright.config.js` — browser projects, base URL, retries, and reports
- `tests/fixtures/test.js` — shared page-object and unique-credential fixtures
- `tests/pages/` — page objects for account, catalog, product, and cart flows
- `tests/*.spec.js` — end-to-end specifications

Signup creates a new account on the shared public demo site each time. Credentials are generated per test and are not saved to disk.
