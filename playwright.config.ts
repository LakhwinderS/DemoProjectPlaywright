import { defineConfig } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

const testDir = defineBddConfig({
  features: 'features/*.feature',
  steps: 'steps/*.steps.ts',
});

export default defineConfig({
  testDir,
  reporter: 'html',
   use: {
    headless: false,
     baseURL: 'https://www.saucedemo.com',
    // ...any other Playwright options
  },
});
