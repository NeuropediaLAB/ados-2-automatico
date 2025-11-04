# 🐳 Guía de Instalación con Docker

## Requisitos Previos

Asegúrate de tener instalado:
- **Docker** (versión 20.10 o superior)
- **Docker Compose** (versión 2.0 o superior)

### Instalar Docker

#### Linux (Ubuntu/Debian)
```bash
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER
```

#### macOS
Descarga e instala [Docker Desktop para Mac](https://www.docker.com/products/docker-desktop)

#### Windows
Descarga e instala [Docker Desktop para Windows](https://www.docker.com/products/docker-desktop)

---

## 🚀 Inicio Rápido

### Opción 1: Script Automático (Recomendado)

```bash
./start.sh
```

Este script:
- Verifica que Docker esté instalado
- Construye las imágenes
- Inicia los contenedores
- Muestra los enlaces de acceso

### Opción 2: Manual

```bash
# Construir imágenes
docker-compose build

# Iniciar servicios
docker-compose up -d

# Ver logs
docker-compose logs -f
```

---

## 📍 Acceso a la Aplicación

Una vez iniciada la aplicación:

- **Frontend (Interfaz Web)**: http://localhost
- **Backend (API REST)**: http://localhost:5000/api

---

## 🏗️ Arquitectura Docker

### Servicios

La aplicación consta de 2 servicios Docker:

#### 1. Backend (Python/Flask)
- **Imagen base**: `python:3.11-slim`
- **Puerto**: 5000
- **Servidor**: Gunicorn con 4 workers
- **Contenedor**: `ados2-backend`

#### 2. Frontend (React/Nginx)
- **Imagen base**: `node:18-alpine` (build) + `nginx:alpine` (runtime)
- **Puerto**: 80
- **Servidor**: Nginx
- **Contenedor**: `ados2-frontend`

### Red

Ambos servicios se comunican a través de una red Docker bridge llamada `ados2-network`.

---

## 📋 Comandos Útiles

### Ver Estado de Contenedores
```bash
docker-compose ps
```

### Ver Logs
```bash
# Todos los servicios
docker-compose logs -f

# Solo backend
docker-compose logs -f backend

# Solo frontend
docker-compose logs -f frontend

# Últimas 50 líneas
docker-compose logs --tail=50
```

### Detener Servicios
```bash
# Usando el script
./stop.sh

# Manual
docker-compose down
```

### Reiniciar Servicios
```bash
docker-compose restart

# Solo backend
docker-compose restart backend

# Solo frontend
docker-compose restart frontend
```

### Reconstruir Imágenes
```bash
# Reconstruir todo sin caché
docker-compose build --no-cache

# Reconstruir e iniciar
docker-compose up -d --build
```

### Eliminar Todo (Contenedores, Imágenes, Volúmenes)
```bash
docker-compose down -v --rmi all
```

### Acceder a un Contenedor
```bash
# Backend
docker exec -it ados2-backend bash

# Frontend
docker exec -it ados2-frontend sh
```

---

## 🔧 Configuración

### Variables de Entorno

#### Backend
Edita `backend/.env` (crea desde `.env.example`):
```env
FLASK_ENV=production
FLASK_DEBUG=0
SECRET_KEY=tu-clave-secreta-aqui
```

#### Frontend
Las variables se configuran en `docker-compose.yml`:
```yaml
environment:
  - REACT_APP_API_URL=http://localhost:5000/api
```

### Cambiar Puertos

Edita `docker-compose.yml`:

```yaml
services:
  backend:
    ports:
      - "5001:5000"  # Cambia 5001 por el puerto deseado
  
  frontend:
    ports:
      - "8080:80"    # Cambia 8080 por el puerto deseado
```

Recuerda actualizar `REACT_APP_API_URL` si cambias el puerto del backend.

---

## 🐛 Solución de Problemas

### Error: Puerto ya en uso

**Problema**: `Error starting userland proxy: listen tcp4 0.0.0.0:80: bind: address already in use`

**Solución**:
```bash
# Ver qué proceso usa el puerto 80
sudo lsof -i :80

# Detener el proceso o cambiar el puerto en docker-compose.yml
```

### Error: No se puede conectar al backend

**Problema**: El frontend no puede comunicarse con el backend.

**Solución**:
1. Verifica que ambos contenedores estén corriendo:
   ```bash
   docker-compose ps
   ```

2. Verifica los logs del backend:
   ```bash
   docker-compose logs backend
   ```

3. Verifica la conectividad:
   ```bash
   curl http://localhost:5000/api/modules
   ```

### Error: Cannot find module

**Problema**: Error al construir el frontend.

**Solución**:
```bash
# Reconstruir sin caché
docker-compose build --no-cache frontend
docker-compose up -d frontend
```

### Contenedores se reinician constantemente

**Problema**: `docker-compose ps` muestra "Restarting".

**Solución**:
```bash
# Ver los logs para identificar el error
docker-compose logs --tail=100

# Detener todo
docker-compose down

# Revisar y corregir el código
# Reconstruir
docker-compose up -d --build
```

### Limpiar todo y empezar de cero

```bash
# Detener y eliminar todo
docker-compose down -v --rmi all

# Limpiar Docker
docker system prune -a --volumes

# Reconstruir desde cero
docker-compose up -d --build
```

---

## 📊 Monitoreo

### Ver Uso de Recursos
```bash
docker stats ados2-backend ados2-frontend
```

### Ver Información de Contenedores
```bash
docker inspect ados2-backend
docker inspect ados2-frontend
```

### Ver Redes
```bash
docker network ls
docker network inspect ados2_ados2-network
```

---

## 🔐 Seguridad (Producción)

Para usar en producción, considera:

### 1. HTTPS con Nginx
Agrega certificados SSL al frontend:

```nginx
server {
    listen 443 ssl;
    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;
    # ... resto de configuración
}
```

### 2. Variables de Entorno Seguras
No incluyas secretos en `docker-compose.yml`. Usa archivos `.env`:

```bash
# .env (no lo subas a git)
SECRET_KEY=clave-muy-segura
DATABASE_URL=postgresql://...
```

Actualiza `docker-compose.yml`:
```yaml
services:
  backend:
    env_file:
      - backend/.env
```

### 3. Usuario No-Root
Modifica los Dockerfiles:

```dockerfile
# Backend
RUN useradd -m appuser
USER appuser

# Frontend (Nginx ya usa usuario nginx)
```

### 4. Límites de Recursos
```yaml
services:
  backend:
    deploy:
      resources:
        limits:
          cpus: '0.5'
          memory: 512M
```

---

## 📦 Optimización

### Reducir Tamaño de Imágenes

Los Dockerfiles ya usan imágenes slim/alpine, pero puedes optimizar más:

1. Usa `.dockerignore` (ya incluido)
2. Multi-stage builds (ya implementado en frontend)
3. Limpia caché durante build:
   ```dockerfile
   RUN pip install --no-cache-dir -r requirements.txt
   RUN npm ci --only=production
   ```

### Caché de Capas

Los Dockerfiles están optimizados para aprovechar el caché:
1. Primero se copian solo los archivos de dependencias
2. Se instalan dependencias (capa cacheada)
3. Luego se copia el resto del código

---

## 🚀 Despliegue en Producción

### Opción 1: Servidor VPS (DigitalOcean, AWS EC2, etc.)

```bash
# En el servidor
git clone <tu-repo>
cd ados2-web-app

# Configurar variables de entorno
cp backend/.env.example backend/.env
nano backend/.env

# Iniciar
docker-compose up -d --build

# Configurar firewall
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

### Opción 2: Docker Swarm

```bash
docker swarm init
docker stack deploy -c docker-compose.yml ados2
```

### Opción 3: Kubernetes

Necesitarás crear manifiestos k8s (Deployments, Services, etc.)

---

## 🔄 Actualizaciones

### Actualizar la Aplicación

```bash
# Obtener últimos cambios
git pull

# Reconstruir e reiniciar
docker-compose up -d --build

# Verificar
docker-compose ps
docker-compose logs -f
```

### Backup de Datos

Si agregas base de datos persistente:

```bash
# Backup
docker exec ados2-backend pg_dump -U user database > backup.sql

# Restore
docker exec -i ados2-backend psql -U user database < backup.sql
```

---

## 📚 Recursos Adicionales

- [Documentación Docker](https://docs.docker.com/)
- [Documentación Docker Compose](https://docs.docker.com/compose/)
- [Best Practices Docker](https://docs.docker.com/develop/dev-best-practices/)
- [Guía de Seguridad Docker](https://docs.docker.com/engine/security/)

---

## ✅ Checklist de Instalación

- [ ] Docker instalado y funcionando
- [ ] Docker Compose instalado
- [ ] Puerto 80 disponible
- [ ] Puerto 5000 disponible
- [ ] Clonado el repositorio
- [ ] Ejecutado `./start.sh` o `docker-compose up -d`
- [ ] Acceso a http://localhost exitoso
- [ ] API respondiendo en http://localhost:5000/api/modules

---

## 💡 Consejos

1. **Desarrollo**: Usa volúmenes para hot-reload (ya configurado en docker-compose.yml)
2. **Producción**: Elimina los volúmenes de código en docker-compose.yml
3. **Logs**: Siempre revisa los logs cuando algo falla
4. **Recursos**: Monitorea el uso de CPU/memoria con `docker stats`
5. **Limpieza**: Ejecuta `docker system prune` periódicamente para limpiar recursos

---

¿Problemas? Revisa los logs con `docker-compose logs -f` o consulta el README.md principal.
