# 📁 Estrutura do Projeto OdontoZoo

## Visão Geral

```
odontozoo/
├── client/                          # Frontend React
│   ├── src/
│   │   ├── components/              # Componentes React reutilizáveis
│   │   │   ├── Appointments/        # Componentes de agendamentos
│   │   │   ├── CRM/                 # Componentes do CRM Kanban
│   │   │   ├── Dashboard/           # Componentes do dashboard
│   │   │   └── Layout/              # Componentes de layout
│   │   ├── pages/                   # Páginas da aplicação
│   │   │   ├── Dashboard.tsx        # Página principal
│   │   │   ├── Appointments.tsx     # Página de agendamentos
│   │   │   └── Login.tsx            # Página de login
│   │   ├── hooks/                   # Hooks customizados
│   │   │   ├── useAppointments.ts   # Hook para agendamentos (integração tRPC)
│   │   │   └── useAuth.ts           # Hook para autenticação
│   │   ├── utils/                   # Utilitários
│   │   │   ├── trpc.ts              # Cliente tRPC com JWT
│   │   │   ├── errors.ts            # Tratamento de erros
│   │   │   └── cache.ts             # Sistema de cache
│   │   ├── __tests__/               # Testes
│   │   │   └── useAppointments.test.ts
│   │   ├── App.tsx                  # Componente raiz
│   │   ├── main.tsx                 # Entry point
│   │   └── index.css                # Estilos globais
│   ├── index.html                   # HTML principal
│   ├── package.json                 # Dependências do frontend
│   └── vite.config.ts               # Configuração Vite
│
├── server/                          # Backend Node.js
│   ├── src/
│   │   ├── _core/                   # Core da aplicação
│   │   │   ├── index.ts             # Express + tRPC setup
│   │   │   ├── router.ts            # Router principal tRPC
│   │   │   ├── context.ts           # Contexto tRPC com autenticação
│   │   │   ├── trpc.ts              # Configuração tRPC
│   │   │   └── db.ts                # Configuração do banco
│   │   ├── routers/                 # Routers tRPC
│   │   │   ├── auth.ts              # Autenticação (registro, login, perfil)
│   │   │   ├── appointments.ts      # Agendamentos (CRUD + filtros)
│   │   │   ├── clients.ts           # Clientes (tutores)
│   │   │   ├── reminders.ts         # Lembretes
│   │   │   ├── returns.ts           # Retornos
│   │   │   ├── reports.ts           # Relatórios
│   │   │   ├── n8nIntegration.ts    # Integração N8n
│   │   │   └── webhooks.ts          # Webhooks
│   │   └── utils/                   # Utilitários
│   │       ├── jwt.ts               # Funções JWT
│   │       ├── password.ts          # Hash de senha
│   │       └── validators.ts        # Validadores
│   ├── index.ts                     # Entry point
│   ├── package.json                 # Dependências do backend
│   └── tsconfig.json                # Configuração TypeScript
│
├── drizzle/                         # Schema do banco de dados
│   ├── schema.ts                    # Definição de tabelas
│   └── migrations/                  # Migrations (se houver)
│
├── scripts/                         # Scripts de automação
│   ├── build.sh                     # Build do projeto
│   ├── deploy.sh                    # Deploy com Docker
│   ├── init.sql                     # Inicialização do banco
│   └── seed.ts                      # Seed de dados
│
├── n8n-workflows/                   # Workflows N8n
│   ├── 1-Maya-CORRIGIDO.json        # Assistente IA
│   ├── 2-GoogleCalendar.json        # Sincronização Google Calendar
│   ├── 3-BaixarArquivo.json         # Download Google Drive
│   ├── 4-Escalarhumano.json         # Escalação para atendente
│   ├── 6-Salvar.json                # Salvar no banco
│   ├── 7-Atualizar.json             # Atualizar status
│   ├── 8-Buscar.json                # Buscar histórico
│   └── 9-Assistente.json            # Assistente interno
│
├── nginx/                           # Configuração Nginx
│   └── nginx.conf                   # Reverse proxy
│
├── ssl/                             # Certificados SSL/TLS
│   ├── cert.pem                     # Certificado
│   └── key.pem                      # Chave privada
│
├── docs/                            # Documentação
│   ├── API.md                       # Documentação da API
│   ├── DATABASE.md                  # Schema do banco
│   └── ARCHITECTURE.md              # Arquitetura
│
├── .github/                         # Configuração GitHub
│   └── workflows/                   # GitHub Actions
│       └── deploy.yml               # CI/CD
│
├── .env.example                     # Variáveis de ambiente (exemplo)
├── .gitignore                       # Arquivos ignorados pelo Git
├── docker-compose.yml               # Orquestração Docker (produção)
├── docker-compose.override.yml      # Orquestração Docker (desenvolvimento)
├── Dockerfile.backend               # Build do backend
├── Dockerfile.frontend              # Build do frontend
├── nginx.conf                       # Configuração Nginx
├── Makefile                         # Comandos úteis
├── package.json                     # Dependências do projeto
├── tsconfig.json                    # Configuração TypeScript
│
├── README.md                        # Documentação principal
├── QUICK_START.md                   # Guia de início rápido
├── GITHUB_SETUP.md                  # Configuração GitHub
├── SETUP.md                         # Guia de configuração
├── DEPLOYMENT.md                    # Guia de deploy
├── TRPC_INTEGRATION.md              # Documentação tRPC
├── IMPLEMENTACAO_TRPC.md            # Implementação tRPC
├── EXEMPLO_USO_USEAPPOINTMENTS.md   # Exemplos de uso
├── ANTES_E_DEPOIS.md                # Comparação antes/depois
├── ARQUIVOS_CRIADOS.md              # Lista de arquivos
├── INICIO_RAPIDO.md                 # Início rápido
│
└── LICENSE                          # Licença MIT
```

