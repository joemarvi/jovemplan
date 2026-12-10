import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: { baseURL: 'http://localhost:4200' },
  webServer: [
    {
      command: 'npm --prefix ../backend start',
      env: {
        NODE_ENV: 'test',
        HOST: '127.0.0.1',
        PORT: '3000',
        APP_URL: 'http://localhost:4200',
      },
      url: 'http://127.0.0.1:3000/api/v1/ready',
    },
    { command: 'npm start', url: 'http://localhost:4200', timeout: 60_000 },
  ],
});
