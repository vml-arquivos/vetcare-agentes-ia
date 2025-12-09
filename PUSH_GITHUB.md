# 🚀 Instruções para Push ao GitHub

## Passo 1: Criar Repositório no GitHub

1. Acesse https://github.com/new
2. **Repository name:** `odontozoo`
3. **Description:** `Sistema Inteligente de Agendamentos Veterinários`
4. **Visibility:** Escolha "Private" ou "Public"
5. **NÃO** marque "Initialize this repository with:"
6. Clique em "Create repository"

## Passo 2: Copiar URL do Repositório

Após criar, você verá a URL:
- HTTPS: `https://github.com/seu-usuario/odontozoo.git`
- SSH: `git@github.com:seu-usuario/odontozoo.git`

## Passo 3: Executar Comandos

### Com HTTPS:
```bash
cd /home/ubuntu/odontozoo
git remote add origin https://github.com/seu-usuario/odontozoo.git
git branch -M main
git push -u origin main
```

### Com SSH (se configurado):
```bash
cd /home/ubuntu/odontozoo
git remote add origin git@github.com:seu-usuario/odontozoo.git
git branch -M main
git push -u origin main
```

## Passo 4: Verificar

Acesse seu repositório no GitHub:
`https://github.com/seu-usuario/odontozoo`

Você deve ver:
- 4 commits
- Todos os arquivos
- Documentação completa

## Status Atual

✅ Repositório local inicializado
✅ 4 commits semânticos
✅ .gitignore configurado
✅ Pronto para push

## Próximos Passos Após Push

1. Clonar em outro local para testar
2. Configurar .env
3. Executar `docker-compose build`
4. Executar `docker-compose up -d`
5. Acessar http://localhost:5173

---

**Tudo pronto! Faça o push agora! 🚀**
