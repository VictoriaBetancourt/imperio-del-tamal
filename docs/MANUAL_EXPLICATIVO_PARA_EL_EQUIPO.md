# 📘 Manual Explicativo y Guía de Estudio — Imperio del Tamal (Para el Equipo 09)

> **👋 ¡Hola equipo!**  
> Este documento explica **toda nuestra página en palabras súper sencillas**, botón por botón, pantalla por pantalla y archivo por archivo, para que **Madelein, Ángel Androth, Diego y Mitzi** puedan exponer con total seguridad y responder **cualquier pregunta que haga la maestra Alejandra**, incluso si Victoria no está presente durante la exposición.

---

## ⚡ 1. Resumen en 30 segundos: ¿Qué es «Imperio del Tamal»?

Es una **aplicación web interactiva (simulador de negocio)** donde el usuario empieza con un puesto de tamales en la Ciudad de México y toma decisiones reales de empresario para convertirlo en una cadena multisucursal:
1. Elige en qué **colonia de las 16 Alcaldías de la CDMX** abrir su puesto.
2. Configura su **menú de tamales y bebidas** (con fotos reales) y decide los **precios**.
3. Simula días de ventas donde pasan **eventos buenos y malos** animados con **Phaser 3** (como Día de la Candelaria, gripe aviar, patrulla o inundación).
4. Contrata empleados desde una **Bolsa de Trabajo con postulaciones reales**.
5. Revisa un **Semáforo Financiero estilo CASHFLOW** que le dice si debe **abandonar**, **mantenerse** o **abrir otra sucursal**.
6. Todo está **desplegado en la nube en Microsoft Azure App Service** con seguridad OWASP y guardado en **JSON, XML y CSV**.

---

## 🖥️ 2. Recorrido Paso a Paso: Qué hace cada Pantalla y cada Botón

### 🏠 Pantalla 1: Inicio (`index.html`)
Es la portada del juego. Muestra la ilustración de un puesto tradicional de tamales con vapor animado y el lema **"De un puesto a un imperio"**.
* **Botón `🚀 Crear nueva partida`:** Te lleva a la Pantalla 2 (`ubicacion.html`) para empezar tu negocio desde cero.
* **Botón `📂 Cargar partida`:** Abre una ventana que consulta al servidor (`GET /api/partidas`) las partidas guardadas en `data/partidas.json` para continuar donde te quedaste. *(Ya trae 2 partidas de ejemplo precargadas por si quieren entrar directo al Dashboard con datos reales)*.

---

### 🗺️ Pantalla 2: Selección de Ubicación (`ubicacion.html`)
Aquí el jugador decide en qué parte de la CDMX abrir su primer puesto.
* **Filtro por Alcaldía (las 16 Alcaldías de la CDMX):** Puedes elegir cualquiera de las 16 alcaldías (desde *Álvaro Obregón* hasta *Xochimilco*).
* **Catálogo de +284 Colonias Oficiales + Buscador Libre (`🔎`):**
  * Si la maestra dice *"prueba con la colonia Roma Norte / Lindavista / Coapa / o cualquier colonia que ella quiera"*, solo la escribes en el buscador y presionas **Seleccionar**.
  * **¿Qué pasa si escribe una colonia rarísima que no está en la lista?** ¡También funciona! El código (`resolverColoniaCDMX` en `js/colonias-cdmx.js`) la crea al instante, le asigna el código postal y perfil de su alcaldía y mueve el **pin naranja con estrella (`★`)** en el mapa de la CDMX.
* **Tarjeta derecha con estrellas (`★★★★★`):** Muestra **Demanda**, **Renta**, **Competencia**, **Flujo de clientes**, **Renta diaria en pesos** y **Clientes potenciales base**.
* **Validación del nombre:** No te deja avanzar si el nombre del negocio tiene menos de 3 letras.

---

