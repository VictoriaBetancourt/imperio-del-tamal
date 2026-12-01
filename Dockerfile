# ============================================================================
# IMPERIO DEL TAMAL - DOCKERFILE PARA DESPLIEGUE EN LA NUBE (TEMA 5)
# Compatible con Microsoft Azure App Service, Azure Container Apps y Render.
# Aplica buenas prácticas de seguridad: imagen Alpine mínima y usuario no-root.
# ============================================================================

FROM node:20-alpine

WORKDIR /app

# Copiar metadatos y código fuente
COPY package.json ./
COPY server.js ./
COPY index.html ubicacion.html menu.html dashboard.html ./
COPY css ./css
COPY js ./js
COPY assets ./assets
COPY data ./data
COPY docs ./docs

# Variables de entorno de producción
ENV NODE_ENV=production
ENV PORT=3000

# Permisos para el usuario sin privilegios root (Estándar de Seguridad en Contenedores)
RUN chown -R node:node /app
USER node

EXPOSE 3000

# Monitoreo automático de salud del contenedor (Cloud Health Check)
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/api/health || exit 1

CMD ["node", "server.js"]
