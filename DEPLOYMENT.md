# 🚀 GUIA DE IMPLANTAÇÃO - ODONTOZOO

**Status:** ✅ Pronto para Produção  
**Versão:** 1.0.0  
**Data:** Dezembro 2024

---

## 📋 ÍNDICE

1. [Pré-requisitos](#pré-requisitos)
2. [Instalação Rápida](#instalação-rápida)
3. [Configuração](#configuração)
4. [Deploy Local](#deploy-local)
5. [Deploy em VPS](#deploy-em-vps)
6. [Deploy em Kubernetes](#deploy-em-kubernetes)
7. [Monitoramento](#monitoramento)
8. [Troubleshooting](#troubleshooting)

---

## 📦 Pré-requisitos

### Obrigatório
- Docker 20.10+
- Docker Compose 2.0+
- Git 2.30+

### Recomendado
- 4GB RAM mínimo
- 20GB espaço em disco
- Conexão de internet estável

---

## ⚡ Instalação Rápida

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/odontozoo.git
cd odontozoo
```

### 2. Configure variáveis de ambiente

```bash
cp .env.example .env
nano .env  # Editar com suas credenciais
```

### 3. Inicie os serviços

```bash
docker-compose up -d
```

### 4. Execute o seed de dados

```bash
docker-compose exec backend npm run seed
```

### 5. Acesse o sistema

- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:3000
- **N8n:** http://localhost:5678
- **PostgreSQL:** localhost:5432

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

## ⚙️ Configuração

### Variáveis Essenciais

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

# Email
SMTP_HOST=smtp.gmail.com
SMTP_USER=seu_email@gmail.com
SMTP_PASSWORD=sua_senha_app

# SMS (Twilio)
TWILIO_ACCOUNT_SID=...
TWILIO_AUTH_TOKEN=...
TWILIO_PHONE_NUMBER=+5561999999999
```

### Verificar Configuração

```bash
# Verificar status dos serviços
docker-compose ps

# Ver logs
docker-compose logs -f

# Testar API
curl http://localhost:3000/health

# Testar banco de dados
docker-compose exec postgres psql -U odontozoo -d odontozoo -c "SELECT 1"
```

---

## 🏠 Deploy Local

### Desenvolvimento

```bash
# Instalar dependências
npm install

# Iniciar em modo desenvolvimento
npm run dev

# Acessar
# Frontend: http://localhost:5173
# Backend: http://localhost:3000
```

### Produção Local

```bash
# Build
npm run build

# Iniciar com Docker Compose
docker-compose up -d

# Verificar
docker-compose ps
```

---

## 🌐 Deploy em VPS

### 1. Preparar Servidor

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

### 2. Clonar e Configurar

```bash
# Clonar repositório
git clone https://github.com/seu-usuario/odontozoo.git
cd odontozoo

# Configurar variáveis
cp .env.example .env
nano .env  # Editar com valores de produção
```

### 3. Iniciar Serviços

```bash
# Build das imagens
docker-compose build

# Iniciar
docker-compose up -d

# Executar seed
docker-compose exec backend npm run seed

# Verificar
docker-compose ps
```

### 4. Configurar SSL (Let's Encrypt)

```bash
# Instalar Certbot
sudo apt-get install certbot python3-certbot-nginx

# Gerar certificado
sudo certbot certonly --standalone -d seu-dominio.com.br

# Copiar para projeto
sudo cp /etc/letsencrypt/live/seu-dominio.com.br/fullchain.pem ./ssl/cert.pem
sudo cp /etc/letsencrypt/live/seu-dominio.com.br/privkey.pem ./ssl/key.pem
sudo chown $USER:$USER ./ssl/*

# Descomentar HTTPS no nginx.conf
nano nginx.conf
```

### 5. Configurar Firewall

```bash
# Abrir portas
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable

# Verificar
sudo ufw status
```

### 6. Backup Automático

```bash
# Criar script de backup
cat > /home/ubuntu/backup.sh << 'EOF'
#!/bin/bash
BACKUP_DIR="/home/ubuntu/backups"
mkdir -p $BACKUP_DIR
docker-compose exec -T postgres pg_dump -U odontozoo odontozoo | gzip > $BACKUP_DIR/db_$(date +%Y%m%d_%H%M%S).sql.gz
find $BACKUP_DIR -name "db_*.sql.gz" -mtime +7 -delete
EOF

chmod +x /home/ubuntu/backup.sh

# Agendar backup diário
crontab -e
# Adicionar: 0 2 * * * /home/ubuntu/backup.sh
```

---

## ☸️ Deploy em Kubernetes

### 1. Preparar Cluster

```bash
# Criar namespace
kubectl create namespace odontozoo

# Criar secrets
kubectl create secret generic odontozoo-secrets \
  --from-literal=db-password=sua_senha \
  --from-literal=jwt-secret=sua_chave \
  -n odontozoo
```

### 2. Deploy

```bash
# Aplicar manifests
kubectl apply -f k8s/ -n odontozoo

# Verificar
kubectl get pods -n odontozoo
kubectl get svc -n odontozoo

# Port forward
kubectl port-forward svc/odontozoo-frontend 5173:80 -n odontozoo
kubectl port-forward svc/odontozoo-backend 3000:3000 -n odontozoo
```

---

## 📊 Monitoramento

### Logs

```bash
# Ver logs de um serviço
docker-compose logs backend
docker-compose logs frontend
docker-compose logs n8n

# Seguir logs em tempo real
docker-compose logs -f

# Últimas 100 linhas
docker-compose logs --tail=100
```

### Métricas

```bash
# CPU e memória
docker stats

# Uso de disco
docker system df

# Verificar saúde
curl http://localhost:3000/health
curl http://localhost:3000/health/db
```

### Alertas

```bash
# Configurar alertas no Sentry
export SENTRY_DSN=https://seu_sentry_dsn

# Ou usar Prometheus + Grafana
docker-compose -f docker-compose.monitoring.yml up -d
```

---

## 🐛 Troubleshooting

### Problema: Porta já em uso

```bash
# Encontrar processo usando porta
lsof -i :3000
lsof -i :5173

# Matar processo
kill -9 <PID>

# Ou mudar porta no .env
PORT=3001
FRONTEND_PORT=5174
```

### Problema: Banco de dados não conecta

```bash
# Verificar status
docker-compose ps postgres

# Ver logs
docker-compose logs postgres

# Reiniciar
docker-compose restart postgres

# Verificar conexão
docker-compose exec postgres psql -U odontozoo -d odontozoo -c "SELECT 1"
```

### Problema: Frontend não carrega

```bash
# Limpar cache
docker-compose down
docker system prune -a
docker-compose up -d

# Verificar logs
docker-compose logs frontend

# Testar API
curl http://localhost:3000/api/trpc/webhooks.healthCheck
```

### Problema: N8n não responde

```bash
# Reiniciar
docker-compose restart n8n

# Ver logs
docker-compose logs n8n

# Verificar saúde
curl http://localhost:5678/healthz
```

### Problema: Sem espaço em disco

```bash
# Verificar uso
df -h

# Limpar Docker
docker system prune -a

# Limpar logs
docker-compose logs --tail=0 -f > /dev/null

# Aumentar espaço (VPS)
# Contatar provedor
```

---

## 🔄 Atualizações

### Atualizar Sistema

```bash
# Pull das mudanças
git pull origin main

# Build das imagens
docker-compose build

# Reiniciar serviços
docker-compose up -d

# Executar migrações (se houver)
docker-compose exec backend npm run db:migrate
```

### Rollback

```bash
# Voltar para versão anterior
git checkout <commit-hash>

# Rebuild
docker-compose build

# Restart
docker-compose up -d
```

---

## 📞 Suporte

Para problemas:

1. Verificar logs: `docker-compose logs -f`
2. Testar health check: `curl http://localhost:3000/health`
3. Consultar documentação: `./docs/`
4. Abrir issue no GitHub
5. Contatar: support@odontozoo.com.br

---

## ✅ Checklist de Deploy

- [ ] Docker e Docker Compose instalados
- [ ] Repositório clonado
- [ ] Variáveis de ambiente configuradas
- [ ] Serviços iniciados com sucesso
- [ ] Seed de dados executado
- [ ] Frontend acessível
- [ ] Backend respondendo
- [ ] N8n funcionando
- [ ] Banco de dados conectado
- [ ] SSL configurado (produção)
- [ ] Backup configurado
- [ ] Monitoramento ativo

---

**Desenvolvido com ❤️ para clínicas veterinárias**