### 🫔 Pantalla 3: Configuración del Menú (`menu.html`)
Aquí eligen qué vender y a qué precio antes de abrir el puesto.
* **Fotografías reales (`assets/menu/*.jpg`):** Los 6 tamales (*Verde, Mole, Oaxaqueño, Rajas, Rojo, Chocolate*) y las 3 bebidas (*Champurrado, Atole de Vainilla, Café de Olla*) tienen **fotografías reales optimizadas** guardadas dentro del proyecto (así no dependen de internet externo y nunca se rompen).
* **Activar / Desactivar y botones `+` / `-` de precio:**
  * **Validación importante:** El sistema **no permite** poner un precio igual o menor al costo de producción (ej. si el tamal cuesta `$12` hacerlo, el mínimo permitido es `$13`), ni dejar el menú con 0 productos activos.
* **Panel derecho (Resumen de Apertura):** En cuanto mueves un precio, recalcula sin recargar la página la **Inversión Inicial (`$4,500`)** y la **Ganancia estimada por día**, usando las 3 fórmulas oficiales:
  * `Ingreso Total = Unidades Vendidas × Precio de Venta`
  * `Costos Totales = Insumos + Sueldos de Ayudantes + Renta por Zona`
  * `Ganancia Neta = Ingreso Total − Costos Totales`
* **Botón `🚀 Iniciar negocio`:** Envía los datos al servidor (`POST /api/partidas`), simula el Día 1 y te abre el Dashboard.

---

### 📊 Pantalla 4: Dashboard Principal (`dashboard.html`)
Esta pantalla funciona como una **SPA (Single Page Application)**: tiene una **barra lateral verde a la izquierda** con **8 vistas** que cambian al instante sin recargar toda la página:

#### 1) `📊 Dashboard` (Vista principal)
* **Barra Superior:** Muestra el nombre del negocio, el día actual, el **Dinero disponible**, la **Popularidad (%)**, el número de **Sucursales** y el botón `☀️ Simular Día (+1)`.
* **Barra de Progreso (5 Niveles):** Va subiendo conforme juntas ganancias acumuladas:
  1. *Nivel 1 — Puesto de Barrio* (`$0`)
  2. *Nivel 2 — Negocio Local* (`$5,000`)
  3. *Nivel 3 — Negocio Consolidado* (`$20,000`)
  4. *Nivel 4 — Cadena de Tamales* (`$45,000`)
  5. *Nivel 5 — Imperio del Tamal* (`$80,000`)
* **4 Tarjetas KPI:** `VENTAS HOY`, `COSTOS`, `GANANCIA` y `TAMALES Y BEBIDAS VENDIDOS`.
* **🎮 Recuadro de Simulación Animada (Framework Phaser 3) + 7 Factores Buenos y Malos:**
  * Usa el framework **Phaser 3** (`js/eventos-phaser-cashflow.js`) con carga rápida asíncrona para animar en vivo el puesto en triciclo, el vapor, el local formal (cuando tienes 2+ sucursales) y los clientes caminando.
  * **Los 7 botones debajo del lienzo** permiten disparar en vivo los casos reales que pidió la maestra (y además también salen solos cada 2 días simulados):
    * 🕯️ **Día de la Candelaria (+200 tamales):** Empresa encarga 200 tamales + 80 atoles (`+$5,400`).
    * 🎂 **Pedido de Cumpleaños:** Encargo familiar de una vaporera (`+$2,250`).
    * 📱 **Reseña Viral:** Un influencer graba tu puesto (`+$1,850` y `+7%` popularidad).
    * 🦠 **Gripe Aviar (Pollo):** Encarece insumos y afecta tamales de pollo (`-$1,150`).
    * 🥛 **Huelga en la Leche:** Sube el costo de atoles y champurrado (`-$850`).
    * 🚓 **Patrulla (Sin Permiso):** Entra una patrulla animada con torreta roja/azul porque venció el permiso del triciclo (`-$1,450`).
    * 🌊 **Inundación del Local:** Llueve fuerte y sube el agua en el local formal (`-$1,600`).
