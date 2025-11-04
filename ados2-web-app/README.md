# ADOS-2 Sistema de Evaluación Web

Sistema web dockerizado para la evaluación del Trastorno del Espectro Autista (TEA) basado en ADOS-2 (Autism Diagnostic Observation Schedule - Segunda Edición).

## 📋 Descripción

Esta aplicación web permite a profesionales de la salud realizar evaluaciones estandarizadas y semiestructuradas de comunicación, interacción social, juego y conductas restrictivas/repetitivas en personas con sospecha de TEA.

### Características Principales

- **5 Módulos de Evaluación**: Desde 12 meses hasta adultos
- **Áreas de Evaluación**:
  - Comunicación (verbal y no verbal)
  - Interacción Social
  - Juego e imaginación
  - Conductas Restrictivas y Repetitivas
- **Cálculo Automático**: Puntuaciones y clasificaciones
- **Reportes**: Generación de informes con recomendaciones
- **Dockerizado**: Fácil despliegue y portabilidad

## 🏗️ Arquitectura

### Backend
- **Framework**: Flask (Python)
- **API REST**: Endpoints para gestión de evaluaciones
- **Puerto**: 5000

### Frontend
- **Framework**: React 18
- **Routing**: React Router DOM
- **Estilos**: CSS personalizado
- **Puerto**: 80

## 📦 Módulos ADOS-2

| Módulo | Edad | Nivel de Lenguaje | Duración |
|--------|------|-------------------|----------|
| T | 12-30 meses | Ausencia de habla hasta expresiones simples | 45 min |
| 1 | 31+ meses | Preverbal o palabras sueltas | 45 min |
| 2 | Niños | Frases simples | 45 min |
| 3 | Niños/Adolescentes | Lenguaje fluido | 45 min |
| 4 | Adolescentes/Adultos | Lenguaje fluido | 45 min |

## 🚀 Instalación y Despliegue

### Requisitos Previos
- Docker
- Docker Compose

### Instalación Rápida

```bash
# Clonar o navegar al directorio
cd ados2-web-app

# Construir y levantar los contenedores
docker-compose up -d --build

# La aplicación estará disponible en:
# Frontend: http://localhost
# Backend API: http://localhost:5000
```

### Comandos Útiles

```bash
# Ver logs
docker-compose logs -f

# Detener servicios
docker-compose down

# Reiniciar servicios
docker-compose restart

# Reconstruir después de cambios
docker-compose up -d --build
```

## 📖 Uso del Sistema

### 1. Crear Nueva Evaluación

1. Navega a "Nueva Evaluación"
2. Completa la información del paciente:
   - Nombre
   - Edad (en meses)
   - Género (opcional)
3. Selecciona el módulo apropiado según edad y desarrollo
4. Ingresa el nombre del evaluador
5. Agrega observaciones iniciales (opcional)
6. Haz clic en "Crear Evaluación"

### 2. Realizar Evaluación

1. Accede a la evaluación desde la lista
2. Ingresa las puntuaciones para cada área:
   - **Comunicación**: 5 ítems (0-3 puntos cada uno)
   - **Interacción Social**: 5 ítems (0-3 puntos cada uno)
   - **Juego**: 3 ítems (0-3 puntos cada uno)
   - **Conductas Repetitivas**: 3 ítems (0-3 puntos cada uno)
3. Guarda las puntuaciones periódicamente
4. Haz clic en "Calcular y Finalizar"

### 3. Interpretar Resultados

El sistema calcula automáticamente:
- Total por área
- Puntuación total combinada
- Clasificación:
  - **No TEA**: < 4 puntos
  - **TEA - Leve**: 4-6 puntos
  - **TEA - Moderado**: 7-9 puntos
  - **TEA - Alto**: ≥ 10 puntos

### 4. Recomendaciones

El sistema proporciona recomendaciones específicas basadas en la clasificación:
- Intervenciones sugeridas
- Evaluaciones complementarias
- Seguimiento recomendado
- Apoyo familiar

## 🔌 API Endpoints

### Módulos
- `GET /api/modules` - Obtener todos los módulos
- `GET /api/modules/{id}` - Obtener módulo específico

### Evaluaciones
- `GET /api/evaluations` - Listar todas las evaluaciones
- `POST /api/evaluations` - Crear nueva evaluación
- `GET /api/evaluations/{id}` - Obtener evaluación específica
- `PUT /api/evaluations/{id}` - Actualizar evaluación
- `POST /api/evaluations/{id}/calculate` - Calcular puntuaciones
- `GET /api/evaluations/{id}/report` - Generar reporte

