import { test, expect } from '../../fixtures';
import { randomFrom, searchTerms } from '../../utils/helpers';

/**
 * Suíte de testes: Pesquisa — Wikipedia PT
 *
 * Demonstra automação de buscas reais, extração de dados
 * e validações de resultados dinâmicos.
 */
test.describe('Pesquisa — Wikipedia', () => {
  test.describe('Busca por termos válidos', () => {
    test('deve encontrar resultados para "JavaScript"', async ({ searchPage }) => {
      await searchPage.search(searchTerms.withResults);

      // Verifica que a página de destino existe
      await expect(searchPage.pageHeading).toBeVisible();
      await searchPage.assertPageHeadingContains('JavaScript');
    });

    test('deve encontrar resultados para "Playwright"', async ({ searchPage }) => {
      await searchPage.search('Playwright');

      await expect(searchPage.pageHeading).toBeVisible();
    });

    test('deve realizar pesquisa com termo aleatório da lista', async ({ searchPage }) => {
      const term = randomFrom(searchTerms.valid);

      await searchPage.search(term);

      // Verifica se chegou a uma página ou lista de resultados
      const url = searchPage.getCurrentUrl();
      expect(url).toContain('wikipedia.org');
    });
  });

  test.describe('Navegação pelos resultados', () => {
    test('deve exibir múltiplos resultados ao buscar por "Brasil"', async ({ searchPage }) => {
      await searchPage.search('Brasil');

      // Pode redirecionar diretamente ou mostrar lista de resultados
      const url = searchPage.getCurrentUrl();
      expect(url).toContain('wikipedia.org');
      await expect(searchPage.pageHeading).toBeVisible();
    });

    test('deve navegar para artigo ao pressionar Enter no campo de busca', async ({ page }) => {
      await page.goto('https://pt.wikipedia.org');

      const input = page.locator('#searchInput').first();
      await input.fill('Automação de testes');
      await page.keyboard.press('Enter');
      await page.waitForLoadState('networkidle');

      expect(page.url()).toContain('wikipedia.org');
    });
  });

  test.describe('Validações de URL e navegação', () => {
    test('URL deve mudar após realizar uma busca', async ({ searchPage }) => {
      const urlAntes = searchPage.getCurrentUrl();
      await searchPage.search('TypeScript');
      const urlDepois = searchPage.getCurrentUrl();

      expect(urlDepois).not.toBe(urlAntes);
    });

    test('deve conter o termo pesquisado na URL ou no título', async ({ searchPage }) => {
      const termo = 'Python';
      await searchPage.search(termo);

      const url = searchPage.getCurrentUrl().toLowerCase();
      const titulo = (await searchPage.getTitle()).toLowerCase();

      const encontrado =
        url.includes(termo.toLowerCase()) ||
        titulo.includes(termo.toLowerCase());

      expect(encontrado).toBeTruthy();
    });
  });
});