* **🧭 Tarjeta del Indicador Estratégico CASHFLOW (¿Cuándo Abandonar o Expandirse?):**
  * Basado en el famoso juego financiero **CASHFLOW** de Robert Kiyosaki.
  * Calcula: **Flujo de Efectivo Diario**, **Gastos Fijos Diarios (Renta + Sueldos)**, **Reserva de Supervivencia** (*cuántos días aguantas sin vender nada*) y **Cobertura de Libertad Financiera (%)**.
  * Tiene un **Semáforo de 3 colores** muy fácil de explicar:
    * 🔴 **ROJO (Abandonar / Reestructurar):** Si tu dinero disponible baja de **`$1,800`** o te quedan **menos de 3 días de reserva**. Te sugiere declarar quiebra/reiniciar (`🏳️ Declarar Quiebra / Reiniciar`) o ajustar precios urgentemente.
    * 🟡 **AMARILLO (Mantenerse — "Carrera de la Rata"):** Si tienes entre **`$1,800` y `$8,999`**. Ganar dinero está bien, pero todavía no conviene abrir otra sucursal porque una inundación o patrulla te podría quebrar.
    * 🟢 **VERDE (Crecer y Expandirse — "Vía Rápida / Fast Track"):** Si tienes **`$9,000` o más**, un Cashflow diario de **`+$1,200` o más** y **8+ días de reserva**. Significa que ya puedes pagar los `$4,500` de una nueva sucursal y todavía te queda colchón contra emergencias.
* **Gráfica de los últimos 7 días:** Compara barras verdes (Ventas) vs. barras amarillas (Ganancias).
* **Tabla de Rendimiento por Sucursal** y **Barra de Acciones** (`Simular siguiente día`, `Contratar ayudante`, `Abrir nueva sucursal`, `Modificar menú`, `Ver reportes`, `Guardar partida`).

#### 2) 👨‍🍳 Modal de «Bolsa de Trabajo y Postulaciones (CDMX)»
Se abre al dar clic en **`👨‍🍳 Contratar ayudante ($600)`** (en el Dashboard) o **`📋 Ver postulaciones y contratar ($600)`** (en Sucursales).
* Permite elegir **para cuál sucursal** contratas y ver quién ya trabaja ahí.
* Muestra **7 postulantes con nombre, foto/avatar, especialidad, colonia y experiencia** (*Doña Lupita Hernández, Carlos "El Rápido", Mariana Xóchitl, Don Roberto, Sofía Morales, Jorge Luis y Elena Vázquez*).
* También trae un formulario abajo por si la maestra quiere **escribir un nombre nuevo** y contratarlo en ese momento.
* **Efecto en el juego:** Cuesta `$600` contratarlo y `$350/día` de sueldo, pero aumenta en **`+65` a `+75` unidades diarias** la capacidad de atención del puesto (si no tienes ayudantes, te topas en 95 tamales/día aunque haya fila).

#### 3) `🏪 Sucursales` y `➕ Crear sucursal`
* En **Sucursales** ves una tarjeta por cada sede activa, con sus ventas, costos, ganancia y la **lista de empleados contratados con nombre y sueldo**.
* En **Crear sucursal** puedes abrir una nueva sede en **cualquiera de las 16 Alcaldías y +284 colonias de la CDMX** (o escribir una colonia libre), llenando dirección y ayudantes iniciales. El servidor valida que tengas los `$4,500` de inversión antes de abrirla.

#### 4) `🫔 Menú`
* Muestra las tarjetas con las **fotografías reales** de todos los productos.
* Puedes modificar precios en vivo, prender/apagar productos o dar clic en **`+ Agregar producto`** para crear un sabor nuevo (ej. *"Tamal de Piña"*) y el botón **`💾 Guardar precios en servidor`** guarda los cambios.

#### 5) `🧾 Ventas`
* Muestra la bitácora detallada de cada venta por fecha, día, sucursal, producto, cantidad y total.
* Tiene un **filtro por sucursal** y botón **`⬇️ Exportar CSV`**.

