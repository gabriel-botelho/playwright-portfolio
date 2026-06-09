import { test, expect } from '@playwright/test';

/**
 * Suíte de testes: API Testing com Playwright
 *
 * Demonstra o uso do APIRequestContext do Playwright
 * para validar endpoints REST sem abrir o navegador.
 * Usa a JSONPlaceholder API (fake REST API pública).
 */

//Testing
test.describe('API Testing — JSONPlaceholder', () => {
  const BASE = 'https://jsonplaceholder.typicode.com';

  test.describe('GET — Leitura de recursos', () => {
    test('deve retornar lista de posts (status 200)', async ({ request }) => {
      const response = await request.get(`${BASE}/posts`);

      expect(response.status()).toBe(200);

      const posts = await response.json();
      expect(Array.isArray(posts)).toBeTruthy();
      expect(posts.length).toBeGreaterThan(0);
    });

    test('deve retornar um post específico pelo ID', async ({ request }) => {
      const response = await request.get(`${BASE}/posts/1`);

      expect(response.status()).toBe(200);

      const post = await response.json();
      expect(post).toMatchObject({
        id: 1,
        userId: expect.any(Number),
        title: expect.any(String),
        body: expect.any(String),
      });
    });

    test('deve retornar 404 para post inexistente', async ({ request }) => {
      const response = await request.get(`${BASE}/posts/99999`);

      expect(response.status()).toBe(404);
    });

    test('deve retornar lista de comentários de um post', async ({ request }) => {
      const response = await request.get(`${BASE}/posts/1/comments`);

      expect(response.status()).toBe(200);

      const comments = await response.json();
      expect(Array.isArray(comments)).toBeTruthy();
      comments.forEach((c: { postId: number }) => {
        expect(c.postId).toBe(1);
      });
    });
  });

  test.describe('POST — Criação de recursos', () => {
    test('deve criar um novo post', async ({ request }) => {
      const novoPost = {
        title: 'Teste Playwright API',
        body: 'Conteúdo criado via automação',
        userId: 1,
      };

      const response = await request.post(`${BASE}/posts`, {
        data: novoPost,
      });

      expect(response.status()).toBe(201);

      const criado = await response.json();
      expect(criado.title).toBe(novoPost.title);
      expect(criado.body).toBe(novoPost.body);
      expect(criado.id).toBeDefined();
    });
  });

  test.describe('PUT — Atualização completa', () => {
    test('deve atualizar um post existente', async ({ request }) => {
      const atualizado = {
        id: 1,
        title: 'Título Atualizado',
        body: 'Corpo atualizado',
        userId: 1,
      };

      const response = await request.put(`${BASE}/posts/1`, {
        data: atualizado,
      });

      expect(response.status()).toBe(200);

      const resultado = await response.json();
      expect(resultado.title).toBe(atualizado.title);
    });
  });

  test.describe('PATCH — Atualização parcial', () => {
    test('deve atualizar apenas o título de um post', async ({ request }) => {
      const response = await request.patch(`${BASE}/posts/1`, {
        data: { title: 'Apenas o título mudou' },
      });

      expect(response.status()).toBe(200);

      const resultado = await response.json();
      expect(resultado.title).toBe('Apenas o título mudou');
    });
  });

  test.describe('DELETE — Remoção de recursos', () => {
    test('deve deletar um post e receber resposta vazia', async ({ request }) => {
      const response = await request.delete(`${BASE}/posts/1`);

      // JSONPlaceholder retorna 200 com body vazio para DELETE
      expect(response.status()).toBe(200);
    });
  });

  test.describe('Validações de Headers e Content-Type', () => {
    test('resposta deve ter Content-Type application/json', async ({ request }) => {
      const response = await request.get(`${BASE}/users/1`);

      const contentType = response.headers()['content-type'];
      expect(contentType).toContain('application/json');
    });

    test('deve retornar usuário com campos obrigatórios', async ({ request }) => {
      const response = await request.get(`${BASE}/users/1`);
      const user = await response.json();

      expect(user).toMatchObject({
        id: expect.any(Number),
        name: expect.any(String),
        username: expect.any(String),
        email: expect.any(String),
      });
    });
  });
});
