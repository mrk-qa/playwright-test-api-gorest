# Testes Automatizados de API com Playwright 🤖

Projeto desenvolvido para automatizar testes de API REST testando a API pública [Go REST](https://gorest.co.in) utilizando Playwright.

<h4>🔧 Ferramentas:</h4>

- [x] VScode IDE
- [x] Playwright
- [x] Node.js
- [x] Fixtures para dados de teste
- [x] Service Pattern

***

## 📋 Estrutura do Projeto

```
├── fixtures/          # Dados de teste e geração de dados
│   └── userData.js
├── services/          # Serviços de API (abstraem as chamadas HTTP)
│   └── userService.js
├── tests/             # Testes automatizados
│   └── users.spec.js
├── playwright.config.js
└── package.json
```

***

## 🧪 Resumo dos Testes

Abordando todos os métodos CRUD (Create, Read, Update e Delete) na API GoRest:

### Métodos de Requisição Testados:

- **POST** - Create
  - `createUser()` - Criar novo usuário (executado em `beforeAll`)

- **GET** - Read
  - `getUser()` - Buscar usuário por ID

- **PUT** - Update
  - `updateUser()` - Atualizar dados do usuário

- **DELETE** - Delete
  - `deleteUser()` - Remover usuário

### Estrutura dos Testes

- **Fixtures** (`userData.js`): Geração dinâmica de dados de teste com timestamps para garantir unicidade
- **Service** (`userService.js`): Abstração das chamadas HTTP para a API GoRest
- **Testes** (`users.spec.js`): Suite CRUD completa com verificações de status HTTP e validação de dados

### Fluxo de Execução

1. Hook `beforeAll`: Cria um usuário e armazena o ID
2. `GET - Buscar usuário`: Valida se o usuário foi criado corretamente
3. `PUT - Atualizar usuário`: Atualiza dados do usuário e valida a resposta
4. `DELETE - Remover usuário`: Remove o usuário da API

***

## 🚀 Como Executar

```bash
# Instalar dependências
npm install

# Executar todos os testes
npm test

# Executar com interface visual
npm test -- --ui

# Gerar relatório
npm test -- --reporter=html
```

***

### 🤝 Contribuindo

Este repositório foi criado para compartilhar conhecimentos sobre testes automatizados de API com Playwright. Se este projeto te ajudou, considere:

⭐️  Dar uma estrela no projeto

🐛 Relatar issues encontradas

📝 Sugerir melhorias

-----------------------------------------------
Desenvolvido por [mrk-qa](https://www.linkedin.com/in/mrk-silva/)