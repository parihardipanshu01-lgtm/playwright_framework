const { test, expect } = require('@playwright/test');

test('DEMO ONLY: shows a failed assertion in the report', async () => {
  expect('STORE').toBe('DEMO EXPECTATION - intentionally incorrect');
});
