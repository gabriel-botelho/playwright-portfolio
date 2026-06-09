import { test, expect } from '../../fixtures';
import { loginTestData } from '../../utils/helpers';

/**
 * Suíte de testes: Autenticação (Login)
 *
 * Cobre os principais cenários de login/logout utilizando
 * o Page Object Pattern e fixtures customizados.
 */
test.describe('Autenticação — Login / Logout', () => {
  test.describe('Login com sucesso', () => {
    test('deve realizar login com credenciais válidas', async ({ loginPage }) => {
      await loginPage.login(
        loginTestData.valid.username,
        loginTestData.valid.password
      );

      await loginPage.assertLoginSuccess();
    });

    test('deve exibir botão de logout após login bem-sucedido', async ({ loginPage }) => {
      await loginPage.login(
        loginTestData.valid.username,
        loginTestData.valid.password
      );

      await expect(loginPage.logoutButton).toBeVisible();
    });

    test('deve realizar logout e retornar à tela de login', async ({ loginPage }) => {
      await loginPage.login(
        loginTestData.valid.username,
        loginTestData.valid.password
      );
      await loginPage.assertLoginSuccess();
      await loginPage.logout();

      // Após logout, o campo de usuário deve estar visível novamente
      await expect(loginPage.usernameInput).toBeVisible();
    });
  });

  test.describe('Login com falha', () => {
    test('deve exibir erro com senha incorreta', async ({ loginPage }) => {
      await loginPage.login(
        loginTestData.invalidPassword.username,
        loginTestData.invalidPassword.password
      );

      await loginPage.assertErrorMessage('Your password is invalid!');
    });

    test('deve exibir erro com usuário inválido', async ({ loginPage }) => {
      await loginPage.login(
        loginTestData.invalidUsername.username,
        loginTestData.invalidUsername.password
      );

      await loginPage.assertErrorMessage('Your username is invalid!');
    });

    test('deve exibir erro com credenciais em branco', async ({ loginPage }) => {
      await loginPage.login(
        loginTestData.empty.username,
        loginTestData.empty.password
      );

      await loginPage.assertErrorMessage('Your username is invalid!');
    });
  });

  test.describe('Interface da tela de login', () => {
    test('deve exibir todos os campos obrigatórios', async ({ loginPage }) => {
      await expect(loginPage.usernameInput).toBeVisible();
      await expect(loginPage.passwordInput).toBeVisible();
      await expect(loginPage.loginButton).toBeVisible();
    });

    test('campo de senha deve ser do tipo password (ocultar texto)', async ({ loginPage }) => {
      await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
    });

    test('deve ter o título correto', async ({ loginPage }) => {
      const title = await loginPage.getTitle();
      expect(title).toContain('Test Login');
    });
  });
});
