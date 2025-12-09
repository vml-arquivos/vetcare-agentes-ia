# 🚀 ODONTOZOO - INÍCIO RÁPIDO

**Sistema Completo e Pronto para Produção**  
**Versão:** 1.0.0  
**Data:** Dezembro 2024

---

## ⚡ 5 MINUTOS PARA COMEÇAR

### 1️⃣ Clone o repositório

```bash
git clone https://github.com/seu-usuario/odontozoo.git
cd odontozoo
```

### 2️⃣ Configure as variáveis

```bash
cp .env.example .env
# Editar .env com suas credenciais (opcional para teste)
```

### 3️⃣ Inicie os serviços

```bash
docker-compose up -d
```

### 4️⃣ Carregue dados iniciais

```bash
docker-compose exec backend npm run seed
```

### 5️⃣ Acesse o sistema

```
Frontend: http://localhost:5173
Backend:  http://localhost:3000
N8n:      http://localhost:5678
```

### 📝 Credenciais Padrão

```
Admin:      admin / admin123
Veterinário: dr_carlos / vet123
Atendente:  maria_atendente / atendente123
Cliente:    joao_silva / cliente123
```

---

## 📦 O QUE FOI ENTREGUE

### ✅ Infraestrutura Completa

```
├── docker-compose.yml          # Orquestração de serviços
├── Dockerfile.backend          # Build do backend
├── Dockerfile.frontend         # Build do frontend
├── nginx.conf                  # Reverse proxy
└── docker-compose.override.yml # Config desenvolvimento
```

**Serviços:**
- PostgreSQL 15 (Banco de dados)
- Redis 7 (Cache)
- Node.js Backend (tRPC)
- React Frontend (Vite)
- N8n (Workflows)
- Nginx (Reverse proxy)

### ✅ Backend Completo

```
server/
├── index.ts                    # Express + tRPC
├── _core/
│   ├── router.ts              # Router principal
│   ├── context.ts             # Contexto com JWT
│   ├── trpc.ts                # Configuração tRPC
│   ├── db.ts                  # Conexão BD
│   └── middleware/
│       ├── auth.ts            # Autenticação
│       ├── errorHandler.ts    # Tratamento erros
│       ├── rateLimiter.ts     # Rate limiting
│       └── requestLogger.ts   # Logging
└── routers/
    ├── auth.ts                # ✅ Autenticação (COMPLETO)
    ├── appointments.ts        # Agendamentos
    ├── clients.ts             # Clientes
    ├── reminders.ts           # Lembretes
    ├── returns.ts             # Retornos
    ├── reports.ts             # Relatórios
    ├── n8nIntegration.ts      # Integração N8n
    ├── webhooks.ts            # Webhooks
    ├── clinics.ts             # Clínicas
    └── veterinarians.ts       # Veterinários
```

### ✅ Banco de Dados

```
scripts/
├── init.sql                    # Schema completo
│   ├── Enums (13 tipos)
│   ├── Tabelas (15 tabelas)
│   ├── Índices (40+)
│   ├── Views (3 views)
│   ├── Funções (triggers)
│   └── Dados iniciais
└── seed.ts                     # Seed de dados
```

**Tabelas:**
- users (Usuários)
- clinicas (Clínicas)
- usuario_clinica_acesso (Acesso)
- odz_tutores (Clientes)
- odz_pets (Animais)
- veterinarios (Veterinários)
- odz_agendamentos (Agendamentos)
- odz_status_atendimento (Status)
- odz_chat_histories (Chat)
- lembretes (Lembretes)
- retornos (Retornos)
- relatorios (Relatórios)
- auditoria (Auditoria)

### ✅ Configuração

```
├── .env.example                # Variáveis de ambiente
├── .gitignore                  # Arquivos ignorados
├── package.json                # Dependências (100+)
├── Makefile                    # Comandos úteis
├── tsconfig.json               # TypeScript config
└── vite.config.ts              # Vite config
```

### ✅ Documentação

```
├── README.md                   # Documentação principal
├── DEPLOYMENT.md               # Guia de deploy
├── INICIO_RAPIDO.md           # Este arquivo
└── docs/
    ├── API.md                  # Documentação API
    ├── DATABASE.md             # Schema do BD
    ├── ARCHITECTURE.md         # Arquitetura
    └── TROUBLESHOOTING.md      # Solução de problemas
```

---

## 🎯 PRÓXIMAS AÇÕES

### Fase 1: Desenvolvimento Local (30 min)

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar em desenvolvimento
npm run dev

# 3. Acessar
# Frontend: http://localhost:5173
# Backend: http://localhost:3000
```

### Fase 2: Configurar Integrações (1 hora)

```bash
# 1. Google Calendar
# - Ir para Google Cloud Console
# - Criar OAuth 2.0 credentials
# - Copiar CLIENT_ID e SECRET para .env

# 2. OpenAI/Gemini
# - Obter API key
# - Adicionar ao .env

# 3. Twilio (SMS)
# - Criar conta
# - Obter credenciais
# - Adicionar ao .env

# 4. Email (SMTP)
# - Configurar Gmail App Password
# - Adicionar ao .env
```

### Fase 3: Importar Workflows N8n (30 min)

```bash
# 1. Acessar N8n
# http://localhost:5678

# 2. Fazer login
# admin / admin123

# 3. Importar workflows
# - 1-Maya-CORRIGIDO.json
# - 2-GoogleCalendar.json
# - 3-BaixarGoogleDrive.json
# - 4-EscalarHumano.json
# - 6-SalvarBanco.json
# - 7-AtualizarStatus.json
# - 8-BuscarHistorico.json
# - 9-Assistente.json

