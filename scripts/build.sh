#!/bin/bash

# ============================================
# OdontoZoo - Script de Build
# ============================================

set -e

echo "🔨 Iniciando build do OdontoZoo..."

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Verificar se .env existe
if [ ! -f .env ]; then
    echo -e "${YELLOW}⚠️  Arquivo .env não encontrado${NC}"
    echo "Criando .env a partir de .env.example..."
    cp .env.example .env
    echo -e "${YELLOW}⚠️  Por favor, atualize o arquivo .env com suas credenciais${NC}"
fi

# Build Backend
echo -e "${YELLOW}📦 Building backend...${NC}"
cd server
npm install
npm run build
cd ..

# Build Frontend
echo -e "${YELLOW}📦 Building frontend...${NC}"
cd client
npm install
npm run build
cd ..

echo -e "${GREEN}✅ Build concluído com sucesso!${NC}"
echo ""
echo "Próximos passos:"
echo "1. Atualize o arquivo .env com suas credenciais"
echo "2. Execute: docker-compose up -d"
echo "3. Acesse: http://localhost:5173"
