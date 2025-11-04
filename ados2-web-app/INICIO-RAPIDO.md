# 🚀 Guía de Inicio Rápido - ADOS-2 Web App

## Paso 1: Verificar Requisitos

Asegúrate de tener instalado:
```bash
docker --version
docker-compose --version
```

Si no los tienes, instala Docker Desktop desde: https://www.docker.com/products/docker-desktop

## Paso 2: Iniciar la Aplicación

```bash
# Navega al directorio del proyecto
cd ados2-web-app

# Construye y levanta los contenedores
docker-compose up -d --build
```

Este comando:
- ✅ Construye las imágenes Docker
- ✅ Inicia el backend (Flask/Python)
- ✅ Inicia el frontend (React/Nginx)
- ✅ Configura la red entre servicios

## Paso 3: Verificar que Todo Funcione

Espera 30-60 segundos para que los servicios inicien completamente.

**Verifica los logs:**
```bash
docker-compose logs -f
```

Presiona `Ctrl+C` para salir de los logs.

**Verifica el estado:**
```bash
docker-compose ps
```

Deberías ver:
```
ados2-backend   Up   0.0.0.0:5000->5000/tcp
ados2-frontend  Up   0.0.0.0:80->80/tcp
```

## Paso 4: Acceder a la Aplicación

Abre tu navegador y visita:

🌐 **Frontend**: http://localhost

📡 **API Backend**: http://localhost:5000

## Paso 5: Usar la Aplicación

### Crear tu primera evaluación:

1. Haz clic en **"Nueva Evaluación"**
2. Completa el formulario:
   - **Nombre del paciente**: Ej. "Juan Pérez"
   - **Edad**: Ej. 36 (en meses)
   - **Género**: Selecciona una opción
   - **Módulo**: Selecciona según edad/desarrollo (en este caso, Módulo 1 o 2)
   - **Evaluador**: Tu nombre
   - **Observaciones**: Notas iniciales
3. Haz clic en **"Crear Evaluación"**

### Realizar la evaluación:

1. En la página de evaluación, ingresa puntuaciones (0-3) para cada ítem
2. Áreas a evaluar:
   - **Comunicación**: 5 ítems
   - **Interacción Social**: 5 ítems
   - **Juego**: 3 ítems
   - **Conductas Repetitivas**: 3 ítems
3. Haz clic en **"Guardar Puntuaciones"** periódicamente
4. Cuando termines, haz clic en **"Calcular y Finalizar"**

### Ver resultados:

Los resultados mostrarán:
- ✅ Totales por área
- ✅ Puntuación total
- ✅ Clasificación (No TEA / TEA Leve / Moderado / Alto)
- ✅ Recomendaciones específicas

## 🛠️ Comandos Útiles

### Ver logs en tiempo real:
```bash
docker-compose logs -f
```

### Reiniciar servicios:
```bash
docker-compose restart
```

### Detener la aplicación:
```bash
docker-compose down
```

### Iniciar después de detener:
```bash
docker-compose up -d
```

### Reconstruir después de cambios:
```bash
docker-compose up -d --build
```

### Eliminar todo (contenedores, volúmenes, imágenes):
```bash
docker-compose down -v
docker system prune -a
```

## 📱 Capturas de Pantalla de Flujo

### Página Principal
- Información sobre ADOS-2
- Módulos disponibles
- Botón "Iniciar Nueva Evaluación"

### Nueva Evaluación
- Formulario de datos del paciente
- Selección de módulo (cards interactivos)
- Información del evaluador

### Evaluación en Progreso
- Secciones por área de evaluación
- Inputs numéricos para puntuaciones (0-3)
- Botones "Guardar" y "Calcular"

### Resultados
- Panel con totales por área
- Clasificación diagnóstica destacada
- Lista de recomendaciones

## ❓ Solución de Problemas

### Puerto 80 ya en uso:
Si tienes otro servicio en puerto 80, edita `docker-compose.yml`:
```yaml
frontend:
  ports:
    - "8080:80"  # Cambia a puerto 8080
```
Luego accede a: http://localhost:8080

### Puerto 5000 ya en uso:
Edita `docker-compose.yml`:
```yaml
backend:
  ports:
    - "5001:5000"  # Cambia a puerto 5001
```

### Los contenedores no inician:
```bash
# Ver logs detallados
docker-compose logs backend
docker-compose logs frontend

# Reconstruir desde cero
docker-compose down -v
docker-compose up -d --build
```

### Cambios en el código no se reflejan:
```bash
# Reconstruir la imagen específica
docker-compose up -d --build backend
# o
docker-compose up -d --build frontend
```

## 📊 Datos de Prueba

Para probar rápidamente, usa estos datos:

**Paciente 1 - TEA Alto:**
- Nombre: Carlos Martínez
- Edad: 48 meses
- Módulo: 2
- Comunicación: [3,3,2,3,3] = 14 puntos
- Interacción Social: [3,2,3,3,2] = 13 puntos
- Resultado: TEA - Alto (27 puntos)

**Paciente 2 - TEA Leve:**
- Nombre: Ana Silva
- Edad: 24 meses
- Módulo: T
- Comunicación: [1,1,0,1,1] = 4 puntos
- Interacción Social: [1,0,1,1,0] = 3 puntos
- Resultado: TEA - Leve (7 puntos)

**Paciente 3 - No TEA:**
- Nombre: Luis Gómez
- Edad: 60 meses
- Módulo: 3
- Comunicación: [0,1,0,0,1] = 2 puntos
- Interacción Social: [0,0,1,0,0] = 1 punto
- Resultado: No TEA (3 puntos)

## 🎯 Próximos Pasos

1. ✅ Familiarízate con la interfaz
2. ✅ Crea varias evaluaciones de prueba
3. ✅ Revisa la documentación completa en `README.md`
4. ✅ Lee el resumen de ADOS-2 en `docs/ADOS2-RESUMEN.md`
5. ✅ Explora los PDFs originales en la carpeta `Ados-2/`

## 📚 Recursos Adicionales

- **README completo**: `README.md`
- **Resumen ADOS-2**: `docs/ADOS2-RESUMEN.md`
- **Documentos fuente**: `../Ados-2/*.pdf`
- **API Endpoints**: Ver README.md sección "API Endpoints"

## ⚠️ Recordatorios Importantes

1. **Certificación**: Esta es una herramienta de demostración. El uso clínico real del ADOS-2 requiere certificación oficial.

2. **Datos Sensibles**: No uses datos reales de pacientes en esta versión de demostración sin las medidas de seguridad apropiadas.

3. **Propósito**: Esta aplicación es para fines educativos y de demostración. Para uso clínico, implementa las medidas de seguridad descritas en el README.

## 🆘 Soporte

Si tienes problemas:
1. Revisa los logs: `docker-compose logs -f`
2. Verifica que los puertos no estén en uso
3. Asegúrate de tener suficiente RAM/CPU disponible
4. Reinicia Docker Desktop
5. Consulta la sección de "Solución de Problemas" arriba

---

¡Listo! Ya puedes empezar a usar el sistema ADOS-2 🎉
