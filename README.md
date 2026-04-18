# Reserva de Salas — API

API REST interna para gerenciamento de reservas de salas de reunião. Desenvolvida em Node.js com Express, autenticação via sessão HTTP e documentação interativa com Swagger UI.

---

## Sumário

- [Tecnologias](#tecnologias)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Instalação](#instalação)
- [Executando a Aplicação](#executando-a-aplicação)
- [Documentação da API (Swagger)](#documentação-da-api-swagger)
- [Endpoints](#endpoints)
  - [Autenticação](#autenticação)
  - [Salas](#salas)
  - [Reservas](#reservas)
- [Dados Pré-cadastrados](#dados-pré-cadastrados)
- [Executando os Testes](#executando-os-testes)
- [User Stories](#user-stories)

---

## Tecnologias

| Tecnologia | Versão | Uso |
|---|---|---|
| Node.js | ≥ 18 | Runtime |
| Express | ^4.19 | Framework HTTP |
| express-session | ^1.18 | Autenticação via sessão |
| swagger-ui-express | ^5.0 | Documentação interativa |
| js-yaml | ^4.1 | Leitura do `swagger.yaml` |
| Mocha + Chai | ^10 / ^5 | Testes automatizados |
| Supertest | ^7.0 | Testes de integração HTTP |

---

## Estrutura do Projeto

```
reserva-salas-api/
├── src/
│   ├── app.js              # Configuração do Express (middlewares e rotas)
│   ├── server.js           # Inicialização do servidor HTTP
│   ├── data/
│   │   └── store.js        # Store em memória (funcionários, salas, reservas)
│   ├── middleware/
│   │   └── auth.js         # Middleware de autenticação (requireAuth)
│   └── routes/
│       ├── auth.js         # Rotas de autenticação
│       ├── salas.js        # Rotas de salas e disponibilidade
│       └── reservas.js     # Rotas de reservas
├── swagger.yaml            # Especificação OpenAPI 3.0
├── user-stories.md         # User stories do projeto
└── package.json
```

---

## Instalação

```bash
# Clone o repositório
git clone <url-do-repositorio>
cd reserva-salas-api

# Instale as dependências
npm install
```

---

## Executando a Aplicação

```bash
# Produção
npm start

# Desenvolvimento (hot reload com --watch)
npm run dev
```

O servidor estará disponível em: **http://localhost:3000**

---

## Documentação da API (Swagger)

Acesse a documentação interativa em:

**http://localhost:3000/api-docs**

---

## Endpoints

### Autenticação

| Método | Rota | Descrição | Auth |
|---|---|---|---|
| `POST` | `/auth/login` | Realiza login e inicia sessão | Não |
| `POST` | `/auth/logout` | Encerra a sessão atual | Sim |
| `GET` | `/auth/me` | Retorna dados do usuário autenticado | Sim |

#### POST /auth/login

```json
// Request body
{
  "email": "ana@empresa.com",
  "senha": "senha123"
}

// Response 200
{
  "mensagem": "Login realizado",
  "funcionario": {
    "id": 1,
    "nome": "Ana Silva",
    "email": "ana@empresa.com"
  }
}
```

---

### Salas

| Método | Rota | Descrição | Auth |
|---|---|---|---|
| `GET` | `/salas` | Lista todas as salas cadastradas | Não |
| `GET` | `/salas/disponibilidade` | Consulta salas disponíveis em um período | Sim |

#### GET /salas/disponibilidade

Parâmetros de query:

| Parâmetro | Tipo | Formato | Exemplo |
|---|---|---|---|
| `data` | string | `YYYY-MM-DD` | `2026-05-10` |
| `inicio` | string | `HH:MM` | `09:00` |
| `fim` | string | `HH:MM` | `11:00` |

```
GET /salas/disponibilidade?data=2026-05-10&inicio=09:00&fim=11:00
```

---

### Reservas

| Método | Rota | Descrição | Auth |
|---|---|---|---|
| `POST` | `/reservas` | Cria uma nova reserva | Sim |
| `DELETE` | `/reservas/:id` | Cancela uma reserva existente | Sim |

#### POST /reservas

```json
// Request body
{
  "sala_id": 1,
  "data": "2026-05-10",
  "inicio": "09:00",
  "fim": "11:00"
}

// Response 201
{
  "id": 1,
  "sala": { "id": 1, "nome": "Sala Alpha", "capacidade": 8 },
  "responsavel": { "id": 1, "nome": "Ana Silva", "email": "ana@empresa.com" },
  "data": "2026-05-10",
  "inicio": "09:00",
  "fim": "11:00",
  "status": "ativa"
}
```

#### Regras de negócio

- Somente o criador da reserva pode cancelá-la
- Não é possível criar reservas com horário de início igual ou posterior ao término
- Não é possível criar reservas no passado
- Não é possível cancelar reservas cuja data/hora já tenha passado
- Reservas com conflito de horário retornam `409 Conflict`

---

## Dados Pré-cadastrados

A aplicação utiliza um store em memória. Os dados abaixo são resetados a cada reinicialização.

### Funcionários

| ID | Nome | E-mail | Senha | Time |
|---|---|---|---|---|
| 1 | Ana Silva | ana@empresa.com | senha123 | Time Alpha |
| 2 | Bruno Costa | bruno@empresa.com | senha456 | Time Beta |

### Salas

| ID | Nome | Capacidade |
|---|---|---|
| 1 | Sala Alpha | 8 pessoas |
| 2 | Sala Beta | 4 pessoas |
| 3 | Sala Gamma | 12 pessoas |

---

## Executando os Testes

```bash
npm test
```

Os testes utilizam **Mocha**, **Chai** e **Supertest** para cobertura de integração dos endpoints.

---

## User Stories

| US | Título |
|---|---|
| US-01 | Reservar uma sala de reunião |
| US-02 | Consultar disponibilidade de salas |
| US-03 | Cancelar uma reserva |
| US-04 | Autenticar como funcionário |

Detalhes completos em [user-stories.md](user-stories.md).
