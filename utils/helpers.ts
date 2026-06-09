/**
 * Utilitários genéricos de apoio aos testes.
 * Funções puras sem dependência de instância de página.
 */

/**
 * Aguarda um número de milissegundos.
 * Use com moderação — prefira waitFor do Playwright.
 */
export const sleep = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Retorna um elemento aleatório de um array
 */
export const randomFrom = <T>(items: T[]): T =>
  items[Math.floor(Math.random() * items.length)];

/**
 * Gera uma string aleatória com prefixo opcional
 */
export const randomString = (length = 8, prefix = ''): string => {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  const random = Array.from({ length }, () =>
    chars[Math.floor(Math.random() * chars.length)]
  ).join('');
  return prefix ? `${prefix}_${random}` : random;
};

/**
 * Formata uma data para uso em nomes de arquivo/log
 */
export const formatDate = (date = new Date()): string =>
  date.toISOString().replace(/[:.]/g, '-').slice(0, 19);

/**
 * Verifica se uma string é uma URL válida
 */
export const isValidUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

/**
 * Dados de teste para o módulo de login
 */
export const loginTestData = {
  valid: {
    username: process.env.TEST_USERNAME ?? 'student',
    password: process.env.TEST_PASSWORD ?? 'Password123',
  },
  invalidPassword: {
    username: 'student',
    password: 'wrongpassword',
  },
  invalidUsername: {
    username: 'wronguser',
    password: 'Password123',
  },
  empty: {
    username: '',
    password: '',
  },
};

/**
 * Termos de pesquisa para os testes de busca
 */
export const searchTerms = {
  valid: ['Playwright', 'TypeScript', 'Automação de testes', 'Brasil'],
  withResults: 'JavaScript',
  singleChar: 'a',
};
