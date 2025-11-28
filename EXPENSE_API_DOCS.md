# Expense Tracker API - Documentação Completa

## Visão Geral

API RESTful para gestão de despesas pessoais construída com **NestJS**, **Prisma** e **PostgreSQL**.

### Stack Tecnológico

- **Framework**: NestJS v11
- **ORM**: Prisma v6
- **Database**: PostgreSQL
- **Authentication**: JWT + bcrypt
- **Environment**: Docker Compose

---

## Quick Start

### Pré-requisitos
- Node.js (v20+)
- Docker Desktop em execução
- npm

### 1. Instalação

```bash
npm install
```

### 2. Configure o `.env`

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/expense_db"
JWT_SECRET="your-secret-key"
```

### 3. Levante o PostgreSQL

```bash
docker-compose up -d db
```

### 4. Migrações e Build

```bash
npx prisma migrate dev --name init
npm run build
```

### 5. Inicie o servidor

```bash
npm run start
```

Servidor disponível em: `http://localhost:3000`

---

## Autenticação

### 1. Registar novo utilizador

**POST** `/auth/signup`

```json
{
  "email": "user@example.com",
  "password": "SecurePass123"
}
```

**Response (201):**
```json
{
  "userId": 1,
  "email": "user@example.com"
}
```

**Validações:**
- Email: válido e único
- Password: mínimo 8 caracteres, 1 maiúscula, 1 número

---

### 2. Fazer Login

**POST** `/auth/login`

```json
{
  "email": "user@example.com",
  "password": "SecurePass123"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "userId": 1,
      "email": "user@example.com"
    }
  }
}
```

**Erros:**
- 401: Credenciais inválidas

---

### 3. Obter Perfil (Verificar Token)

**GET** `/auth/profile`

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "userId": 1,
    "email": "user@example.com"
  }
}
```

---

## Gestão de Despesas

**⚠️ Todos os endpoints de despesas requerem autenticação JWT:**

```
Authorization: Bearer <access_token>
```

---

### 1. Criar Despesa

**POST** `/expenses`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Body:**
```json
{
  "description": "Compras no supermercado",
  "value": 45.50,
  "date": "2025-11-20",
  "category": "GROCERIES",
  "userId": 1
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "description": "Compras no supermercado",
    "value": 45.50,
    "date": "2025-11-20T00:00:00.000Z",
    "category": "GROCERIES",
    "createdAt": "2025-11-20T12:30:45.123Z",
    "userId": 1
  }
}
```

**Validações:**
- description: 3-255 caracteres (obrigatório)
- value: 0.01 - 999999.99 (obrigatório)
- date: ISO 8601 (obrigatório)
- category: GROCERIES|LEISURE|ELECTRONICS|UTILITIES|CLOTHING|HEALTH|OTHERS (obrigatório)
- userId: número válido (opcional) — normalmente fornecido pelo token JWT; o backend ignora e usa o usuário autenticado.

---

### 2. Listar Despesas do Utilizador

**GET** `/expenses`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "description": "Compras no supermercado",
      "value": 45.50,
      "date": "2025-11-20T00:00:00.000Z",
      "category": "GROCERIES",
      "createdAt": "2025-11-20T12:30:45.123Z",
      "userId": 1
    },
    {
      "id": 2,
      "description": "Cinema",
      "value": 15.00,
      "date": "2025-11-19T00:00:00.000Z",
      "category": "LEISURE",
      "createdAt": "2025-11-19T18:00:00.000Z",
      "userId": 1
    }
  ]
}
```

---

### 3. Filtrar Despesas por Período

#### Última Semana

**GET** `/expenses?period=week`

#### Último Mês

**GET** `/expenses?period=month`

#### Últimos 3 Meses

**GET** `/expenses?period=3months`

#### Intervalo Personalizado

**GET** `/expenses?startDate=2025-11-01&endDate=2025-11-20`

**Query Parameters:**
- `period`: week | month | 3months
- `startDate`: YYYY-MM-DD
- `endDate`: YYYY-MM-DD

**Response (200):**
Lista de despesas filtradas pelo período

---

### 4. Atualizar Despesa

**PUT** `/expenses/:id`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Body (todos os campos opcionais):**
```json
{
  "description": "Despesa atualizada",
  "value": 50.00,
  "date": "2025-11-21",
  "category": "UTILITIES"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "description": "Despesa atualizada",
    "value": 50.00,
    "date": "2025-11-21T00:00:00.000Z",
    "category": "UTILITIES",
    "createdAt": "2025-11-20T12:30:45.123Z",
    "userId": 1
  }
}
```

