# 🚀 Inicio Rápido con Docker

## ⚡ 3 Pasos para Empezar

### 1️⃣ Verifica Docker
```bash
docker --version
docker-compose --version
```

Si no tienes Docker instalado, ve a la sección [Instalar Docker](#instalar-docker).

### 2️⃣ Inicia la Aplicación
```bash
# Opción A: Con script
./start.sh

# Opción B: Con Make
make start

# Opción C: Manual
docker-compose up -d --build
```

### 3️⃣ Accede a la App
Abre tu navegador en: **http://localhost**

¡Listo! 🎉

---

## 📋 Comandos Esenciales

### Con Make (Recomendado)
```bash
make help      # Ver todos los comandos
make start     # Iniciar aplicación
make stop      # Detener aplicación
make restart   # Reiniciar aplicación
make logs      # Ver logs
make status    # Ver estado
```

### Con Docker Compose
```bash
docker-compose up -d        # Iniciar
docker-compose down         # Detener
docker-compose logs -f      # Ver logs
docker-compose ps           # Ver estado
docker-compose restart      # Reiniciar
```

### Con Scripts
```bash
./start.sh     # Iniciar
./stop.sh      # Detener
```

---

## 🌐 URLs de Acceso

| Servicio | URL | Descripción |
|----------|-----|-------------|
| **Frontend** | http://localhost | Interfaz web principal |
| **Backend API** | http://localhost:5000/api | API REST |
| **Módulos** | http://localhost:5000/api/modules | Lista de módulos ADOS-2 |
| **Evaluaciones** | http://localhost:5000/api/evaluations | Lista de evaluaciones |

---

## 🛠️ Instalar Docker

### Linux (Ubuntu/Debian)
```bash
# Instalar Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Agregar usuario al grupo docker
sudo usermod -aG docker $USER

# Instalar Docker Compose
sudo apt-get update
sudo apt-get install docker-compose-plugin

# Reiniciar sesión
newgrp docker
```

### macOS
1. Descarga [Docker Desktop para Mac](https://www.docker.com/products/docker-desktop)
2. Instala el archivo .dmg
3. Abre Docker Desktop
4. Ya está listo

### Windows
1. Descarga [Docker Desktop para Windows](https://www.docker.com/products/docker-desktop)
2. Instala el ejecutable
3. Habilita WSL 2 si se solicita
4. Abre Docker Desktop
5. Ya está listo

---

## 🧪 Verificar Instalación

```bash
# Ver contenedores corriendo
docker-compose ps

# Debería mostrar:
# ados2-backend    running
# ados2-frontend   running

# Probar el backend
curl http://localhost:5000/api/modules

# Debería retornar JSON con los módulos ADOS-2
```

---

## 🔧 Solución Rápida de Problemas

### Puerto 80 ocupado
```bash
# Ver qué usa el puerto 80
sudo lsof -i :80

# Opción 1: Detener el servicio
sudo systemctl stop apache2  # o nginx

# Opción 2: Cambiar puerto en docker-compose.yml
# Cambiar "80:80" por "8080:80"
# Luego acceder a http://localhost:8080
```

### Puerto 5000 ocupado
```bash
# Ver qué usa el puerto 5000
sudo lsof -i :5000

# Cambiar puerto en docker-compose.yml
# Cambiar "5000:5000" por "5001:5000"
```

### No se pueden construir las imágenes
```bash
# Limpiar y reconstruir
docker-compose down -v
docker system prune -f
docker-compose build --no-cache
docker-compose up -d
```

### Ver qué está fallando
```bash
# Ver logs en tiempo real
docker-compose logs -f

# Ver solo errores del backend
docker-compose logs backend | grep -i error

# Ver solo errores del frontend
docker-compose logs frontend | grep -i error
```

---

## 📊 Comandos Útiles del Día a Día

### Ver logs
```bash
# Todos los logs
make logs

# Últimas 50 líneas
docker-compose logs --tail=50

# Solo backend
make logs-backend

# Solo frontend
make logs-frontend
```

### Monitorear recursos
```bash
# Ver uso de CPU y memoria
make stats

# Ver estado
make status
```

### Acceder a contenedores
```bash
# Backend (Python)
make shell-backend

# Frontend (Nginx)
make shell-frontend
```

### Limpiar todo
```bash
# Detener y eliminar contenedores
make stop

# Limpiar todo (contenedores, imágenes, volúmenes)
make clean
```

---

## 🚀 Flujo de Trabajo Típico

### Primera Vez
```bash
git clone <tu-repo>
cd ados2-web-app
./start.sh
# Abre http://localhost
```

### Día a Día
```bash
# Al empezar a trabajar
make start

# Ver logs si algo falla
make logs

# Al terminar
make stop
```

### Después de Cambios en el Código
```bash
# Reconstruir e iniciar
make rebuild

# O manualmente
docker-compose up -d --build
```

### Actualizar desde Git
```bash
git pull
make rebuild
```

---

## 📝 Estructura de Archivos Docker

```
ados2-web-app/
├── docker-compose.yml          # Desarrollo
├── docker-compose.prod.yml     # Producción
├── start.sh                    # Script de inicio
├── stop.sh                     # Script de parada
├── Makefile                    # Comandos Make
├── DOCKER.md                   # Guía completa Docker
├── INICIO-DOCKER.md            # Este archivo
│
├── backend/
│   ├── Dockerfile              # Imagen del backend
│   ├── .dockerignore           # Archivos a ignorar
│   ├── requirements.txt        # Dependencias Python
│   └── app.py                  # Aplicación Flask
│
└── frontend/
    ├── Dockerfile              # Imagen del frontend
    ├── .dockerignore           # Archivos a ignorar
    ├── nginx.conf              # Configuración Nginx
    └── package.json            # Dependencias Node
```

---

## 🎯 Casos de Uso

### Desarrollo Local
```bash
# Iniciar con hot-reload
docker-compose up

# Los cambios en el código se reflejan automáticamente
# (gracias a los volúmenes en docker-compose.yml)
```

### Demo/Presentación
```bash
# Iniciar en segundo plano
make start

# Abrir navegador
xdg-open http://localhost  # Linux
open http://localhost      # macOS
start http://localhost     # Windows
```

### Producción
```bash
# Usar configuración de producción
docker-compose -f docker-compose.prod.yml up -d --build

# Con límites de recursos y healthchecks
```

---

## 💡 Tips y Trucos

### 1. Ver Logs Específicos
```bash
# Buscar errores
docker-compose logs | grep -i error

# Ver logs desde hace 10 minutos
docker-compose logs --since 10m
```

### 2. Reiniciar Solo un Servicio
```bash
docker-compose restart backend
# o
docker-compose restart frontend
```

### 3. Ejecutar Comandos en Contenedores
```bash
# En backend
docker exec ados2-backend python -c "print('Hello')"

# En frontend
docker exec ados2-frontend ls -la /usr/share/nginx/html
```

### 4. Copiar Archivos
```bash
# Desde contenedor a host
docker cp ados2-backend:/app/file.txt ./file.txt

# Desde host a contenedor
docker cp ./file.txt ados2-backend:/app/
```

### 5. Ver Red Docker
```bash
# Inspeccionar red
docker network inspect ados2_ados2-network

# Ver IPs de contenedores
docker inspect ados2-backend | grep IPAddress
```

---

## ✅ Checklist de Verificación

Después de iniciar, verifica que todo funcione:

- [ ] `docker-compose ps` muestra ambos contenedores "Up"
- [ ] `curl http://localhost:5000/api/modules` devuelve JSON
- [ ] http://localhost se abre correctamente en el navegador
- [ ] Puedes navegar por las páginas de la app
- [ ] `docker-compose logs` no muestra errores críticos

---

## 🆘 ¿Necesitas Ayuda?

1. **Ver la guía completa**: `cat DOCKER.md`
2. **Ver todos los comandos Make**: `make help`
3. **Ver logs detallados**: `make logs`
4. **Reiniciar todo**: `make rebuild`

Si el problema persiste:
```bash
# Limpiar todo y empezar de cero
make clean
make start
```

---

## 🎉 ¡Listo para Empezar!

Ahora que todo está funcionando:

1. Abre http://localhost
2. Explora los módulos ADOS-2
3. Crea una nueva evaluación
4. Ingresa puntuaciones
5. Obtén resultados y recomendaciones

**Consulta el README.md principal para más información sobre cómo usar la aplicación.**

---

¿Todo funcionando? ¡Excelente! 🎊

¿Problemas? Revisa **DOCKER.md** para una guía completa de solución de problemas.
