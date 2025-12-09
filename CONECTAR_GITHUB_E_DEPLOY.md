# 🚀 Conectar ao GitHub e Fazer Deploy

Instruções finais para conectar o repositório ao GitHub e fazer o deploy.

## 📋 Pré-requisitos

- Conta no GitHub
- Git instalado localmente
- Docker e Docker Compose instalados
- SSH configurado (opcional, mas recomendado)

## 🔗 Passo 1: Conectar ao GitHub

### 1.1 Criar Repositório no GitHub

1. Acesse https://github.com/new
2. **Repository name:** `odontozoo`
3. **Description:** `Sistema Inteligente de Agendamentos Veterinários`
4. **Visibility:** Escolha "Private" ou "Public"
5. **NÃO** marque "Initialize this repository with:"
6. Clique em "Create repository"

### 1.2 Conectar Repositório Local

```bash
# Copie o URL do seu repositório (HTTPS ou SSH)
# Exemplo: https://github.com/seu-usuario/odontozoo.git

# Adicione o remote
cd /home/ubuntu/odontozoo
git remote add origin https://github.com/seu-usuario/odontozoo.git

# Ou com SSH (se configurado)
git remote add origin git@github.com:seu-usuario/odontozoo.git

# Verifique
git remote -v
```

### 1.3 Fazer Push do Código

```bash
# Renomear branch para main (opcional)
git branch -M main

# Fazer push
git push -u origin main

# Verifique no GitHub
```

## 🐳 Passo 2: Preparar para Deploy

### 2.1 Configurar Variáveis de Ambiente

```bash
# Copie o arquivo de exemplo
cp .env.example .env

# Edite com suas credenciais de produção
nano .env

# Variáveis importantes:
# - DATABASE_URL (Supabase PostgreSQL)
# - JWT_SECRET (gere uma chave segura)
# - OPENAI_API_KEY (se usar IA)
# - GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET
# - Outras integrações conforme necessário
```

### 2.2 Gerar JWT_SECRET Seguro

```bash
# Gere uma chave segura
openssl rand -base64 32

# Copie o resultado e cole no .env como JWT_SECRET
```

## 🚀 Passo 3: Deploy Local com Docker

### 3.1 Build das Imagens

```bash
# Build completo
docker-compose build

# Ou use o script
./scripts/build.sh
```

### 3.2 Iniciar Serviços

```bash
# Iniciar em background
docker-compose up -d

# Verificar status
docker-compose ps

# Ver logs
docker-compose logs -f

# Aguarde até ver "Server running on port 3000"
```

### 3.3 Executar Seed de Dados

```bash
# Dentro do container backend
docker-compose exec backend npm run seed

# Ou manualmente
docker-compose exec postgres psql -U postgres -d odontozoo -f scripts/init.sql
```

### 3.4 Acessar a Aplicação

```
Frontend: http://localhost:5173
Backend: http://localhost:3000
N8n: http://localhost:5678
PgAdmin: http://localhost:5050
```

**Credenciais Padrão:**
- Admin: admin / admin123
- Veterinário: dr_carlos / vet123
- Atendente: maria_atendente / atendente123

## ☁️ Passo 4: Deploy em VPS/Servidor

### 4.1 Preparar Servidor

```bash
# SSH no servidor
ssh root@seu-servidor.com

# Atualizar sistema
apt-get update && apt-get upgrade -y

# Instalar Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# Instalar Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Verificar instalação
docker --version
docker-compose --version
```

### 4.2 Clonar Repositório

```bash
# Clonar
git clone https://github.com/seu-usuario/odontozoo.git
cd odontozoo

# Ou se for privado, use SSH
git clone git@github.com:seu-usuario/odontozoo.git
cd odontozoo
```

### 4.3 Configurar Variáveis de Produção

```bash
# Copie o arquivo de exemplo
cp .env.example .env

# Edite com valores de produção
nano .env

# Variáveis críticas:
# - DATABASE_URL (seu Supabase)
# - JWT_SECRET (chave segura)
# - FRONTEND_URL (seu domínio)
# - Todas as integrações
```

### 4.4 Deploy com Docker Compose

```bash
# Build
docker-compose build

# Iniciar
docker-compose up -d

# Verificar
docker-compose ps

# Ver logs
docker-compose logs -f
```

