import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object para a página de Login.
 * Site: https://practicetestautomation.com/practice-test-login/
 *
 * Encapsula todos os seletores e ações relacionadas ao login,
 * mantendo os testes limpos e fáceis de manter.
 */
export class LoginPage extends BasePage {
  // Locators — definidos como propriedades readonly para reuso
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly successMessage: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton   = page.locator('#submit');
    this.errorMessage  = page.locator('#error');
    this.successMessage = page.locator('.post-title');
    this.logoutButton  = page.locator('.wp-block-button__link');
  }

  /**
   * Navega para a página de login
   */
  async goto(): Promise<void> {
    await this.page.goto('/practice-test-login/');
    await this.waitForPageLoad();
  }

  /**
   * Executa o fluxo completo de login
   */
  async login(username: string, password: string): Promise<void> {
    await this.fillField(this.usernameInput, username);
    await this.fillField(this.passwordInput, password);
    await this.clickWhenVisible(this.loginButton);
  }

  /**
   * Verifica se o login foi bem-sucedido
   */
  async assertLoginSuccess(): Promise<void> {
    await expect(this.successMessage).toBeVisible();
    await expect(this.successMessage).toHaveText('Logged In Successfully');
    await expect(this.logoutButton).toBeVisible();
  }

  /**
   * Verifica a mensagem de erro exibida
   */
  async assertErrorMessage(expectedText: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(expectedText);
  }

  /**
   * Realiza logout
   */
  async logout(): Promise<void> {
    await this.clickWhenVisible(this.logoutButton);
    await this.waitForPageLoad();
  }
}
