import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object para o TodoMVC (https://todomvc.com/examples/react/dist/)
 * Demonstra interação com listas dinâmicas, drag, filtros e estado da UI.
 */
export class TodoPage extends BasePage {
  readonly newTodoInput: Locator;
  readonly todoList: Locator;
  readonly todoCount: Locator;
  readonly clearCompletedButton: Locator;
  readonly filterAll: Locator;
  readonly filterActive: Locator;
  readonly filterCompleted: Locator;
  readonly toggleAllCheckbox: Locator;

  constructor(page: Page) {
    super(page);
    this.newTodoInput       = page.locator('.new-todo');
    this.todoList           = page.locator('.todo-list li');
    this.todoCount          = page.locator('.todo-count');
    this.clearCompletedButton = page.locator('.clear-completed');
    this.filterAll          = page.locator('a[href="#/"]');
    this.filterActive       = page.locator('a[href="#/active"]');
    this.filterCompleted    = page.locator('a[href="#/completed"]');
    this.toggleAllCheckbox  = page.locator('.toggle-all');
  }

  async goto(): Promise<void> {
    await this.page.goto('https://todomvc.com/examples/react/dist/');
    await this.waitForPageLoad();
  }

  /**
   * Adiciona um novo item à lista
   */
  async addTodo(text: string): Promise<void> {
    await this.newTodoInput.click();
    await this.newTodoInput.fill(text);
    await this.page.keyboard.press('Enter');
  }

  /**
   * Adiciona múltiplos itens de uma vez
   */
  async addMultipleTodos(items: string[]): Promise<void> {
    for (const item of items) {
      await this.addTodo(item);
    }
  }

  /**
   * Marca um item como concluído pelo índice (0-based)
   */
  async completeTodoAt(index: number): Promise<void> {
    const checkbox = this.todoList.nth(index).locator('.toggle');
    await checkbox.click();
  }

  /**
   * Edita um todo existente pelo índice
   */
  async editTodoAt(index: number, newText: string): Promise<void> {
    const item = this.todoList.nth(index).locator('label');
    await item.dblclick();
    const editInput = this.todoList.nth(index).locator('.edit');
    await editInput.clear();
    await editInput.fill(newText);
    await this.page.keyboard.press('Enter');
  }

  /**
   * Remove um todo pelo índice via botão de destroy
   */
  async deleteTodoAt(index: number): Promise<void> {
    const item = this.todoList.nth(index);
    await item.hover();
    await item.locator('.destroy').click();
  }

  /**
   * Verifica a contagem de itens ativos
   */
  async assertActiveCount(expected: number): Promise<void> {
    await expect(this.todoCount).toContainText(`${expected}`);
  }

  /**
   * Verifica o total de itens na lista atual
   */
  async assertListLength(expected: number): Promise<void> {
    await expect(this.todoList).toHaveCount(expected);
  }

  /**
   * Verifica se um item existe com o texto fornecido
   */
  async assertTodoExists(text: string): Promise<void> {
    await expect(this.todoList.filter({ hasText: text })).toBeVisible();
  }

  /**
   * Aplica o filtro "Ativas"
   */
  async filterByActive(): Promise<void> {
    await this.filterActive.click();
  }

  /**
   * Aplica o filtro "Concluídas"
   */
  async filterByCompleted(): Promise<void> {
    await this.filterCompleted.click();
  }

  /**
   * Marca todos os itens como concluídos
   */
  async toggleAll(): Promise<void> {
    await this.toggleAllCheckbox.click();
  }

  /**
   * Limpa todos os itens concluídos
   */
  async clearCompleted(): Promise<void> {
    await this.clearCompletedButton.click();
  }
}