#### 6) `📈 Reportes`
* **Recomendación estratégica del servidor:** Analiza todas tus colonias y te dice en cuál te conviene abrir la siguiente sucursal y en cuántos días recuperas la inversión (**ROI**).
* Muestra 2 tablas comparativas: **Desglose operativo de tus sucursales activas** (Insumos vs. Sueldos vs. Renta) y **Estudio de mercado de las zonas de CDMX**.
* Trae 3 botones de exportación: **`📄 Descargar JSON`**, **`🗂️ Descargar XML`** y **`📊 Descargar CSV`**.

#### 7) `☁️ Nube y Seguridad` (Clave para el Parcial 3 / Tema 5)
* Muestra el estado del despliegue en **Microsoft Azure App Service (Plan F1 Free • Azure for Students)**.
* Explica los **4 Patrones de Diseño** aplicados y la tabla de **5 controles de seguridad OWASP**.
* **🧪 Prueba Interactiva Anti-XSS:** Trae precargado `<script>alert('hack')</script>Sucursal Reforma =1+1`. Al darle clic a **`Sanitizar`**, la maestra ve en vivo cómo se borran las etiquetas peligrosas.
* **Botón `🛡️ Ejecutar Azure Health Check (/api/health)`:** Consulta el endpoint real `/api/health` del servidor y enseña el JSON de telemetría en vivo.

#### 8) `⚙️ Configuración`
* Permite cambiar el nombre del negocio, guardar en el servidor o cambiar entre las distintas partidas almacenadas.

---

## 📂 3. Acordeón de Archivos: "Si la maestra pregunta dónde está en el código..."

| Si la maestra pregunta por... | Abre este archivo en VS Code / GitHub | Qué responder en 1 frase |
| :--- | :--- | :--- |
| **Pantalla de inicio** | `index.html` | Tiene la portada con el puesto de tamales SVG y el modal de Cargar Partida. |
| **Mapa de CDMX y colonias** | `ubicacion.html`, `js/ubicacion.js` y `js/colonias-cdmx.js` | `colonias-cdmx.js` tiene las 16 alcaldías, 284 colonias y el buscador libre `resolverColoniaCDMX`. |
| **Menú, fotos reales y precios** | `menu.html`, `js/menu.js` y carpeta `assets/menu/` | Las 9 fotos reales están locales en `assets/menu/*.jpg` y `menu.js` valida que `Precio > Costo`. |
| **Animación Phaser 3, Factores y CASHFLOW** | `js/eventos-phaser-cashflow.js` | Aquí están los 7 factores (gripe aviar, patrulla, Candelaria, inundación...), el semáforo CASHFLOW y `Phaser.Game` con `CanvasTexture`. |
| **Dashboard, Postulaciones y Reportes** | `dashboard.html` y `js/dashboard.js` | Controla las 8 vistas SPA, la gráfica de 7 días, el modal de postulantes y la vista de Nube y Seguridad. |
| **Motor cliente y patrones** | `js/app.js` | Implementa el patrón **Module/Singleton (`ImperioApp`)**, **Strategy/Circuit Breaker** y sanitización Anti-XSS. |
| **Servidor, API REST y Seguridad OWASP** | `server.js` e `index.js` | Servidor Node.js 24 con **Repository Pattern (`PartidaRepository`)**, cabeceras **CSP**, **Rate Limiting (180 req/min)**, protección **Path Traversal** y `/api/health`. |
| **Persistencia de datos** | Carpeta `data/` (`partidas.json`, `catalogo.xml`, `historial_ventas.csv`) | Guarda partidas en JSON, catálogo en XML e historial de ventas en CSV (protegido contra CSV Injection). |
| **Despliegue en Microsoft Azure** | `azure-deploy.json`, `web.config`, `Dockerfile` y `.github/workflows/` | Plantilla ARM de Azure (Plan F1 Free, `httpsOnly: true`, `TLS 1.2`) + CI/CD automático en GitHub Actions. |

