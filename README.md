# 🎭 Playwright Portfolio

Projeto demonstrativo de automação de testes end-to-end utilizando **Playwright** com **TypeScript**, seguindo as melhores práticas da indústria.

---

## 📁 Estrutura do Projeto

```
playwright-portfolio/
├── fixtures/
│   └── index.ts              # Fixtures customizados (injeção de dependência)
├── tests/
│   ├── pages/                # Page Objects
│   │   ├── BasePage.ts       # Classe base com utilitários reutilizáveis
│   │   ├── LoginPage.ts      # Page Object da tela de login
│   │   ├── WikipediaSearchPage.ts  # Page Object da pesquisa
│   │   └── TodoPage.ts       # Page Object da lista de tarefas
│   └── e2e/                  # Suítes de testes
│       ├── login.spec.ts     # Testes de autenticação
│       ├── search.spec.ts    # Testes de pesquisa
│       ├── todo.spec.ts      # Testes de lista de tarefas
│       └── api.spec.ts       # Testes de API REST
├── utils/
│   └── helpers.ts            # Utilitários e dados de teste
├── reports/                  # Relatórios gerados (git-ignored)
├── .env.example              # Exemplo de variáveis de ambiente
├── playwright.config.ts      # Configuração principal do Playwright
├── tsconfig.json             # Configuração do TypeScript
└── package.json
```

---

## ✅ Boas Práticas Aplicadas

| Prática | Descrição |
|--------|-----------|
| **Page Object Model** | Cada página tem sua própria classe com seletores e ações encapsulados |
| **Base Page** | Classe abstrata com comportamentos reutilizáveis (waitFor, fill, screenshot) |
| **Custom Fixtures** | Injeção de dependência via `test.extend` — testes sem boilerplate |
| **Locators robustos** | Uso de `page.locator()` com seletores semânticos e acessíveis |
| **Assertions explícitas** | `expect` com mensagens de timeout adequadas |
| **Dados de teste separados** | Centralizado em `utils/helpers.ts`, fora dos specs |
| **Variáveis de ambiente** | Credenciais via `.env`, nunca hardcoded |
| **Multi-browser** | Chromium, Firefox, WebKit e dispositivos móveis |
| **Relatórios** | HTML report + JSON para integração com CI/CD |
| **Screenshots/Vídeo** | Captura automática apenas em falhas |
| **Retry automático** | Reexecução em CI para evitar flakiness |
| **API Testing** | Testes de API sem abrir o browser com `request` |

---

## 🚀 Como Executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) >= 18
- npm

### Instalação

```bash
# Clonar o repositório
git clone https://github.com/seu-usuario/playwright-portfolio.git
cd playwright-portfolio

# Instalar dependências
npm install

# Instalar os browsers do Playwright
npx playwright install
```

### Configuração

```bash
# Copiar e editar as variáveis de ambiente
cp .env.example .env
```

### Executar os Testes

```bash
# Todos os testes (headless, todos os browsers)
npm test

# Modo visual (abre o browser)
npm run test:headed

# Interface gráfica do Playwright
npm run test:ui

# Modo debug (passo a passo)
npm run test:debug

# Suíte específica
npm run test:login
npm run test:search
npm run test:todo
npm run test:api

# Ver relatório HTML
npm run test:report
```

---

## 📋 Suítes de Testes

### 🔐 Login (`login.spec.ts`)
Testa autenticação no site [Practice Test Automation](https://practicetestautomation.com):
- Login com credenciais válidas
- Logout e retorno à tela inicial
- Mensagens de erro para credenciais inválidas
- Validações de interface (campos visíveis, tipo password)

### 🔍 Pesquisa (`search.spec.ts`)
Automação de busca no [Wikipedia PT](https://pt.wikipedia.org):
- Busca por termos válidos e verificação dos resultados
- Pesquisa com termos aleatórios
- Validação de URL após navegação
- Verificação de títulos de artigos

### ✅ Todo (`todo.spec.ts`)
Testes no [TodoMVC React](https://todomvc.com/examples/react/dist/):
- Criação, edição e remoção de tarefas
- Marcação como concluída (individual e em lote)
- Filtros (Ativas / Concluídas)
- Contador de itens pendentes

### 🌐 API (`api.spec.ts`)
Testes de API REST contra [JSONPlaceholder](https://jsonplaceholder.typicode.com):
- GET, POST, PUT, PATCH, DELETE
- Validação de status codes
- Validação de schema de resposta
- Verificação de headers

---

## 🏗️ Arquitetura

```
Teste (spec)
    │
    ▼
Fixture (injeção de dependência)
    │
    ▼
Page Object (ações + seletores)
    │
    ├── BasePage (comportamentos reutilizáveis)
    └── Playwright API (browser / request)
```

---

## 📊 Relatórios

Após a execução, os relatórios ficam em:

- `reports/html/index.html` — Relatório visual interativo
- `reports/results.json` — JSON para integração com CI/CD

```bash
npm run test:report
```

---

## 🔧 CI/CD

O projeto está pronto para rodar em pipelines CI. Exemplo para GitHub Actions:

```yaml
name: Playwright Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm test
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: playwright-report
          path: reports/html/
```

---

## 🛠️ Tecnologias

- [Playwright](https://playwright.dev/) — Framework de automação
- [TypeScript](https://www.typescriptlang.org/) — Tipagem estática
- [Node.js](https://nodejs.org/) — Runtime

---

## 👨‍💻 Autor

Desenvolvido como projeto demonstrativo para portfólio pessoal, aplicando boas práticas de automação de testes com Playwright.