### 4.5 Configurar SSL/TLS (Let's Encrypt)

```bash
# Instalar Certbot
apt-get install certbot python3-certbot-nginx

# Gerar certificado
certbot certonly --standalone -d seu-dominio.com.br

# Certificados estarão em:
# /etc/letsencrypt/live/seu-dominio.com.br/

# Copiar para o projeto
sudo cp /etc/letsencrypt/live/seu-dominio.com.br/fullchain.pem ssl/cert.pem
sudo cp /etc/letsencrypt/live/seu-dominio.com.br/privkey.pem ssl/key.pem
sudo chown $USER:$USER ssl/*
```

### 4.6 Configurar Nginx com SSL

```bash
# Editar nginx.conf
nano nginx.conf

# Adicionar:
# - listen 443 ssl;
# - ssl_certificate /etc/ssl/certs/cert.pem;
# - ssl_certificate_key /etc/ssl/private/key.pem;
# - Redirect HTTP para HTTPS
```

### 4.7 Reiniciar Serviços

```bash
# Reiniciar Nginx
docker-compose restart nginx

# Verificar
curl https://seu-dominio.com.br
```

## 📊 Monitoramento

### Ver Status dos Serviços

```bash
# Status
docker-compose ps

# Logs em tempo real
docker-compose logs -f

# Logs de um serviço específico
docker-compose logs -f backend
docker-compose logs -f frontend
```

### Verificar Saúde

```bash
# Backend
curl http://localhost:3000/health

# Frontend
curl http://localhost:5173

# Banco de dados
docker-compose exec postgres pg_isready
```

## 🔄 Atualizações e Manutenção

### Atualizar Código

```bash
# Pull das mudanças
git pull origin main

# Rebuild
docker-compose build

# Restart
docker-compose restart
```

### Backup do Banco de Dados

```bash
# Backup
docker-compose exec postgres pg_dump -U postgres odontozoo > backup.sql

# Restaurar
docker-compose exec postgres psql -U postgres odontozoo < backup.sql
```

### Limpar Dados (Cuidado!)

```bash
# Parar e remover tudo
docker-compose down -v

# Remover imagens
docker-compose down -v --rmi all
```

## 🆘 Troubleshooting

### Erro: "Port already in use"

```bash
# Encontrar processo
lsof -i :5173
lsof -i :3000

# Matar processo
kill -9 <PID>

# Ou mudar porta no docker-compose.yml
```

### Erro: "Cannot connect to database"

```bash
# Verificar se PostgreSQL está rodando
docker-compose ps postgres

# Ver logs
docker-compose logs postgres

# Reiniciar
docker-compose restart postgres
```

### Erro: "Unauthorized"

```bash
# Token expirado, fazer login novamente
# Ou verificar JWT_SECRET no .env
```

### Erro: "CORS error"

```bash
# Verificar FRONTEND_URL no .env
# Deve corresponder ao domínio do frontend
```

## ✅ Checklist Final

- [ ] Repositório criado no GitHub
- [ ] Código feito push
- [ ] .env configurado com credenciais
- [ ] Docker e Docker Compose instalados
- [ ] Build executado com sucesso
- [ ] Serviços iniciados
- [ ] Seed de dados executado
- [ ] Frontend acessível
- [ ] Backend respondendo
- [ ] Banco de dados conectado
- [ ] Credenciais padrão funcionando
- [ ] SSL/TLS configurado (produção)
- [ ] Monitoramento configurado

## 📚 Próximos Passos

1. **Configurar Integrações**
   - Google Calendar
   - OpenAI/Gemini
   - WhatsApp/Chatwoot
   - N8n workflows

2. **Customizar**
   - Cores e branding
   - Textos e mensagens
   - Fluxos de negócio

3. **Testar**
   - Agendamentos
   - Lembretes
   - Integrações

4. **Monitorar**
   - Logs
   - Performance
   - Erros

## 📞 Suporte

Para problemas:

1. Verifique os logs: `docker-compose logs -f`
2. Consulte a documentação
3. Abra uma issue no GitHub
4. Entre em contato com suporte

---

**Pronto para deploy!** 🚀

Seu sistema OdontoZoo está pronto para ir para produção.
