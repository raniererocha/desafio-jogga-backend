# API de Gerenciamento de Leads

Este é o backend de um sistema de gerenciamento de leads, construído com **NestJS**, **Prisma** e **TypeScript**. A API permite criar, listar e gerenciar o status de leads, além de fornecer alguns insights sobre a base de dados.

---

## 🏗️ Arquitetura

O projeto segue princípios da **Clean Architecture**, separando responsabilidades em camadas distintas para promover um código desacoplado, testável e de fácil manutenção.

### Camada de Domínio/Aplicação (`src/app`)
- **Entities:** Representam os objetos de negócio (ex: `LeadEntity`). São classes puras sem dependências de frameworks.
- **Use Cases:** Orquestram o fluxo de funcionalidades específicas (ex: `CreateLeadCase`). Encapsulam a lógica de negócio e dependem de abstrações (interfaces).
- **Repositories (Interfaces):** Definem contratos para persistência de dados (ex: `ILeadRepository`). A aplicação depende dessas abstrações.

### Camada de Infraestrutura (`src/infra`)
- **Prisma:** Implementação do banco de dados usando o ORM Prisma.
- **Repositories (Implementações):** Ex: `PrismaLeadRepository`, implementa as interfaces da aplicação e interage com o Prisma.
- **Transformers:** Convertem modelos do Prisma para entidades da aplicação e vice-versa.

### Camada de Apresentação (Controllers)
- **Controllers do NestJS** (`src/app/modules/leads/controller`): Recebem requisições HTTP, validam dados (DTOs) e invocam os Use Cases apropriados.

> O **Módulo de Injeção de Dependência** do NestJS conecta as camadas, injetando implementações concretas onde as abstrações são necessárias.

---

## 📁 Estrutura de Pastas

```plaintext
/src/
├── app/
│   └── modules/
│       └── leads/
│           ├── controller/   # Endpoints HTTP
│           ├── dto/          # Data Transfer Objects (validação)
│           ├── entity/       # Entidades de negócio
│           ├── enum/         # Enums do módulo
│           ├── repository/   # Interfaces dos repositórios
│           └── usecases/     # Casos de uso (lógica de negócio)
└── infra/
  └── database/
    └── prisma/
      ├── repository/     # Repositórios com Prisma
      ├── transformers/   # Conversores Prisma <-> Entidades
      └── prisma.service.ts # Serviço de conexão do Prisma
```

---

## 🚦 Rotas da API (Endpoints)

### Criar Lead

- **URL:** `/lead/create`
- **Método:** `POST`
- **Body (JSON):**
  ```json
  {
  "name": "Fulano de Tal",
  "email": "fulano@example.com",
  "phone": "11999998888"
  }
  ```

---

### Listar Leads

- **URL:** `/lead/list`
- **Método:** `GET`
- **Query Params:**
  - `page` (number, opcional, default: 1): Número da página.
  - `perPage` (number, opcional, default: 5): Itens por página.
  - `search` (string, opcional): Busca por nome, e-mail ou telefone.
  - `status` (number, opcional): ID do status para filtro.

> Exemplo: `/lead/list?page=1&perPage=10&search=fulano`

---

### Alterar Status do Lead

- **URL:** `/lead/change-status/:uuid`
- **Método:** `PUT`
- **URL Params:** `uuid` (string, obrigatório): UUID do lead.
- **Body (JSON):**
  ```json
  {
  "status": 2 // ID do novo status (ex: 2 para "Em Contato")
  }
  ```
> Os valores de status são baseados no `LeadStatusEnum`.

---

### Iniciar Conversa com Lead

- **URL:** `/lead/chat/:uuid`
- **Método:** `PATCH`
- **URL Params:** `uuid` (string, obrigatório): UUID do lead.

---

### Obter Últimas 5 Atualizações

- **URL:** `/lead/last-five`
- **Método:** `GET`

---

### Contar Leads por Status

- **URL:** `/lead/leads-by-status`
- **Método:** `GET`
- **Resposta Exemplo:**
  ```json
  [
  { "name": "Potencial", "count": 15 },
  { "name": "Em Contato", "count": 8 },
  { "name": "Reunião Agendada", "count": 3 }
  ]
  ```

---

## ▶️ Como Executar o Projeto

1. **Clone o repositório:**
   ```bash
   git clone <URL_DO_SEU_REPOSITORIO>
   cd backend
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente:**
   - Crie um arquivo `.env` na raiz do projeto (`/backend`).
   - Exemplo de configuração para PostgreSQL:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/mydatabase?schema=public"
   ```

4. **Execute as migrações do Prisma:**
   ```bash
   npx prisma migrate dev
   ```
   > Opcional: Popule o banco com dados iniciais usando um arquivo de seed do Prisma.

5. **Inicie a aplicação em modo de desenvolvimento:**
   ```bash
   npm run start:dev
   ```

A API estará disponível em [http://localhost:3001](http://localhost:3001)

---