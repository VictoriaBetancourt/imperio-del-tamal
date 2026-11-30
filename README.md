# 🫔 Imperio del Tamal — Simulador de Negocio Multisucursal en CDMX

Aplicación web interactiva donde emprendes con un puesto de tamales en la Ciudad de México y lo haces crecer hasta convertirlo en una cadena multisucursal desplegada en la nube.

- **Asignatura:** Programación Web (`AEB-1055`) • Profesora: Alejandra González Sánchez
- **Equipo 09 (TESE):** Diego Fernández Martínez, Mitzi Cecilia García Esquivel, María Victoria Montes Betancourt, Ángel Androth Tejeda Juárez, Madelein Laura Zamora Navarro.
- **🌐 Enlace Público en la Nube:** [https://victoriabetancourt.github.io/imperio-del-tamal/](https://victoriabetancourt.github.io/imperio-del-tamal/)

---

## 🚀 Cómo ejecutar el proyecto localmente (Servidor + API REST + Seguridad)

1. Asegúrate de tener **Node.js** instalado (v18 o superior).
2. En la terminal, dentro de la carpeta del proyecto, ejecuta:

```bash
npm start
```
*(O directamente `node server.js`)*

3. Abre en tu navegador:
   - 👉 **Simulador Web:** [http://localhost:3000](http://localhost:3000)
   - 🩺 **Cloud Health Check (Tema 5):** [http://localhost:3000/api/health](http://localhost:3000/api/health)

---

## ☁️ Tema 5 — Cómputo en la Nube, Patrones de Diseño y Seguridad (Parcial 3)

- **Despliegue Cloud y CI/CD:**
  - `.github/workflows/deploy-cloud.yml`: Pipeline automatizado de **GitHub Actions** que audita sintaxis, ejecuta pruebas unitarias del filtro Anti-XSS y despliega en **GitHub Pages CDN**.
  - `Dockerfile` y `.dockerignore`: Contenedor seguro basado en `node:20-alpine` con usuario sin privilegios (`USER node`) y `HEALTHCHECK` automático.
  - `web.config`: Manifiesto oficial para **Microsoft Azure App Service (IISNode)**.
  - `render.yaml`: Blueprint de infraestructura como código (IaC) para **Render Cloud**.
- **Patrones de Diseño implementados:**
  1. **Layered Architecture** (Presentación SPA, Controladores API REST, Dominio Financiero y Persistencia).
  2. **Repository Pattern** (`PartidaRepository` en `server.js` para acceso atómico a JSON, XML y CSV).
  3. **Strategy & Circuit Breaker Pattern** (Demanda por zona de CDMX y conmutación automática Servidor Cloud / Motor Autónomo CDN).
  4. **Module / Singleton Pattern** (`ImperioApp` en `js/app.js`).
- **Seguridad Web (OWASP):**
  - Cabeceras HTTP de seguridad (`Content-Security-Policy`, `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`).
  - **Rate Limiting por IP** (`180 req/min` con respuesta `HTTP 429`).
  - **Sanitización Anti-XSS y Anti-CSV Injection** en cliente y servidor (con módulo de prueba interactiva en vivo dentro de `dashboard.html` → pestaña **☁️ Nube y Seguridad**).
  - Protección contra **Path Traversal** y límite de payload JSON (`512 KB`).

---

## 📂 Estructura Completa del Proyecto

```text
imperio-del-tamal/
├── index.html                  # Pantalla 1: Inicio y modal para cargar partidas
├── ubicacion.html              # Pantalla 2: Mapa interactivo de CDMX y selección de colonia
├── menu.html                   # Pantalla 3: Configuración de menú, precios y proyección diaria
├── dashboard.html              # Pantalla 4: Dashboard, Sucursales, Ventas, Reportes y Nube/Seguridad
├── server.js                   # Servidor Backend Node.js, API REST, Seguridad OWASP y Health Check
├── package.json                # Configuración de scripts y metadatos del proyecto
├── Dockerfile                  # Contenedor Cloud (Azure Container Apps / Render / Docker)
├── web.config                  # Configuración para Microsoft Azure App Service
├── render.yaml                 # Blueprint IaC para Render Cloud
├── .github/workflows/
│   └── deploy-cloud.yml        # Pipeline CI/CD de auditoría y despliegue en GitHub Pages
├── css/
│   └── styles.css              # Identidad visual oficial (Verde tamal, Amarillo maíz, Terracota)
├── js/
│   ├── app.js                  # Motor híbrido, Patrón Module/Strategy y sanitización Anti-XSS
│   ├── ubicacion.js            # Lógica del mapa de CDMX y validación de negocio
│   ├── menu.js                 # Lógica interactiva de productos, costos y precios
│   └── dashboard.js            # Controlador SPA del tablero, reportes y telemetría Cloud
├── data/
│   ├── partidas.json           # Persistencia de partidas y sucursales en JSON
│   ├── catalogo.xml            # Catálogo estructurado de zonas CDMX y productos en XML
│   └── historial_ventas.csv    # Bitácora histórica de ventas por sucursal en CSV
└── docs/
    ├── Reporte_Parcial_2_Imperio_del_Tamal.pdf        # Reporte PDF Parcial 2 (Temas 2, 3 y 4)
    ├── Reporte_Final_Parcial_3_Imperio_del_Tamal.pdf  # Reporte PDF Final Parcial 3 (Tema 5 Cloud)
    ├── DOCUMENTACION_PARCIAL_2.md                     # Documentación técnica Parcial 2
    ├── DOCUMENTACION_PARCIAL_3_NUBE_SEGURIDAD.md      # Documentación técnica Parcial 3 (Tema 5)
    ├── GUION_VIDEO_PARCIAL_2.md                       # Diálogos del equipo para Parcial 2
    └── GUION_PRESENTACION_FINAL_PARCIAL_3.md          # Diálogos finales del equipo para Parcial 3
```
