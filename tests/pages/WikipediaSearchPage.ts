import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object para automação de pesquisa no Wikipedia.
 * Demonstra interação com campo de busca, navegação e extração de dados.
 */
export class WikipediaSearchPage extends BasePage {
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly firstResult: Locator;
  readonly pageHeading: Locator;
  readonly searchResults: Locator;
  readonly noResultsMessage: Locator;
  readonly searchSuggestions: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput       = page.locator('#searchInput, input[name="search"]').first();
    this.searchButton      = page.locator('button[type="submit"]').first();
    this.firstResult       = page.locator('.mw-search-result-heading a').first();
    this.pageHeading       = page.locator('#firstHeading');
    this.searchResults     = page.locator('.mw-search-results .mw-search-result');
    this.noResultsMessage  = page.locator('.mw-search-nonefound');
    this.searchSuggestions = page.locator('.suggestions-result');
  }

  async goto(): Promise<void> {
    await this.page.goto('https://pt.wikipedia.org/wiki/Wikip%C3%A9dia:P%C3%A1gina_principal');
    await this.waitForPageLoad();
  }

  /**
   * Realiza uma pesquisa e aguarda os resultados
   */
  async search(term: string): Promise<void> {
    await this.fillField(this.searchInput, term);
    await this.page.keyboard.press('Enter');
    await this.waitForPageLoad();
  }

  /**
   * Clica no primeiro resultado da busca
   */
  async clickFirstResult(): Promise<void> {
    await this.clickWhenVisible(this.firstResult);
    await this.waitForPageLoad();
  }

  /**
   * Verifica se a página de destino contém o texto esperado no título
   */
  async assertPageHeadingContains(text: string): Promise<void> {
    await expect(this.pageHeading).toBeVisible();
    await expect(this.pageHeading).toContainText(text, { ignoreCase: true });
  }

  /**
   * Conta e retorna o número de resultados encontrados
   */
  async getResultsCount(): Promise<number> {
    return this.searchResults.count();
  }

  /**
   * Verifica se há resultados visíveis
   */
  async assertHasResults(): Promise<void> {
    const count = await this.getResultsCount();
    expect(count).toBeGreaterThan(0);
  }

  /**
   * Extrai os títulos dos N primeiros resultados
   */
  async getFirstNResultTitles(n: number): Promise<string[]> {
    const results = this.page.locator('.mw-search-result-heading a');
    const titles: string[] = [];
    const count = Math.min(await results.count(), n);
    for (let i = 0; i < count; i++) {
      const title = await results.nth(i).textContent();
      if (title) titles.push(title.trim());
    }
    return titles;
  }
}
