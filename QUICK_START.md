# 🚀 Quick Start - OdontoZoo

Comece a usar o OdontoZoo em 5 minutos!

## ⚡ Pré-requisitos

- Docker e Docker Compose instalados
- Git instalado
- 4GB de RAM disponível

## 📋 Passo a Passo

### 1️⃣ Clone o Repositório

```bash
git clone https://github.com/seu-usuario/odontozoo.git
cd odontozoo
```

### 2️⃣ Configure o Ambiente

```bash
# Copie o arquivo de exemplo
cp .env.example .env

# Edite com suas credenciais (opcional para desenvolvimento)
# nano .env
```

### 3️⃣ Inicie os Serviços

```bash
# Build das imagens
docker-compose build

# Iniciar containers
docker-compose up -d

# Verificar status
docker-compose ps
```

### 4️⃣ Aguarde a Inicialização

```bash
# Verificar logs
docker-compose logs -f

# Aguarde até ver "Server running on port 3000"
```

### 5️⃣ Acesse a Aplicação

Abra seu navegador e acesse:

- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:3000
- **N8n:** http://localhost:5678
- **PgAdmin:** http://localhost:5050

## 🔐 Credenciais Padrão

Use qualquer uma das contas abaixo para fazer login:

| Papel | Usuário | Senha |
|-------|---------|-------|
| Admin | admin | admin123 |
| Veterinário | dr_carlos | vet123 |
| Atendente | maria_atendente | atendente123 |
| Cliente | joao_silva | cliente123 |

## 📊 Próximos Passos

1. **Explorar o Dashboard**
   - Clique em "Dashboard" no menu lateral
   - Veja as estatísticas em tempo real

2. **Criar um Agendamento**
   - Clique em "Agendamentos"
   - Clique em "Novo Agendamento"
   - Preencha os dados e salve

3. **Usar o CRM Kanban**
   - No Dashboard, veja o CRM Kanban
   - Arraste agendamentos entre colunas
   - Veja as mudanças em tempo real

4. **Configurar Integrações**
   - Acesse N8n em http://localhost:5678
   - Configure Google Calendar, WhatsApp, etc.

## 🐛 Troubleshooting

### Erro: "Port 5173 already in use"

```bash
# Mude a porta no docker-compose.yml
# Ou libere a porta
lsof -i :5173
kill -9 <PID>
```

### Erro: "Cannot connect to database"

```bash
# Reinicie o PostgreSQL
docker-compose restart postgres

# Verifique os logs
docker-compose logs postgres
```

### Erro: "Unauthorized"

Faça logout e login novamente com as credenciais padrão.

## 📚 Documentação Completa

Para mais informações, veja:

- [README.md](./README.md) - Documentação principal
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Guia de deploy
- [TRPC_INTEGRATION.md](./TRPC_INTEGRATION.md) - Documentação tRPC
- [EXEMPLO_USO_USEAPPOINTMENTS.md](./EXEMPLO_USO_USEAPPOINTMENTS.md) - Exemplos de código

## 🛑 Parar os Serviços

```bash
# Parar containers
docker-compose down

# Parar e remover volumes
docker-compose down -v

# Remover tudo (cuidado!)
docker-compose down -v --rmi all
```

## 📞 Suporte

Se tiver problemas:

1. Verifique os logs: `docker-compose logs -f`
2. Consulte a documentação
3. Abra uma issue no GitHub

---

**Pronto para começar?** 🎉

Acesse http://localhost:5173 e comece a usar o OdontoZoo!
