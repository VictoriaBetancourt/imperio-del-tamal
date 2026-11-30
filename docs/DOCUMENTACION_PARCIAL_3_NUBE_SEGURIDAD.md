# Reporte Técnico Final — Parcial 3 (Tema 5: Cómputo en la Nube, Patrones de Diseño y Seguridad)

**Proyecto:** Imperio del Tamal — Simulador de negocio multisucursal en CDMX  
**Asignatura:** Programación Web (`AEB-1055`) • Grupo 2026-2  
**Profesora:** Alejandra González Sánchez  
**Equipo 09 — Integrantes:**
- Fernández Martínez Diego (`202110011`) — Desarrollador Backend y Servicios Cloud
- García Esquivel Mitzi Cecilia (`202121190`) — Administradora de Base de Datos, Persistencia e Infraestructura Cloud
- Montes Betancourt María Victoria (`202121271`) — Líder de Proyecto, Integración CI/CD y Fullstack
- Tejeda Juárez Ángel Androth (`202210130`) — Desarrollador Frontend y Seguridad en el Cliente
- Zamora Navarro Madelein Laura T (`202120404`) — Diseñadora UI/UX y Experiencia del Panel Cloud

---

## 1. Arquitectura de Cómputo en la Nube y Servicios (Tema 5)

Para dejar el simulador accesible desde internet para cualquier persona sin requerir instalaciones locales, el proyecto implementa una **Arquitectura Cloud Híbrida de Doble Despliegue (PaaS + CDN)**:

1. **Despliegue Frontend & Motor Híbrido vía GitHub Pages + GitHub Actions CI/CD (`.github/workflows/deploy-cloud.yml`):**
   - Cada vez que el equipo realiza `git push` a la rama `main`, el flujo automatizado de **GitHub Actions** ejecuta pruebas de sintaxis (`node -c`), verifica el filtro de seguridad Anti-XSS y publica automáticamente la aplicación en la red global de distribución de contenido (CDN) de GitHub Pages:
     👉 **`https://victoriabetancourt.github.io/imperio-del-tamal/`**
2. **Despliegue de Servidor Backend y Contenedor Cloud (`Dockerfile`, `render.yaml`, `web.config`):**
   - El servidor `server.js` está preparado como servicio **PaaS (Platform as a Service)** para ejecutarse en **Microsoft Azure App Service** (`web.config`), **Render Cloud** (`render.yaml`) o mediante contenedores **Docker** (`Dockerfile` basado en `node:20-alpine`).
   - Expone el endpoint estándar de monitoreo **`GET /api/health`** (*Cloud Health Check*), utilizado por los balanceadores de carga en la nube para verificar la disponibilidad (`status: "HEALTHY"`), el tiempo de actividad (`uptimeSegundos`) y la integridad de los archivos de persistencia (`JSON`, `XML`, `CSV`).

---

## 2. Patrones de Diseño Aplicados

Durante la integración final del proyecto se implementaron cuatro patrones de diseño de ingeniería de software:

| Patrón de Diseño | Ubicación en el Código | Problema que Resuelve |
| :--- | :--- | :--- |
| **1. Arquitectura en Capas (Layered Architecture)** | Proyecto completo (`*.html`, `js/*`, `server.js`, `data/*`) | Separa claramente la **Capa de Presentación** (SPA), la **Capa de Servicios API REST**, la **Capa de Lógica de Dominio** (fórmulas de ventas/costos/ganancias) y la **Capa de Datos**, facilitando el mantenimiento en equipo. |
| **2. Patrón Repository (`PartidaRepository`)** | `server.js` | Abstrae y centraliza todas las operaciones de lectura, escritura y sincronización atómica sobre los archivos estructurados `data/partidas.json`, `data/catalogo.xml` y `data/historial_ventas.csv`. |
| **3. Patrón Strategy & Circuit Breaker (Motor Híbrido)** | `js/app.js` y `server.js` | Permite calcular de forma polimórfica la elasticidad de la demanda según cada colonia de la CDMX, y conmuta automáticamente entre la estrategia de servidor REST en la nube y la estrategia de ejecución autónoma en el navegador si el usuario accede desde un CDN estático. |
| **4. Patrón Module / Singleton (`ImperioApp`)** | `js/app.js` | Encapsula mediante una clausura IIFE el estado global de la partida, el cliente HTTP y los métodos de sanitización, evitando contaminar el espacio global `window`. |

---

## 3. Estándares Web y Consideraciones de Seguridad (OWASP)

Se implementaron controles de seguridad alineados con el estándar **OWASP Top 10** tanto en el servidor (`server.js`) como en el cliente (`js/app.js` y `dashboard.html`):

1. **Cabeceras de Seguridad HTTP (`obtenerCabecerasSeguridad` en `server.js`):**
   - `Content-Security-Policy (CSP)`: Restringe la ejecución de scripts y hojas de estilo únicamente al origen propio (`'self'`) y a Google Fonts, bloqueando la inyección de scripts externos.
   - `X-Content-Type-Options: nosniff`: Impide que el navegador adivine tipos MIME (prevención de *MIME-sniffing*).
   - `X-Frame-Options: SAMEORIGIN`: Protege la aplicación contra ataques de **Clickjacking** en `<iframe>` externos.
   - `X-XSS-Protection: 1; mode=block` y `Referrer-Policy: strict-origin-when-cross-origin`.
2. **Rate Limiting por IP (`verificarRateLimit` en `server.js`):**
   - Limita las peticiones a **180 solicitudes por minuto por dirección IP**, incluyendo las cabeceras estándar `X-RateLimit-Limit` y `X-RateLimit-Remaining`, y respondiendo con `HTTP 429 Too Many Requests` ante intentos de denegación de servicio (DoS) o fuerza bruta.
3. **Sanitización de Entradas contra XSS y CSV Injection (`sanitizarTexto` / `sanitizarHTML`):**
   - Todas las cadenas ingresadas por el usuario (nombre del negocio, nombre de sucursal, dirección, descripción y nuevos productos) pasan por un filtro que elimina etiquetas `<script>`, atributos `on*=` y esquemas `javascript:`.
   - Además, neutraliza caracteres de fórmulas (`=`, `+`, `-`, `@`) al inicio de textos antes de exportarlos a `data/historial_ventas.csv`, previniendo **CSV Formula Injection** al abrir los reportes en Excel.
4. **Protección contra Path Traversal y Límite de Payload:**
   - El servidor estático normaliza las rutas con `path.normalize` y verifica `rutaAbsoluta.startsWith(__dirname)`, devolviendo `HTTP 403` ante cualquier intento de acceder a archivos del sistema (`../`).
   - El lector de cuerpo JSON limita el tamaño máximo del payload a **512 KB** para proteger la memoria del contenedor en la nube.
5. **Seguridad en Contenedores (`Dockerfile`):**
   - Ejecución bajo usuario sin privilegios (`USER node`) sobre una imagen ligera `node:20-alpine`.