---

## 🛡️ 4. Banco de 12 Preguntas Difíciles que puede hacer la Maestra (y sus Respuestas Exactas)

1. **P: ¿Por qué eligieron Microsoft Azure y cuánto les costó?**  
   **R:** *Desde el Parcial 1 planeamos Microsoft Azure. Usamos **Azure App Service** con la cuenta académica gratuita (**Azure for Students — Plan F1 Free** y runtime **Node 24 LTS**), así que el costo operativo es **$0.00 MXN** y cualquier persona puede entrar con el enlace `.azurewebsites.net`.*

2. **P: ¿Qué pasa si yo quiero abrir un puesto en una colonia que no sale en los 5 pines del mapa?**  
   **R:** *En `ubicacion.html` y en `Crear sucursal` agregamos un selector con las **16 Alcaldías y 284 colonias de la CDMX** y además un **buscador libre**. Si usted escribe cualquier colonia, el motor `resolverColoniaCDMX` calcula su perfil económico y mueve un pin dinámico naranja (`★`) en el mapa.*

3. **P: ¿En qué momento decide el jugador abandonar el negocio o expandirse? ¿Cuál es su indicador?**  
   **R:** *Nos basamos en el juego **CASHFLOW** de Robert Kiyosaki. Nuestro indicador evalúa **Liquidez, Flujo de Efectivo Diario y Días de Reserva de Supervivencia** (`Dinero / Gastos Fijos`). Si el semáforo se pone en **Rojo** (`< $1,800` o `< 3 días de reserva`) indica que debe reestructurar o **abandonar/declarar quiebra**; en **Amarillo** (`$1,800–$8,999`) debe mantenerse en la Carrera de la Rata; y en **Verde** (`>= $9,000`, `Cashflow >= +$1,200/día` y `>= 8 días de reserva`) entra a la Vía Rápida y es momento seguro para **abrir una nueva sucursal**.*

4. **P: ¿Cómo integraron el framework Phaser y para qué sirve en su proyecto?**  
   **R:** *Integramos **Phaser 3** (`js/eventos-phaser-cashflow.js`) con carga asíncrona para no frenar la página y usando `Phaser.Textures.CanvasTexture` en un lienzo fijo de 220px. Sirve para animar visualmente el puesto, el local formal, el vapor, los clientes y los **7 factores buenos y malos** (como la patrulla con torreta, la lluvia de la inundación o los festejos de Candelaria).*

5. **P: ¿Qué factores buenos y malos pueden afectar al empresario?**  
   **R:** *Tenemos 3 buenos (**Día de la Candelaria con pedido de 200 tamales**, **encargo de cumpleaños** y **reseña viral**) y 4 malos (**Gripe Aviar** que afecta tamales de pollo, **Huelga en la Leche** que sube el costo de atoles, **Patrulla por permiso vencido del triciclo** e **Inundación en el primer local formal**). Además de salir solos al simular días, pusimos botones para probar cada uno en vivo.*

6. **P: ¿Dónde puedo ver a quién contraté como ayudante?**  
   **R:** *Al darle clic a **Contratar ayudante** se abre la **Bolsa de Trabajo y Postulaciones (CDMX)** con 7 candidatos con nombre, experiencia y colonia (más un formulario para registrar a alguien nuevo). Y en la pestaña **Sucursales**, cada tarjeta muestra la lista con los nombres, puestos y sueldos de sus empleados contratados.*

7. **P: ¿De dónde sacaron las imágenes de los tamales? ¿Usaron una API externa?**  
   **R:** *Preferimos guardar **9 fotografías reales optimizadas (~75 KB cada una)** localmente en `assets/menu/` en lugar de una API externa. Así las fotos nunca se caen, cargan rapidísimo en Azure y cumplen con nuestra política de seguridad **Content-Security-Policy (`img-src 'self'`)**.*

