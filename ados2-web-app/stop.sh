#!/bin/bash

echo "🛑 Deteniendo ADOS-2 Web App..."
echo ""

docker-compose down

echo ""
echo "✅ Aplicación detenida"
echo ""
echo "Para volver a iniciar, ejecuta: ./start.sh"
