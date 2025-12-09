.PHONY: help install dev build up down logs restart clean seed test

help:
	@echo "╔════════════════════════════════════════╗"
	@echo "║  OdontoZoo - Makefile Commands         ║"
	@echo "╚════════════════════════════════════════╝"
	@echo ""
	@echo "📦 Setup:"
	@echo "  make install      - Instalar dependências"
	@echo "  make seed         - Executar seed de dados"
	@echo ""
	@echo "🚀 Desenvolvimento:"
	@echo "  make dev          - Iniciar em modo desenvolvimento"
	@echo "  make build        - Build do projeto"
	@echo ""
	@echo "🐳 Docker:"
	@echo "  make up           - Iniciar containers"
	@echo "  make down         - Parar containers"
	@echo "  make restart      - Reiniciar containers"
	@echo "  make logs         - Ver logs em tempo real"
	@echo "  make clean        - Limpar containers e volumes"
	@echo ""
	@echo "🧪 Testes:"
	@echo "  make test         - Executar testes"
	@echo "  make test-ui      - Testes com UI"
	@echo "  make coverage     - Cobertura de testes"
	@echo ""
	@echo "🔧 Utilitários:"
	@echo "  make lint         - Lint do código"
	@echo "  make format       - Formatar código"
	@echo "  make db-migrate   - Migrar banco de dados"
	@echo "  make db-studio    - Abrir Drizzle Studio"

install:
	npm install

dev:
	npm run dev

build:
	npm run build

up:
	docker-compose up -d

down:
	docker-compose down

restart:
	docker-compose restart

logs:
	docker-compose logs -f

clean:
	docker-compose down -v
	rm -rf node_modules dist build

seed:
	docker-compose exec backend npm run seed

test:
	npm run test

test-ui:
	npm run test:ui

coverage:
	npm run test:coverage

lint:
	npm run lint

format:
	npm run format

db-migrate:
	npm run db:migrate

db-studio:
	npm run db:studio

db-push:
	npm run db:push

# Docker utilities
docker-build:
	docker-compose build

docker-ps:
	docker-compose ps

docker-logs-backend:
	docker-compose logs -f backend

docker-logs-frontend:
	docker-compose logs -f frontend

docker-logs-postgres:
	docker-compose logs -f postgres

docker-logs-n8n:
	docker-compose logs -f n8n

# Database utilities
db-backup:
	docker-compose exec -T postgres pg_dump -U odontozoo odontozoo | gzip > backup_$(shell date +%Y%m%d_%H%M%S).sql.gz

db-restore:
	@read -p "Enter backup file: " file; \
	gunzip -c $$file | docker-compose exec -T postgres psql -U odontozoo odontozoo

# Production
prod-build:
	docker-compose -f docker-compose.yml build

prod-up:
	docker-compose -f docker-compose.yml up -d

prod-down:
	docker-compose -f docker-compose.yml down

# Development
dev-build:
	docker-compose -f docker-compose.yml -f docker-compose.override.yml build

dev-up:
	docker-compose -f docker-compose.yml -f docker-compose.override.yml up -d

dev-down:
	docker-compose -f docker-compose.yml -f docker-compose.override.yml down

# Health checks
health:
	@echo "Checking services health..."
	@curl -s http://localhost:3000/health | jq .
	@curl -s http://localhost:3000/health/db | jq .
	@echo "Frontend: http://localhost:5173"
	@echo "N8n: http://localhost:5678"

# All-in-one commands
setup: install up seed
	@echo "✅ Setup completo! Acesse http://localhost:5173"

reset: clean install up seed
	@echo "✅ Reset completo!"