## 📊 Estructura del Proyecto

```
ados2-web-app/
├── backend/
│   ├── app.py              # Aplicación Flask principal
│   ├── requirements.txt    # Dependencias Python
│   └── Dockerfile         # Imagen Docker backend
├── frontend/
│   ├── public/            # Archivos públicos
│   ├── src/
│   │   ├── components/    # Componentes React
│   │   ├── pages/         # Páginas principales
│   │   ├── services/      # API services
│   │   ├── App.js         # Componente principal
│   │   └── index.js       # Punto de entrada
│   ├── package.json       # Dependencias Node
│   ├── nginx.conf         # Configuración Nginx
│   └── Dockerfile         # Imagen Docker frontend
├── docs/                  # Documentación
└── docker-compose.yml     # Orquestación Docker
```

## 🔒 Consideraciones de Seguridad

⚠️ **IMPORTANTE**: Esta es una versión de demostración. Para uso en producción:

1. Implementar base de datos persistente (PostgreSQL, MongoDB)
2. Agregar autenticación y autorización
3. Implementar HTTPS/SSL
4. Cifrar datos sensibles
5. Implementar backup automático
6. Agregar logs de auditoría
7. Cumplir con normativas (GDPR, HIPAA, etc.)

## 🔐 Privacidad y Confidencialidad

Este sistema maneja información sensible de salud. Asegúrate de:
- Obtener consentimiento informado de los pacientes/tutores
- Cumplir con las leyes de protección de datos locales
- Implementar medidas de seguridad apropiadas
- Realizar copias de seguridad regulares
- Controlar accesos mediante roles y permisos

## 📚 Fuentes y Referencias

Basado en los documentos PDF ADOS-2:
- Manual ADOS-2: Aplicación y análisis
- Módulos T, 1, 2, 3, 4
- Extracto web ADOS-2 España

### Referencias Bibliográficas

- Lord, C., Rutter, M., DiLavore, P., Risi, S., Gotham, K., & Bishop, S. (2012). ADOS-2: Autism Diagnostic Observation Schedule, Second Edition
- Gotham, K., Pickles, A., & Lord, C. (2009). Standardizing ADOS scores
- Hus, V., Lord, C., & Bal, V. (2013). Autism Diagnostic Observation Schedule

## 🛠️ Desarrollo

### Requisitos de Desarrollo
- Python 3.11+
- Node.js 18+
- npm o yarn

### Desarrollo Local sin Docker

**Backend:**
```bash
cd backend
pip install -r requirements.txt
python app.py
```

**Frontend:**
```bash
cd frontend
npm install
npm start
```

## 🤝 Contribuciones

Este es un proyecto de demostración. Para implementaciones reales, consulta con profesionales certificados en ADOS-2.

## ⚖️ Licencia y Uso Responsable

- El ADOS-2 es una herramienta protegida por derechos de autor
- Requiere certificación oficial para uso clínico
- Esta implementación es con fines educativos/demostrativos
- Uso clínico real requiere licencias apropiadas

## 📞 Soporte

Para uso clínico profesional del ADOS-2:
- Requiere formación y certificación oficial
- Consultar con TEA Ediciones (España) o WPS (internacional)

## 🔄 Actualizaciones Futuras

- [ ] Base de datos persistente
- [ ] Autenticación de usuarios
- [ ] Sistema de roles (admin, evaluador, supervisor)
- [ ] Exportación de reportes en PDF
- [ ] Gráficos y estadísticas
- [ ] Histórico de evaluaciones por paciente
- [ ] Comparación de evaluaciones en el tiempo
- [ ] Módulo de administración
- [ ] API documentation (Swagger)
- [ ] Tests unitarios e integración

## 📝 Notas Importantes

1. **Certificación**: El uso clínico del ADOS-2 requiere formación y certificación oficial
2. **Diagnóstico**: El ADOS-2 es una herramienta de observación, no un diagnóstico único
3. **Evaluación Integral**: Debe combinarse con otras herramientas (ADI-R, evaluación clínica completa)
4. **Actualización**: Los criterios y puntos de corte pueden variar según la versión y población

---

**Versión**: 1.0.0  
**Última actualización**: Noviembre 2024
