#!/bin/bash

echo "🚀 Iniciando ADOS-2 Web App..."
echo ""

# Verificar si Docker está instalado
if ! command -v docker &> /dev/null; then
    echo "❌ Error: Docker no está instalado"
    echo "   Instala Docker desde: https://docs.docker.com/get-docker/"
    exit 1
fi

# Verificar si Docker Compose está instalado
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Error: Docker Compose no está instalado"
    echo "   Instala Docker Compose desde: https://docs.docker.com/compose/install/"
    exit 1
fi

# Detener contenedores previos si existen
echo "🧹 Limpiando contenedores previos..."
docker-compose down 2>/dev/null

# Construir e iniciar los contenedores
echo "🔨 Construyendo imágenes Docker..."
docker-compose build --no-cache

echo ""
echo "🚀 Iniciando servicios..."
docker-compose up -d

echo ""
echo "⏳ Esperando que los servicios estén listos..."
sleep 5

# Verificar estado de los contenedores
if [ "$(docker ps -q -f name=ados2-backend)" ] && [ "$(docker ps -q -f name=ados2-frontend)" ]; then
    echo ""
    echo "✅ ¡Aplicación iniciada correctamente!"
    echo ""
    echo "📍 Accede a la aplicación:"
    echo "   🌐 Frontend: http://localhost"
    echo "   🔧 Backend API: http://localhost:5000/api"
    echo ""
    echo "📋 Comandos útiles:"
    echo "   Ver logs:     docker-compose logs -f"
    echo "   Detener:      docker-compose down"
    echo "   Reiniciar:    docker-compose restart"
    echo ""
else
    echo ""
    echo "❌ Error: Los contenedores no se iniciaron correctamente"
    echo "   Revisa los logs con: docker-compose logs"
    exit 1
fi
