.PHONY: help start stop restart build logs clean status test

# Colores para output
GREEN=\033[0;32m
YELLOW=\033[1;33m
NC=\033[0m # No Color

help: ## Mostrar esta ayuda
	@echo "$(GREEN)ADOS-2 Web App - Comandos Docker$(NC)"
	@echo ""
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "  $(YELLOW)%-15s$(NC) %s\n", $$1, $$2}'
	@echo ""

start: ## Iniciar la aplicación
	@echo "$(GREEN)🚀 Iniciando ADOS-2 Web App...$(NC)"
	@docker-compose up -d --build
	@echo "$(GREEN)✅ Aplicación iniciada$(NC)"
	@echo "$(YELLOW)🌐 Frontend: http://localhost$(NC)"
	@echo "$(YELLOW)🔧 Backend: http://localhost:5000/api$(NC)"

stop: ## Detener la aplicación
	@echo "$(GREEN)🛑 Deteniendo ADOS-2 Web App...$(NC)"
	@docker-compose down
	@echo "$(GREEN)✅ Aplicación detenida$(NC)"

restart: ## Reiniciar la aplicación
	@echo "$(GREEN)🔄 Reiniciando ADOS-2 Web App...$(NC)"
	@docker-compose restart
	@echo "$(GREEN)✅ Aplicación reiniciada$(NC)"

build: ## Construir las imágenes sin caché
	@echo "$(GREEN)🔨 Construyendo imágenes...$(NC)"
	@docker-compose build --no-cache
	@echo "$(GREEN)✅ Imágenes construidas$(NC)"

rebuild: ## Reconstruir e iniciar
	@echo "$(GREEN)🔨 Reconstruyendo e iniciando...$(NC)"
	@docker-compose up -d --build --force-recreate
	@echo "$(GREEN)✅ Aplicación reconstruida e iniciada$(NC)"

logs: ## Ver logs de todos los servicios
	@docker-compose logs -f

logs-backend: ## Ver logs del backend
	@docker-compose logs -f backend

logs-frontend: ## Ver logs del frontend
	@docker-compose logs -f frontend

status: ## Ver estado de los contenedores
	@echo "$(GREEN)📊 Estado de los contenedores:$(NC)"
	@docker-compose ps

stats: ## Ver uso de recursos
	@docker stats ados2-backend ados2-frontend

shell-backend: ## Acceder al contenedor del backend
	@docker exec -it ados2-backend bash

shell-frontend: ## Acceder al contenedor del frontend
	@docker exec -it ados2-frontend sh

clean: ## Detener y eliminar contenedores, volúmenes e imágenes
	@echo "$(YELLOW)⚠️  ¿Estás seguro? Esto eliminará todo. Presiona Ctrl+C para cancelar...$(NC)"
	@sleep 3
	@echo "$(GREEN)🧹 Limpiando...$(NC)"
	@docker-compose down -v --rmi all
	@echo "$(GREEN)✅ Todo limpio$(NC)"

prune: ## Limpiar recursos de Docker no utilizados
	@echo "$(GREEN)🧹 Limpiando recursos de Docker...$(NC)"
	@docker system prune -a --volumes -f
	@echo "$(GREEN)✅ Recursos limpiados$(NC)"

test-api: ## Probar que la API responde
	@echo "$(GREEN)🧪 Probando API...$(NC)"
	@curl -s http://localhost:5000/api/modules | jq '.' || echo "$(YELLOW)Instala jq para mejor visualización: sudo apt install jq$(NC)"

dev: ## Modo desarrollo (con volúmenes)
	@echo "$(GREEN)🔧 Iniciando en modo desarrollo...$(NC)"
	@docker-compose up

prod: start ## Alias para start (modo producción)

update: ## Actualizar y reiniciar la aplicación
	@echo "$(GREEN)📥 Actualizando...$(NC)"
	@git pull
	@make rebuild
	@echo "$(GREEN)✅ Aplicación actualizada$(NC)"

backup: ## Crear backup de configuración
	@echo "$(GREEN)💾 Creando backup...$(NC)"
	@mkdir -p backups
	@tar -czf backups/ados2-backup-$(shell date +%Y%m%d-%H%M%S).tar.gz \
		docker-compose.yml \
		backend/.env \
		2>/dev/null || true
	@echo "$(GREEN)✅ Backup creado en ./backups/$(NC)"

health: ## Verificar salud de la aplicación
	@echo "$(GREEN)🏥 Verificando salud...$(NC)"
	@echo "$(YELLOW)Frontend:$(NC)"
	@curl -s -o /dev/null -w "  Status: %{http_code}\n" http://localhost/
	@echo "$(YELLOW)Backend:$(NC)"
	@curl -s -o /dev/null -w "  Status: %{http_code}\n" http://localhost:5000/api/modules

install: ## Instalar Docker (solo Linux Ubuntu/Debian)
	@echo "$(YELLOW)⚠️  Instalando Docker...$(NC)"
	@curl -fsSL https://get.docker.com -o get-docker.sh
	@sudo sh get-docker.sh
	@sudo usermod -aG docker $$USER
	@rm get-docker.sh
	@echo "$(GREEN)✅ Docker instalado. Cierra sesión y vuelve a entrar para aplicar cambios$(NC)"
