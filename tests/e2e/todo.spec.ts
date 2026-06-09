import { test, expect } from '../../fixtures';
import { randomString } from '../../utils/helpers';

/**
 * Suíte de testes: Lista de Tarefas (TodoMVC)
 *
 * Demonstra manipulação de listas dinâmicas, edição inline,
 * filtros de estado e interações mais complexas da UI.
 */
test.describe('Lista de Tarefas — TodoMVC React', () => {
  test.describe('Criação de tarefas', () => {
    test('deve adicionar uma nova tarefa', async ({ todoPage }) => {
      const tarefa = randomString(6, 'Tarefa');
      await todoPage.addTodo(tarefa);

      await todoPage.assertTodoExists(tarefa);
      await todoPage.assertListLength(1);
    });

    test('deve adicionar múltiplas tarefas', async ({ todoPage }) => {
      const tarefas = ['Comprar leite', 'Estudar Playwright', 'Fazer exercícios'];
      await todoPage.addMultipleTodos(tarefas);

      await todoPage.assertListLength(3);
      for (const t of tarefas) {
        await todoPage.assertTodoExists(t);
      }
    });

    test('não deve adicionar tarefa vazia', async ({ todoPage }) => {
      await todoPage.newTodoInput.fill('');
      await todoPage.page.keyboard.press('Enter');

      await todoPage.assertListLength(0);
    });
  });

  test.describe('Conclusão de tarefas', () => {
    test('deve marcar uma tarefa como concluída', async ({ todoPage }) => {
      await todoPage.addTodo('Ler documentação');
      await todoPage.completeTodoAt(0);

      const item = todoPage.todoList.nth(0);
      await expect(item).toHaveClass(/completed/);
    });

    test('contador deve decrementar ao concluir uma tarefa', async ({ todoPage }) => {
      await todoPage.addMultipleTodos(['Tarefa A', 'Tarefa B', 'Tarefa C']);
      await todoPage.assertActiveCount(3);

      await todoPage.completeTodoAt(0);
      await todoPage.assertActiveCount(2);
    });

    test('deve marcar todas as tarefas de uma vez', async ({ todoPage }) => {
      await todoPage.addMultipleTodos(['T1', 'T2', 'T3']);
      await todoPage.toggleAll();

      // Todas devem ter a classe 'completed'
      const count = await todoPage.todoList.count();
      for (let i = 0; i < count; i++) {
        await expect(todoPage.todoList.nth(i)).toHaveClass(/completed/);
      }
    });
  });

  test.describe('Edição de tarefas', () => {
    test('deve editar o texto de uma tarefa com duplo clique', async ({ todoPage }) => {
      await todoPage.addTodo('Texto original');
      await todoPage.editTodoAt(0, 'Texto editado');

      await todoPage.assertTodoExists('Texto editado');
    });
  });

  test.describe('Remoção de tarefas', () => {
    test('deve remover uma tarefa específica', async ({ todoPage }) => {
      await todoPage.addMultipleTodos(['Manter', 'Remover']);
      await todoPage.deleteTodoAt(1);

      await todoPage.assertListLength(1);
      await todoPage.assertTodoExists('Manter');
    });

    test('deve limpar tarefas concluídas', async ({ todoPage }) => {
      await todoPage.addMultipleTodos(['Ativa', 'Concluída']);
      await todoPage.completeTodoAt(1);
      await todoPage.clearCompleted();

      await todoPage.assertListLength(1);
      await todoPage.assertTodoExists('Ativa');
    });
  });

  test.describe('Filtros', () => {
    test('filtro "Ativas" deve exibir apenas tarefas pendentes', async ({ todoPage }) => {
      await todoPage.addMultipleTodos(['Pendente', 'Feita']);
      await todoPage.completeTodoAt(1);
      await todoPage.filterByActive();

      await todoPage.assertListLength(1);
      await todoPage.assertTodoExists('Pendente');
    });

    test('filtro "Concluídas" deve exibir apenas tarefas feitas', async ({ todoPage }) => {
      await todoPage.addMultipleTodos(['Pendente', 'Feita']);
      await todoPage.completeTodoAt(1);
      await todoPage.filterByCompleted();

      await todoPage.assertListLength(1);
      await todoPage.assertTodoExists('Feita');
    });
  });
});
