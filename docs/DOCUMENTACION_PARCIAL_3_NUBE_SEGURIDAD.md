# Reporte Técnico Final — Parcial 3 (Tema 5: Cómputo en la Nube en Microsoft Azure, Phaser 3, CASHFLOW, Patrones y Seguridad)

**Proyecto:** Imperio del Tamal — Simulador de negocio multisucursal en CDMX  
**Asignatura:** Programación Web (`AEB-1055`) • Grupo 2026-2  
**Profesora:** Alejandra González Sánchez  
**Equipo 09 — Integrantes:**
- Fernández Martínez Diego (`202110011`) — Desarrollador Backend, Motor Financiero y Seguridad API
- García Esquivel Mitzi Cecilia (`202121190`) — Administradora de Base de Datos, Persistencia e Infraestructura Microsoft Azure
- Montes Betancourt María Victoria (`202121271`) — Líder de Proyecto, Integración CI/CD y Fullstack
- Tejeda Juárez Ángel Androth (`202210130`) — Desarrollador Frontend, Animaciones Phaser 3 y Seguridad en el Cliente
- Zamora Navarro Madelein Laura T (`202120404`) — Diseñadora UI/UX, Fotografía del Menú y Experiencia Visual

---

## 1. Arquitectura de Cómputo en la Nube con Microsoft Azure (Tema 5)

El simulador fue desplegado y verificado en producción utilizando **Microsoft Azure App Service (Plan Académico Gratuito F1 Free / Azure for Students)** con runtime **Node.js 24 LTS**, acompañado de un espejo de alta disponibilidad en GitHub Pages:

1. **Microsoft Azure App Service (`azure-deploy.json`, `web.config`, `index.js`, `package.json`):**
   - La plantilla oficial de **Azure Resource Manager (ARM)** en `azure-deploy.json` aprovisiona el recurso `Microsoft.Web/sites` (`imperio-del-tamal-cdmx.azurewebsites.net`) bajo Linux/Node 24 LTS, forzando tráfico cifrado (`httpsOnly: true`, `minTlsVersion: 1.2`), deshabilitando FTPS inseguro y apuntando el monitoreo automático a `GET /api/health`.
   - `index.js` garantiza el arranque automático en el contenedor Linux de Azure redirigiendo al servidor principal `server.js`, mientras `PartidaRepository` incorpora caché en memoria para soportar despliegues en modo paquete (`Run From Package`).
2. **Pipeline CI/CD Automatizado (`.github/workflows/deploy-cloud.yml` y `main_imperio-del-tamal-cdmx.yml`):**
   - Cada `git push` a `main` ejecuta automáticamente la auditoría de sintaxis en Node 24, valida la plantilla ARM `azure-deploy.json`, prueba el filtro Anti-XSS y despliega en **Microsoft Azure App Service**.
3. **Contenedor Docker (`Dockerfile` y `.dockerignore`):**
   - Empaqueta la aplicación (incluyendo `assets/menu/` y `data/`) sobre `node:20-alpine` con usuario sin privilegios (`USER node`) y `HEALTHCHECK` hacia `/api/health`.

---

## 2. Mejoras Funcionales Integrales del Simulador (Entrega Final)

### 2.1 Cobertura Total de las 16 Alcaldías y +284 Colonias de la CDMX (`js/colonias-cdmx.js`)
- Tanto en la **Pantalla 2 (`ubicacion.html`)** como en **Crear nueva sucursal (`dashboard.html`)**, el jugador puede filtrar por cualquiera de las **16 Alcaldías oficiales de la CDMX** y elegir entre **284 colonias precargadas** con su Código Postal y perfil económico.
- Además incluye un **buscador libre con autocompletado** (`resolverColoniaCDMX`) que reconoce cualquier colonia que escriba el usuario o evaluador, genera sus estrellas de Demanda/Renta/Competencia/Flujo y mueve un pin dinámico (`★`) en el mapa SVG.

