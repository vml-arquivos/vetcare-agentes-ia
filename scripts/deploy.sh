#!/bin/bash

# ============================================
# OdontoZoo - Script de Deploy
# ============================================

set -e

echo "🚀 Iniciando deploy do OdontoZoo..."

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Função para exibir erro
error_exit() {
    echo -e "${RED}❌ Erro: $1${NC}"
    exit 1
}

# Função para exibir sucesso
success() {
    echo -e "${GREEN}✅ $1${NC}"
}

# Função para exibir info
info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

# Função para exibir warning
warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

# Verificar se Docker está instalado
if ! command -v docker &> /dev/null; then
    error_exit "Docker não está instalado. Por favor, instale Docker primeiro."
fi

# Verificar se Docker Compose está instalado
if ! command -v docker-compose &> /dev/null; then
    error_exit "Docker Compose não está instalado. Por favor, instale Docker Compose primeiro."
fi

success "Docker e Docker Compose estão instalados"

# Verificar se .env existe
if [ ! -f .env ]; then
    error_exit "Arquivo .env não encontrado. Execute: cp .env.example .env"
fi

success "Arquivo .env encontrado"

# Parar containers antigos
info "Parando containers antigos..."
docker-compose down || true

# Build das imagens
info "Building imagens Docker..."
docker-compose build --no-cache

success "Imagens Docker construídas com sucesso"

# Iniciar containers
info "Iniciando containers..."
docker-compose up -d

success "Containers iniciados com sucesso"

# Aguardar serviços ficarem prontos
info "Aguardando serviços ficarem prontos..."
sleep 10

# Verificar saúde dos serviços
info "Verificando saúde dos serviços..."

# Verificar Backend
if curl -s http://localhost:3000/health > /dev/null; then
    success "Backend está respondendo"
else
    warning "Backend pode estar iniciando, aguarde alguns segundos"
fi

# Verificar Frontend
if curl -s http://localhost:5173 > /dev/null; then
    success "Frontend está respondendo"
else
    warning "Frontend pode estar iniciando, aguarde alguns segundos"
fi

echo ""
echo -e "${GREEN}🎉 Deploy concluído com sucesso!${NC}"
echo ""
echo "Serviços disponíveis:"
echo "  • Frontend: http://localhost:5173"
echo "  • Backend: http://localhost:3000"
echo "  • N8n: http://localhost:5678"
echo "  • PostgreSQL: localhost:5432"
echo "  • Redis: localhost:6379"
echo ""
echo "Comandos úteis:"
echo "  • Ver logs: docker-compose logs -f"
echo "  • Parar: docker-compose down"
echo "  • Reiniciar: docker-compose restart"
echo ""
