import { Page, Locator } from '@playwright/test';

/**
 * Classe base para todos os Page Objects.
 * Centraliza comportamentos reutilizáveis e utilitários de página.
 */
export abstract class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navega para a URL da página (implementado por cada Page Object filho)
   */
  abstract goto(): Promise<void>;

  /**
   * Aguarda o carregamento completo da página
   */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Retorna o título da página atual
   */
  async getTitle(): Promise<string> {
    return this.page.title();
  }

  /**
   * Retorna a URL atual
   */
  getCurrentUrl(): string {
    return this.page.url();
  }

  /**
   * Tira um screenshot com nome descritivo
   */
  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({
      path: `reports/screenshots/${name}-${Date.now()}.png`,
      fullPage: true,
    });
  }

  /**
   * Aguarda um elemento ser visível e clica nele
   */
  async clickWhenVisible(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.click();
  }

  /**
   * Preenche um campo após limpá-lo
   */
  async fillField(locator: Locator, value: string): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.clear();
    await locator.fill(value);
  }
}
