# 🔗 GitHub Setup - OdontoZoo

Instruções para conectar o repositório local ao GitHub.

## 📋 Pré-requisitos

- Git instalado
- Conta no GitHub
- Chave SSH configurada (opcional, mas recomendado)

## 🚀 Passo a Passo

### 1️⃣ Criar Repositório no GitHub

1. Acesse https://github.com/new
2. Nome do repositório: `odontozoo`
3. Descrição: `Sistema Inteligente de Agendamentos Veterinários`
4. Escolha "Private" ou "Public"
5. **NÃO** inicialize com README (já temos)
6. Clique em "Create repository"

### 2️⃣ Conectar Repositório Local

```bash
# Adicione o remote
git remote add origin https://github.com/seu-usuario/odontozoo.git

# Ou com SSH (se configurado)
git remote add origin git@github.com:seu-usuario/odontozoo.git

# Verifique
git remote -v
```

### 3️⃣ Fazer Push do Código

```bash
# Renomear branch para main (opcional)
git branch -M main

# Fazer push
git push -u origin main

# Verifique no GitHub
```

## 🔐 Configurar SSH (Recomendado)

### Gerar Chave SSH

```bash
# Gerar chave
ssh-keygen -t ed25519 -C "seu-email@example.com"

# Ou para RSA
ssh-keygen -t rsa -b 4096 -C "seu-email@example.com"

# Pressione Enter para aceitar o local padrão
# Digite uma senha (opcional)
```

### Adicionar Chave ao GitHub

```bash
# Copiar chave pública
cat ~/.ssh/id_ed25519.pub

# Ou para RSA
cat ~/.ssh/id_rsa.pub
```

1. Acesse https://github.com/settings/keys
2. Clique em "New SSH key"
3. Cole a chave pública
4. Clique em "Add SSH key"

### Testar Conexão

```bash
ssh -T git@github.com
```

## 📝 Configurar Git

```bash
# Nome
git config --global user.name "Seu Nome"

# Email
git config --global user.email "seu-email@example.com"

# Editor padrão
git config --global core.editor "nano"

# Verificar configuração
git config --global --list
```

## 🔄 Workflow Git

### Criar Branch para Feature

```bash
# Criar e entrar em nova branch
git checkout -b feature/nome-da-feature

# Fazer mudanças
# ...

# Commit
git add .
git commit -m "feat: Descrição da feature"

# Push
git push origin feature/nome-da-feature

# Abrir Pull Request no GitHub
```

### Commits Semânticos

Use prefixos para melhor organização:

- `feat:` - Nova feature
- `fix:` - Correção de bug
- `docs:` - Documentação
- `style:` - Formatação
- `refactor:` - Refatoração
- `test:` - Testes
- `chore:` - Tarefas
- `ci:` - CI/CD

Exemplo:
```bash
git commit -m "feat: Adicionar novo componente de agendamento"
git commit -m "fix: Corrigir erro de validação"
git commit -m "docs: Atualizar README"
```

## 🚀 GitHub Actions (CI/CD)

### Criar Workflow de Deploy

Crie o arquivo `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Build and push Docker image
      run: |
        docker-compose build
        # Push para Docker Hub ou registry
    
    - name: Deploy to server
      run: |
        # Deploy script aqui
```

## 🔒 Proteger Branch Main

1. Acesse Settings → Branches
2. Clique em "Add rule"
3. Branch name pattern: `main`
4. Ative:
   - "Require pull request reviews"
   - "Require status checks to pass"
   - "Require branches to be up to date"
5. Salve

## 📊 Configurar Proteção

### Adicionar .gitignore

Já incluído no projeto. Verifique:

```bash
git status

# Não deve mostrar:
# - node_modules/
# - .env
# - dist/
# - build/
```

### Adicionar Secrets do GitHub

Para CI/CD, adicione secrets em Settings → Secrets:

```
DATABASE_URL
JWT_SECRET
OPENAI_API_KEY
GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET
```

## 🔍 Verificar Histórico

```bash
# Ver commits
git log --oneline

# Ver branches
git branch -a

# Ver remotes
git remote -v

# Ver status
git status
```

## 🆘 Troubleshooting

### Erro: "fatal: 'origin' does not appear to be a 'git' repository"

```bash
# Verificar remotes
git remote -v

# Se vazio, adicione:
git remote add origin https://github.com/seu-usuario/odontozoo.git
```

### Erro: "Permission denied (publickey)"

Verifique a chave SSH:

```bash
ssh -T git@github.com
```

### Erro: "Updates were rejected"

```bash
# Pull antes de push
git pull origin main

# Ou force (cuidado!)
git push -f origin main
```

## 📚 Recursos Úteis

- [GitHub Docs](https://docs.github.com/)
- [Git Documentation](https://git-scm.com/doc)
- [GitHub CLI](https://cli.github.com/)

## ✅ Checklist

- [ ] Repositório criado no GitHub
- [ ] Remote configurado
- [ ] SSH configurado (opcional)
- [ ] Código feito push
- [ ] Branch main protegido
- [ ] Secrets adicionados
- [ ] README visível no GitHub
- [ ] Licença configurada

---

**Pronto para colaborar?** 🚀

Seu repositório está pronto para receber contribuições!