### 2.2 Bolsa de Trabajo, Postulaciones y Plantilla de Personal (`dashboard.html`, `js/app.js`, `js/dashboard.js`, `server.js`)
- Al hacer clic en **"Contratar ayudante ($600)"**, se despliega el modal interactivo **Bolsa de Trabajo y Postulaciones (CDMX)** con **7 candidatos reales** (*Doña Lupita Hernández, Carlos "El Rápido" Ramírez, Mariana Xóchitl Gómez, Don Roberto Sánchez, Sofía Morales Vega, Jorge Luis Méndez y Elena Vázquez Torres*), detallando especialidad, experiencia, colonia de origen, sueldo (`$350/día`) y capacidad extra de venta.
- Incluye formulario para **entrevistar y contratar a un postulante personalizado** y muestra la **plantilla completa con nombres y puestos** en cada tarjeta de la vista *Sucursales*.

### 2.3 Animaciones con Framework Phaser 3 y Factores Buenos/Malos (`js/eventos-phaser-cashflow.js`)
- Se integró el framework **Phaser 3 (`phaser@3.80.1`)** cargado de forma asíncrona (arranque en 0 ms sin bloquear la vista) y renderizado mediante textura nativa `Phaser.Textures.CanvasTexture` dentro de un lienzo fijo de `220px` (sin desbordamientos ni ciclos de redimensionado).
- Anima en tiempo real el puesto en triciclo, el vapor de la vaporera, el local formal, los clientes y **7 factores externos reales de negocio** (disparables automáticamente o mediante botones de demostración):
  - **Factores Positivos:** 🕯️ *Día de la Candelaria (+200 tamales)*, 🎂 *Pedido de Cumpleaños*, 📱 *Reseña Viral en Redes*.
  - **Factores Negativos:** 🦠 *Brote de Gripe Aviar (afecta tamales de pollo)*, 🥛 *Huelga en la Leche (encarece atoles)*, 🚓 *Patrulla por permiso vencido del triciclo*, 🌊 *Inundación en el primer local formal*.

### 2.4 Indicador Financiero Estratégico estilo *CASHFLOW* (`evaluarIndicadorCashflow`)
Inspirado en el juego **CASHFLOW** de Robert Kiyosaki, el tablero evalúa en tiempo real 4 indicadores: **Flujo de Efectivo Neto Diario (Cashflow)**, **Gastos Fijos Diarios**, **Reserva de Supervivencia (días sin ventas)** y **Cobertura de Libertad Financiera (%)**, presentando un semáforo objetivo de decisión:
- 🔴 **ROJO — Abandonar / Declarar Quiebra / Reestructurar:** Cuando `Liquidez < $1,800` o `Reserva de Supervivencia < 3 días`.
- 🟡 **AMARILLO — Mantenerse ("Carrera de la Rata"):** Cuando `Liquidez` está entre `$1,800` y `$8,999` (se recomienda consolidar efectivo antes de asumir más costos fijos).
- 🟢 **VERDE — Crecer y Expandirse ("Vía Rápida / Fast Track"):** Cuando `Liquidez >= $9,000`, `Cashflow >= +$1,200/día` y `Reserva >= 8 días` (capital suficiente para invertir `$4,500` en otra sucursal conservando fondo contra crisis).

### 2.5 Catálogo Fotográfico Real (`assets/menu/*.jpg`)
- Se integraron **9 fotografías gastronómicas reales optimizadas (~75 KB cada una)** para todos los tamales (*Verde, Mole, Oaxaqueño, Rajas, Rojo, Chocolate*) y bebidas (*Champurrado, Atole de Vainilla, Café de Olla*), alojadas localmente para cumplir con la política `Content-Security-Policy (img-src 'self')` y cargar de forma instantánea en Microsoft Azure.

---

## 3. Patrones de Diseño y Seguridad OWASP

| Categoría | Implementación Técnica en el Proyecto |
| :--- | :--- |
| **Patrones de Diseño** | 1. **Layered Architecture** (Presentación, API REST, Dominio, Datos). 2. **Repository Pattern** (`PartidaRepository` en `server.js`). 3. **Strategy & Circuit Breaker** (demanda por colonia y respaldo híbrido). 4. **Module / Singleton** (`ImperioApp` en `js/app.js`). |
| **Seguridad OWASP + Azure** | Cabeceras HTTP (`CSP`, `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`), **Rate Limiting** (`180 req/min` por IP → `HTTP 429`), **Sanitización Anti-XSS y Anti-CSV Injection**, protección **Path Traversal (`HTTP 403`)**, `httpsOnly` + `TLS 1.2` en Azure y prueba interactiva Anti-XSS en vivo en la pestaña **☁️ Nube y Seguridad**. |
