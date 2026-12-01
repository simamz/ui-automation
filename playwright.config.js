const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  testIdAttribute: 'data-test',
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],
  use: {
    browserName: 'chromium',
    baseURL: process.env.BASE_URL || 'https://practicesoftwaretesting.com',
    trace: 'retain-on-failure',
  },
});
