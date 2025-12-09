# 🏥 OdontoZoo - Sistema Inteligente de Agendamento Veterinário

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-20+-green.svg)](https://nodejs.org/)
[![Docker](https://img.shields.io/badge/Docker-Compose-blue.svg)](https://www.docker.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15+-blue.svg)](https://www.postgresql.org/)

Sistema completo e inteligente para gerenciamento de agendamentos, lembretes automáticos e retornos em clínicas veterinárias, integrado com N8n, Google Calendar, WhatsApp e IA.

## 📋 Índice

- [Características](#características)
- [Tecnologias](#tecnologias)
- [Pré-requisitos](#pré-requisitos)
- [Instalação](#instalação)
- [Configuração](#configuração)
- [Deploy](#deploy)
- [Uso](#uso)
- [API](#api)
- [Documentação](#documentação)

---

## ✨ Características

### 🎯 Agendamento Inteligente
- ✅ Agendamento via WhatsApp com IA (Maya 3.0)
- ✅ Sincronização automática com Google Calendar
- ✅ Busca de horários disponíveis em tempo real
- ✅ Confirmação automática de agendamentos
- ✅ Cancelamento com notificação

### 🔔 Lembretes Automáticos
- ✅ Lembretes 24h antes da consulta
- ✅ Lembretes 30min antes da consulta
- ✅ Envio por WhatsApp, SMS e Email
- ✅ Rastreamento de entrega
- ✅ Reenvio automático em caso de falha

### 🔄 Gerenciamento de Retornos
- ✅ Agendamento automático de retornos
- ✅ Lembretes de retorno
- ✅ Histórico de retornos
- ✅ Análise de taxa de retorno

### 📊 Dashboard Completo
- ✅ CRM Kanban com drag-and-drop
- ✅ Estatísticas em tempo real
- ✅ Relatórios por período
- ✅ Análise de receita
- ✅ Gráficos e visualizações

### 🤖 Inteligência Artificial
- ✅ IA conversacional (Maya 3.0)
- ✅ Processamento de linguagem natural
- ✅ Análise de contexto
- ✅ Sugestões inteligentes

### 👥 Multi-tenant
- ✅ Suporte a múltiplas clínicas
- ✅ Isolamento de dados
- ✅ Controle de acesso por clínica
- ✅ Relatórios por clínica

---

## 🛠️ Tecnologias

### Frontend
- **React 18** - UI Library
- **Vite** - Build tool
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Zustand** - State management
- **React Query** - Data fetching
- **Recharts** - Data visualization

### Backend
- **Node.js 20** - Runtime
- **Express** - Web framework
- **tRPC** - Type-safe RPC
- **PostgreSQL 15** - Database
- **Drizzle ORM** - Database ORM
- **Redis** - Caching
- **JWT** - Authentication
- **bcrypt** - Password hashing

### Integrações
- **N8n** - Workflow automation
- **Google Calendar** - Calendar sync
- **OpenAI/Gemini** - AI processing
- **Twilio** - SMS
- **Nodemailer** - Email
- **Chatwoot** - Chat management

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Orchestration
- **Nginx** - Reverse proxy
- **GitHub Actions** - CI/CD

---

## 📦 Pré-requisitos

### Obrigatório
- **Docker** 20.10+
- **Docker Compose** 2.0+
- **Git** 2.30+

### Opcional (para desenvolvimento local)
- **Node.js** 20+
- **npm** 10+
- **PostgreSQL** 15+
- **Redis** 7+

---

## 🚀 Instalação

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/odontozoo.git
cd odontozoo
```

### 2. Configure as variáveis de ambiente

```bash
# Copiar arquivo de exemplo
cp .env.example .env

# Editar com suas credenciais
nano .env
```

### 3. Inicie com Docker Compose

```bash
# Build das imagens
docker-compose build

# Iniciar serviços
docker-compose up -d

# Verificar status
docker-compose ps

# Ver logs
docker-compose logs -f
```

### 4. Executar seed de dados

```bash
# Dentro do container backend
docker-compose exec backend npm run seed
```

### 5. Acessar o sistema

- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:3000
- **N8n:** http://localhost:5678
- **PostgreSQL:** localhost:5432

---

## ⚙️ Configuração

### Variáveis de Ambiente Essenciais

```bash
# Banco de dados
DATABASE_URL=postgresql://user:password@postgres:5432/odontozoo

# JWT
JWT_SECRET=sua_chave_super_secreta_aqui_2024

# Google Calendar
GOOGLE_CLIENT_ID=seu_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=seu_client_secret

# OpenAI/Gemini
OPENAI_API_KEY=sk-...
GEMINI_API_KEY=...

# Email (SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=seu_email@gmail.com
SMTP_PASSWORD=sua_senha_app

# SMS (Twilio)
TWILIO_ACCOUNT_SID=...
TWILIO_AUTH_TOKEN=...
TWILIO_PHONE_NUMBER=+5561999999999

# WhatsApp
WHATSAPP_API_TOKEN=...
```

### Credenciais Padrão

```
Admin:
  Usuário: admin
  Senha: admin123

Veterinário:
  Usuário: dr_carlos
  Senha: vet123

Atendente:
  Usuário: maria_atendente
  Senha: atendente123

Cliente:
  Usuário: joao_silva
  Senha: cliente123
```

---

## 📦 Deploy

### Deploy em Produção com Docker Compose

```bash
# 1. Clonar repositório
git clone https://github.com/seu-usuario/odontozoo.git
cd odontozoo

# 2. Configurar variáveis
cp .env.example .env
nano .env  # Editar com valores de produção

# 3. Build e iniciar
docker-compose -f docker-compose.yml up -d

# 4. Verificar saúde
curl http://localhost/health

# 5. Ver logs
docker-compose logs -f
```

### Deploy em Servidor VPS

```bash
# 1. SSH no servidor
ssh root@seu-servidor.com

# 2. Instalar Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# 3. Instalar Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# 4. Clonar e configurar
git clone https://github.com/seu-usuario/odontozoo.git
cd odontozoo
cp .env.example .env
nano .env

# 5. Iniciar
docker-compose up -d

# 6. Configurar SSL (Let's Encrypt)
sudo apt-get install certbot python3-certbot-nginx
sudo certbot certonly --standalone -d seu-dominio.com.br
```

### Deploy em Kubernetes (Opcional)

```bash
# Criar namespace
kubectl create namespace odontozoo

# Deploy
kubectl apply -f k8s/ -n odontozoo

# Verificar
kubectl get pods -n odontozoo
```

---

## 💻 Uso

### Acessar o Sistema

1. **Frontend:** http://localhost:5173
2. **Fazer login** com credenciais padrão
3. **Navegar** para CRM Kanban
4. **Gerenciar** agendamentos

### Fluxo de Agendamento

```
Cliente envia mensagem WhatsApp
    ↓
N8n recebe via Chatwoot
    ↓
Maya IA processa
    ↓
Backend busca histórico
    ↓
Oferece horários disponíveis
    ↓
Cliente escolhe
    ↓
Agendamento criado
    ↓
Google Calendar sincronizado
    ↓
CRM Kanban atualizado
    ↓
Lembretes agendados
```

### Gerenciar Agendamentos

1. Abrir **CRM Kanban**
2. Ver agendamentos por status
3. Drag-and-drop entre colunas
4. Clicar para detalhes
5. Confirmar/Cancelar

### Configurar Lembretes

1. Ir para **Configurações**
2. **Lembretes** → Editar
3. Definir horários
4. Escolher canais (WhatsApp, SMS, Email)
5. Salvar

---

## 🔌 API

### Autenticação

```bash
# Login
POST /api/trpc/auth.login
{
  "username": "admin",
  "password": "admin123"
}

# Resposta
{
  "token": "eyJhbGc...",
  "user": { ... }
}
```

### Agendamentos

```bash
# Criar agendamento
POST /api/trpc/n8nIntegration.saveAppointment
{
  "clinicId": 1,
  "tutorNome": "João Silva",
  "petNome": "Rex",
  "dataConsulta": "2024-12-15",
  "horaConsulta": "14:30"
}

# Buscar disponibilidade
GET /api/trpc/n8nIntegration.getAvailableSlots?clinicId=1&data=2024-12-15

# Confirmar agendamento
POST /api/trpc/n8nIntegration.confirmAppointment
{
  "agendamentoId": 1
}
```

### Lembretes

```bash
# Criar lembrete
POST /api/trpc/reminders.create
{
  "agendamentoId": 1,
  "tipo": "pre_consulta",
  "canal": "whatsapp",
  "dataEnvio": "2024-12-14T14:30:00Z"
}

# Listar lembretes
GET /api/trpc/reminders.list?clinicId=1&status=pendente
```

---

## 📚 Documentação

### Documentação Completa

- [API Documentation](./docs/API.md)
- [N8n Workflows](./docs/N8N_WORKFLOWS.md)
- [Database Schema](./docs/DATABASE.md)
- [Architecture](./docs/ARCHITECTURE.md)
- [Deployment Guide](./docs/DEPLOYMENT.md)

### Guias

- [Getting Started](./docs/GETTING_STARTED.md)
- [Configuration](./docs/CONFIGURATION.md)
- [Troubleshooting](./docs/TROUBLESHOOTING.md)

---

## 🐛 Troubleshooting

### Problema: Banco de dados não conecta

```bash
# Verificar status do PostgreSQL
docker-compose ps postgres

# Ver logs
docker-compose logs postgres

# Reiniciar
docker-compose restart postgres
```

### Problema: Frontend não carrega

```bash
# Verificar logs do frontend
docker-compose logs frontend

# Limpar cache
docker-compose down
docker-compose up -d
```

### Problema: N8n não responde

```bash
# Reiniciar N8n
docker-compose restart n8n

# Ver logs
docker-compose logs n8n
```

---

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 👥 Suporte

Para suporte, envie um email para support@odontozoo.com.br ou abra uma issue no GitHub.

---

## 🙏 Agradecimentos

- [N8n](https://n8n.io/) - Workflow automation
- [tRPC](https://trpc.io/) - Type-safe RPC
- [Drizzle ORM](https://orm.drizzle.team/) - Database ORM
- [shadcn/ui](https://ui.shadcn.com/) - UI Components

---

**Desenvolvido com ❤️ para clínicas veterinárias**

