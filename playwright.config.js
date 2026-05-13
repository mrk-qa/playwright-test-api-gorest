import { defineConfig } from '@playwright/test';
require('dotenv').config();

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  reporter: 'html',
  use: {
    baseURL: process.env.BASE_URL,
    extraHTTPHeaders: {
      'Authorization': `Bearer ${process.env.TOKEN}`,
      'Content-Type': 'application/json'
    },
    trace: 'on-first-retry'
  }
});