// @ts-check
const { defineConfig } = require('@playwright/test');
const baseConfig = require('./playwright.config');

module.exports = defineConfig({
  ...baseConfig,
  testDir: './demos',
  testMatch: 'intentional-failure.spec.js',
  fullyParallel: false,
  retries: 0,
  workers: 1,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'demo-playwright-report', open: 'never' }],
  ],
  projects: [baseConfig.projects.find((project) => project.name === 'chromium')],
});
