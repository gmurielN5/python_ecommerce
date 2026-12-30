import { existsSync } from 'node:fs';
import { defineConfig } from '@playwright/test';

// Different ports from development, so both can run at the same time
const API_URL = 'http://localhost:8001';
const APP_URL = 'http://localhost:4174';
const BUILD_DIR = 'node_modules/.cache/e2e';

const venvPython = '.venv/bin/python';
const python = existsSync(`../server/${venvPython}`) ? venvPython : 'python';

export default defineConfig({
  testDir: 'e2e',
  forbidOnly: !!process.env.CI,
  // The tests share one server and database, so run them one at a time,
  // and allow for slow responses on a busy machine
  workers: 1,
  timeout: 60_000,
  expect: { timeout: 15_000 },
  use: {
    baseURL: APP_URL,
    trace: 'retain-on-failure',
    // Use the installed Chrome locally, and Playwright's Chromium in CI
    channel: process.env.CI ? undefined : 'chrome',
  },
  webServer: [
    {
      // Start from a new database on every run
      command: [
        'rm -f e2e.sqlite3',
        `${python} manage.py migrate`,
        `${python} manage.py loaddata e2e`,
        `${python} manage.py runserver --noreload 8001`,
      ].join(' && '),
      cwd: '../server',
      env: {
        DJANGO_SETTINGS_MODULE: 'backend.settings_local',
        PYTHONDONTWRITEBYTECODE: '1',
        SQLITE_FILE: 'e2e.sqlite3',
      },
      url: `${API_URL}/api/products/`,
    },
    {
      // Test the production build, because it can break when dev doesn't
      command: [
        `npx vite build --outDir ${BUILD_DIR}`,
        `npx vite preview --outDir ${BUILD_DIR} --host localhost --port 4174 --strictPort`,
      ].join(' && '),
      env: { VITE_API_URL: `${API_URL}/api` },
      url: APP_URL,
    },
  ],
});
