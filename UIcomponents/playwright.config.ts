import { defineConfig, devices } from '@playwright/test';
import type { TestOptions } from './test-options';
import { off } from 'process';

require('dotenv').config();

export default defineConfig<TestOptions>({
  timeout: 40000,
  globalTimeout:60000,
  expect:{
    timeout:2000
  },
  retries: 1,
  reporter: 'html',

  use: {
    baseURL: process.env.DEV==='1' ? 'http://localhost:4200/' :  process.env.DEV==='1' ? 'http://localhost:4202/': 'http://localhost:4201/',
    globalQaUrl: 'https://www.globalsqa.com/demo-site/draganddrop/',
    trace: 'on-first-retry',
    video:{
      mode:'off',
      size:{ width:1920 ,height: 1080}
    },    
  },

  projects: [
    {
      name: 'dev',
      use: { ...devices['Desktop Chrome'],
        baseURL: 'http://localhost:4200/'
      },
    },

    {
      name: 'staging',
      use: { ...devices['Desktop Chrome'], 
        baseURL: 'http://localhost:4202/'
      },
    },

    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    }
  ],
  webServer: {
    command: 'npm start',
    url: 'http://localhost:4200/'
  }
});
