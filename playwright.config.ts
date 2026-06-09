import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config();

/**
 * Configuração principal do Playwright.
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  // Diretório onde os testes estão localizados
  testDir: './tests',

  // Timeout global por teste (30 segundos)
  timeout: 30_000,

  // Timeout para asserções (expect)
  expect: {
    timeout: 5_000,
  },

  // Executa testes em paralelo
  fullyParallel: true,

  // Falha o build se deixar test.only no código em CI
  forbidOnly: !!process.env.CI,

  // Retry automático em caso de falha (2x no CI, 0 localmente)
  retries: process.env.CI ? 2 : 0,

  // Número de workers paralelos
  workers: process.env.CI ? 1 : undefined,

  // Reporters de saída
  reporter: [
    ['html', { outputFolder: 'reports/html', open: 'never' }],
    ['json', { outputFile: 'reports/results.json' }],
    ['list'],
  ],

  // Configurações globais compartilhadas entre todos os projetos
  use: {
    // URL base para chamadas como page.goto('/')
    baseURL: process.env.BASE_URL || 'https://practicetestautomation.com',

    // Captura screenshot apenas em caso de falha
    screenshot: 'only-on-failure',

    // Grava vídeo apenas em caso de falha
    video: 'retain-on-failure',

    // Captura trace em caso de retry
    trace: 'on-first-retry',

    // Headless por padrão
    headless: true,
  },

  // Projetos — cada um representa um browser/device
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'mobile-safari',
      use: { ...devices['iPhone 13'] },
    },
  ],
});