8. **P: ¿Qué patrones de diseño aplicaron en el proyecto?**  
   **R:** *Cuatro patrones:*
   1. ***Layered Architecture*** *(separa Presentación, API REST, Lógica Financiera y Datos),*
   2. ***Repository Pattern*** *(`PartidaRepository` en `server.js`),*
   3. ***Strategy y Circuit Breaker*** *(demanda por colonia y respaldo híbrido), y*
   4. ***Module / Singleton*** *(`ImperioApp` en `js/app.js`).*

9. **P: ¿Qué medidas de seguridad web implementaron?**  
   **R:** *Alineados a **OWASP**: cabeceras HTTP (**CSP**, **X-Frame-Options: SAMEORIGIN**, **X-Content-Type-Options: nosniff**), **Rate Limiting** de 180 peticiones/minuto por IP (`HTTP 429`), **sanitización Anti-XSS** en cliente y servidor, protección contra **CSV Formula Injection**, bloqueo de **Path Traversal (`HTTP 403`)**, límite de payload a 512 KB y tráfico cifrado **HTTPS / TLS 1.2** en Microsoft Azure.*

10. **P: ¿Dónde se guardan las partidas y las ventas?**  
    **R:** *En la carpeta `data/` en tres formatos estructurados: `partidas.json` (estado de partidas, sucursales y empleados), `catalogo.xml` (reglas y catálogo en XML) e `historial_ventas.csv` (bitácora exportable a Excel). Además en Azure cuenta con caché en memoria para que nunca falle si el contenedor está en modo solo lectura.*

11. **P: ¿Cómo se actualiza el proyecto en Microsoft Azure cuando hacen un cambio?**  
    **R:** *Mediante **CI/CD con GitHub Actions** (`.github/workflows/`). Al hacer `git push` a `main`, GitHub valida automáticamente la sintaxis en Node 24, verifica la plantilla `azure-deploy.json`, prueba el filtro Anti-XSS y publica directo en Azure App Service.*

12. **P: ¿Cuáles son las fórmulas financieras exactas del simulador?**  
    **R:**
    - `Ingreso Total = Unidades Vendidas × Precio de Venta`
    - `Costos Totales = Costo de Insumos + Sueldos de Ayudantes ($350/día c/u) + Renta Diaria por Zona`
    - `Ganancia Neta = Ingreso Total − Costos Totales`

---

## ✅ 5. Checklist de 2 Minutos Antes de Pasar a Exponer

1. Abre en el navegador el enlace de **Microsoft Azure** (`https://imperio-del-tamal-cdmx.azurewebsites.net`) **2 minutos antes** para que el plan gratuito F1 despierte y esté instantáneo.
2. Ten abierta en otra pestaña la página de **GitHub Actions** (`https://github.com/VictoriaBetancourt/imperio-del-tamal/actions`) para enseñar las palomitas verdes ✅ del despliegue automático a Azure.
3. Ten abierto **VS Code** por si la maestra pide ver `server.js`, `js/eventos-phaser-cashflow.js`, `js/colonias-cdmx.js` o `azure-deploy.json`.
4. **Orden ganador de clics frente a la maestra:**
   1. `index.html` → `Crear nueva partida` → buscar una colonia en `ubicacion.html` (**Madelein**).
   2. Ver las **fotos reales** en `menu.html` → entrar a `dashboard.html` → disparar **Candelaria**, **Gripe Aviar**, **Patrulla** e **Inundación** en **Phaser 3** (**Ángel**).
   3. Explicar **Semáforo CASHFLOW** → abrir **Bolsa de Trabajo** y contratar un postulante → enseñar **Sucursales** → ejecutar **`/api/health`** en **Nube y Seguridad** (**Diego**).
   4. Enseñar **Ventas** → **Reportes Comparativos** (descargar CSV/XML) → enseñar **`azure-deploy.json`** y **GitHub Actions** en verde (**Mitzi**).