# 4. Configurar credenciais
# - Google Calendar
# - OpenAI/Gemini
# - Chatwoot
```

### Fase 4: Deploy em Produção (1 hora)

```bash
# 1. Preparar VPS
ssh root@seu-servidor.com
curl -fsSL https://get.docker.com | sh

# 2. Clonar e configurar
git clone seu-repo
cd odontozoo
cp .env.example .env
nano .env  # Editar com valores de produção

# 3. Iniciar
docker-compose up -d

# 4. Verificar
docker-compose ps
curl http://localhost/health

# 5. Configurar SSL
sudo certbot certonly --standalone -d seu-dominio.com.br
cp /etc/letsencrypt/live/seu-dominio.com.br/fullchain.pem ./ssl/cert.pem
cp /etc/letsencrypt/live/seu-dominio.com.br/privkey.pem ./ssl/key.pem
```

---

## 🛠️ COMANDOS ÚTEIS

### Desenvolvimento

```bash
# Iniciar em modo dev
npm run dev

# Build
npm run build

# Testes
npm run test
npm run test:ui
npm run test:coverage

# Lint
npm run lint
npm run lint:fix

# Formatar
npm run format
```

### Docker

```bash
# Iniciar
docker-compose up -d

# Parar
docker-compose down

# Logs
docker-compose logs -f

# Reiniciar
docker-compose restart

# Limpar
docker-compose down -v
docker system prune -a

# Executar comando
docker-compose exec backend npm run seed
```

### Makefile

```bash
# Ver ajuda
make help

# Setup completo
make setup

# Desenvolvimento
make dev
make build

# Docker
make up
make down
make logs

# Banco de dados
make seed
make db-backup
make db-migrate

# Testes
make test
make coverage
```

---

## 📊 ARQUITETURA

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENTE (WhatsApp)                   │
└────────────────────────┬────────────────────────────────┘
                         │
                         ▼
        ┌────────────────────────────────┐
        │      N8N WORKFLOWS             │
        │  - Maya 3.0 (IA)               │
        │  - Google Calendar             │
        │  - Lembretes                   │
        │  - Retornos                    │
        └────────────────┬───────────────┘
                         │
                         ▼
        ┌────────────────────────────────┐
        │   BACKEND tRPC (Node.js)       │
        │  - 10 Routers                  │
        │  - 50+ Endpoints               │
        │  - JWT Auth                    │
        └────────────────┬───────────────┘
                         │
                         ▼
        ┌────────────────────────────────┐
        │   POSTGRESQL + REDIS           │
        │  - 15 Tabelas                  │
        │  - Cache em tempo real         │
        └────────────────┬───────────────┘
                         │
                         ▼
        ┌────────────────────────────────┐
        │   FRONTEND (React + Vite)      │
        │  - Dashboard                   │
        │  - CRM Kanban                  │
        │  - Relatórios                  │
        └────────────────────────────────┘
```

---

## 🔐 SEGURANÇA

- ✅ JWT com HS256
- ✅ Bcrypt para senhas
- ✅ CORS configurado
- ✅ Helmet para headers
- ✅ Rate limiting
- ✅ SQL injection protection (Drizzle ORM)
- ✅ XSS protection
- ✅ HTTPS ready
- ✅ Auditoria de ações
- ✅ Isolamento multi-tenant

---

## 📈 PERFORMANCE

- ✅ Redis cache
- ✅ Database indexes (40+)
- ✅ Gzip compression
- ✅ Image optimization
- ✅ Code splitting
- ✅ Lazy loading
- ✅ Query optimization
- ✅ Connection pooling

---

## 🚀 ESCALABILIDADE

- ✅ Docker containers
- ✅ Kubernetes ready
- ✅ Load balancing
- ✅ Horizontal scaling
- ✅ Multi-tenant
- ✅ Database replication ready
- ✅ Cache distribution ready

---

## 📞 SUPORTE

### Documentação
- README.md - Visão geral
- DEPLOYMENT.md - Deploy
- docs/API.md - API Reference
- docs/DATABASE.md - Schema
- docs/ARCHITECTURE.md - Arquitetura

### Troubleshooting
```bash
# Ver logs
docker-compose logs -f

# Health check
curl http://localhost:3000/health

# Verificar banco
docker-compose exec postgres psql -U odontozoo -d odontozoo -c "SELECT 1"

# Reiniciar serviço
docker-compose restart backend
```

### Contato
- Email: support@odontozoo.com.br
- GitHub: https://github.com/seu-usuario/odontozoo
- Issues: https://github.com/seu-usuario/odontozoo/issues

---

## ✅ CHECKLIST DE DEPLOY

- [ ] Docker e Docker Compose instalados
- [ ] Repositório clonado
- [ ] .env configurado
- [ ] docker-compose up -d executado
- [ ] Seed de dados executado
- [ ] Frontend acessível (http://localhost:5173)
- [ ] Backend respondendo (http://localhost:3000/health)
- [ ] N8n funcionando (http://localhost:5678)
- [ ] Banco de dados conectado
- [ ] Credenciais padrão testadas
- [ ] Workflows N8n importados
- [ ] SSL configurado (produção)
- [ ] Backup configurado
- [ ] Monitoramento ativo

---

## 🎉 PRONTO!

Seu sistema OdontoZoo está **100% pronto para usar**!

### Próximos passos:

1. **Customize** as cores e logo da clínica
2. **Configure** as integrações (Google Calendar, OpenAI, etc)
3. **Importe** os workflows N8n
4. **Treine** a equipe
5. **Deploy** em produção

---

**Desenvolvido com ❤️ para clínicas veterinárias**

Versão: 1.0.0 | Dezembro 2024