## 📊 Detalhamento por Pasta

### `/client` - Frontend React

**Responsabilidades:**
- Interface do usuário
- Autenticação do lado do cliente
- Integração com API tRPC
- Cache de dados
- Tratamento de erros

**Principais Arquivos:**
- `App.tsx` - Routing e proteção de rotas
- `pages/Dashboard.tsx` - Dashboard principal
- `pages/Appointments.tsx` - Gerenciamento de agendamentos
- `hooks/useAppointments.ts` - Hook com integração real tRPC
- `utils/trpc.ts` - Cliente tRPC com autenticação JWT

### `/server` - Backend Node.js

**Responsabilidades:**
- API tRPC
- Autenticação e autorização
- Validação de dados com Zod
- Comunicação com banco de dados
- Integração com serviços externos

**Principais Arquivos:**
- `_core/index.ts` - Setup Express + tRPC
- `_core/router.ts` - Router principal
- `routers/auth.ts` - Autenticação
- `routers/appointments.ts` - Agendamentos (CRUD)

### `/drizzle` - Banco de Dados

**Responsabilidades:**
- Schema das tabelas
- Tipos TypeScript para banco
- Migrations (se houver)

**Principais Arquivos:**
- `schema.ts` - Definição de todas as tabelas

### `/scripts` - Automação

**Responsabilidades:**
- Build do projeto
- Deploy com Docker
- Inicialização do banco
- Seed de dados

**Scripts:**
- `build.sh` - Build completo
- `deploy.sh` - Deploy com Docker
- `init.sql` - SQL de inicialização
- `seed.ts` - Dados iniciais

### `/n8n-workflows` - Workflows

**Responsabilidades:**
- Automação de processos
- Integração com serviços externos
- Lembretes automáticos
- Sincronização de dados

**Workflows:**
- Maya IA - Assistente conversacional
- Google Calendar - Sincronização
- Escalar Humano - Escalação
- E mais...

## 🔄 Fluxo de Dados

```
Frontend (React)
    ↓
Cliente tRPC com JWT
    ↓
Backend Express + tRPC
    ↓
Validação Zod
    ↓
Drizzle ORM
    ↓
Supabase PostgreSQL
    ↓
Cache Redis
    ↓
N8n Workflows (opcional)
    ↓
Serviços Externos (Google, OpenAI, etc)
```

## 📦 Dependências Principais

### Frontend
- `react` - UI Library
- `@trpc/client` - Cliente tRPC
- `@tanstack/react-query` - Data fetching
- `tailwindcss` - Styling
- `react-router-dom` - Routing

### Backend
- `express` - Web framework
- `@trpc/server` - Servidor tRPC
- `drizzle-orm` - ORM
- `zod` - Validação
- `jsonwebtoken` - JWT
- `bcrypt` - Hash de senha

## 🔐 Segurança

- Autenticação JWT
- Hashing de senha com bcrypt
- Validação com Zod
- CORS configurado
- Rate limiting
- Isolamento por clínica

## 🚀 Deployment

### Docker Compose
- PostgreSQL
- Redis
- Backend (Node.js)
- Frontend (Nginx)
- N8n
- Nginx (Reverse Proxy)

### Arquivos de Configuração
- `docker-compose.yml` - Produção
- `docker-compose.override.yml` - Desenvolvimento
- `Dockerfile.backend` - Build backend
- `Dockerfile.frontend` - Build frontend

## 📝 Documentação

Cada pasta tem sua própria documentação:
- README.md - Documentação geral
- QUICK_START.md - Início rápido
- GITHUB_SETUP.md - Configuração GitHub
- DEPLOYMENT.md - Deploy
- TRPC_INTEGRATION.md - Documentação tRPC

## 🔗 Relacionamentos

```
Users (1) ──→ (N) Clinics
Users (1) ──→ (N) Appointments
Clinics (1) ──→ (N) Appointments
Tutors (1) ──→ (N) Pets
Pets (1) ──→ (N) Appointments
Appointments (1) ──→ (N) ChatMessages
Appointments (1) ──→ (N) Reminders
```

---

**Última atualização:** Dezembro 2024  
**Versão:** 1.0.0