**Erros:**
- 401: Não autenticado ou token inválido
- 400: Despesa não pertence ao utilizador ou não existe

---

### 5. Eliminar Despesa

**DELETE** `/expenses/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "description": "Compras no supermercado",
    "value": 45.50,
    "date": "2025-11-20T00:00:00.000Z",
    "category": "GROCERIES",
    "createdAt": "2025-11-20T12:30:45.123Z",
    "userId": 1
  }
}
```  

**Erros:**
- 401: Não autenticado ou token inválido
- 400: Despesa não pertence ao utilizador ou não existe

---

## Categorias de Despesas

| Código | Descrição |
|--------|-----------|
| GROCERIES | Alimentação |
| LEISURE | Lazer |
| ELECTRONICS | Eletrónicos |
| UTILITIES | Contas/Serviços |
| CLOTHING | Vestuário |
| HEALTH | Saúde |
| OTHERS | Outros |

---

## Tratamento de Erros

### Erro 400 - Bad Request

```json
{
  "statusCode": 400,
  "message": "Validation failed",
  "error": "Bad Request"
}
```

### Erro 401 - Unauthorized

```json
{
  "statusCode": 401,
  "message": "Invalid credentials",
  "error": "Unauthorized"
}
```

### Erro 404 - Not Found

```json
{
  "statusCode": 404,
  "message": "Expense not found",
  "error": "Not Found"
}
```

### Erro 500 - Internal Server Error

```json
{
  "statusCode": 500,
  "message": "Internal server error",
  "error": "Internal Server Error"
}
```

---

## Segurança

✅ **Implementações:**
- Senhas hasheadas com bcrypt (10 salt rounds)
- JWT tokens com expiração de 1 hora
- AuthGuard em todos endpoints de despesas
- Validação de propriedade (usuário só vê/edita/deleta suas despesas)
- Input validation com class-validator
- CORS habilitado

---

## Scripts Disponíveis

```bash
npm run build           # Compilar
npm run start           # Iniciar servidor
npm run start:dev       # Iniciar em desenvolvimento
npm run start:debug     # Iniciar com debug
npm run start:prod      # Iniciar em produção
npm run lint            # ESLint
npm run format          # Prettier
npm run test            # Testes
npm run test:watch      # Testes em watch
npm run test:e2e        # Testes E2E
npm run test:cov        # Coverage
```

---

## Gestão do Banco de Dados

### Prisma Studio (UI para gerenciar dados)

```bash
npx prisma studio
```

Acesso: `http://localhost:5555`

### Criar Nova Migração

```bash
npx prisma migrate dev --name <nome>
```

### Reset (apaga tudo)

```bash
npx prisma migrate reset
```

### Gerar Client

```bash
npx prisma generate
```

---

## Variáveis de Ambiente

| Variável | Descrição | Exemplo |
|----------|-----------|---------|
| DATABASE_URL | URL de conexão PostgreSQL | postgresql://user:pass@localhost:5432/db |
| JWT_SECRET | Chave secreta para JWT | your-secret-key |
| NODE_ENV | Ambiente | development, production |
| PORT | Porta do servidor | 3000 |

---

## Exemplo de Uso Completo (cURL)

### 1. Registar

```bash
curl -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"user@test.com","password":"SecurePass123"}'
```

### 2. Login

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@test.com","password":"SecurePass123"}'
```

Copie o `access_token` retornado.

### 3. Criar Despesa

```bash
curl -X POST http://localhost:3000/expenses \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "description":"Compras",
    "value":45.50,
    "date":"2025-11-20",
    "category":"GROCERIES",
    "userId":1
  }'
```

### 4. Listar Despesas

```bash
curl -X GET "http://localhost:3000/expenses?period=week" \
  -H "Authorization: Bearer <token>"
```

### 5. Atualizar Despesa

```bash
curl -X PUT http://localhost:3000/expenses/1 \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"value":50.00}'
```

### 6. Eliminar Despesa

```bash
curl -X DELETE http://localhost:3000/expenses/1 \
  -H "Authorization: Bearer <token>"
```

---

## Troubleshooting

### PostgreSQL não conecta

```bash
docker-compose down
docker-compose up -d db
```

### Porta 5432 em uso

Mude em `docker-compose.yml` e `.env`:
```yaml
ports:
  - "5433:5432"
```

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5433/expense_db"
```

### Erro nas migrações

```bash
npx prisma migrate reset
npx prisma migrate dev --name init
```

### Limpar cache

```bash
rm -rf dist node_modules
npm install
npm run build
```

---

## Contato

Para dúvidas ou issues, abra um issue no repositório GitHub: [project-expense_tracker](https://github.com/SOARESSTEVEN/project-expense_tracker)
