import { test as base } from '@playwright/test';
import { LoginPage } from '../tests/pages/LoginPage';
import { WikipediaSearchPage } from '../tests/pages/WikipediaSearchPage';
import { TodoPage } from '../tests/pages/TodoPage';

/**
 * Fixtures customizados do projeto.
 *
 * Ao invés de instanciar Pages manualmente em cada teste,
 * os fixtures injetam instâncias prontas via parâmetros de teste.
 * Isso é considerado a melhor prática no Playwright.
 */
type CustomFixtures = {
  loginPage: LoginPage;
  searchPage: WikipediaSearchPage;
  todoPage: TodoPage;
};

export const test = base.extend<CustomFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await use(loginPage);
  },

  searchPage: async ({ page }, use) => {
    const searchPage = new WikipediaSearchPage(page);
    await searchPage.goto();
    await use(searchPage);
  },

  todoPage: async ({ page }, use) => {
    const todoPage = new TodoPage(page);
    await todoPage.goto();
    await use(todoPage);
  },
});

// Re-exporta o expect nativo para uso nos testes
export { expect } from '@playwright/test';
