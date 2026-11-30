# 🎬 Guion de Presentación Final — Parcial 3 (Tema 5: Cómputo en la Nube con Microsoft Azure)

**Proyecto:** Imperio del Tamal — Simulador de negocio multisucursal en CDMX  
**Asignatura:** Programación Web (`AEB-1055`) • Profesora: Alejandra González Sánchez  
**Equipo 09:** María Victoria Montes Betancourt, Madelein Laura Zamora Navarro, Ángel Androth Tejeda Juárez, Diego Fernández Martínez, Mitzi Cecilia García Esquivel.

---

## 📋 Estructura de la Presentación Final por Rol (Enfoque Microsoft Azure)

| Orden | Integrante | Rol en el Equipo | Qué muestra en pantalla durante la presentación final |
| :---: | :--- | :--- | :--- |
| **1** | **Montes Betancourt María Victoria** | Líder de Proyecto, Integración CI/CD y Fullstack | Muestra el simulador desplegado en la nube, el pipeline `.github/workflows/deploy-cloud.yml` hacia **Microsoft Azure** y la integración de los 5 temas del semestre. |
| **2** | **Zamora Navarro Madelein Laura** | Diseñadora UI/UX y Experiencia Cloud | Muestra el recorrido visual (`index.html` → `ubicacion.html` → `menu.html` → `dashboard.html`) y abre la pestaña **"☁️ Nube y Seguridad (Microsoft Azure)"** en el Dashboard. |
| **3** | **Tejeda Juárez Ángel Androth** | Desarrollador Frontend y Seguridad en Cliente | Explica los patrones **Module/Singleton** y **Strategy con Circuit Breaker** en `js/app.js` y demuestra en vivo el botón **"Sanitizar"** de la **Prueba Interactiva Anti-XSS**. |
| **4** | **Fernández Martínez Diego** | Desarrollador Backend, Patrones y Seguridad API | Explica los patrones **Layered Architecture** y **Repository**, las cabeceras OWASP (`CSP`, `Rate Limiting 180 req/min`) en `server.js` y ejecuta **"🛡️ Ejecutar Azure Health Check (/api/health)"**. |
| **5** | **García Esquivel Mitzi Cecilia** | Administradora de Persistencia e Infraestructura Azure | Muestra los manifiestos de **Microsoft Azure** (`azure-deploy.json` ARM Template, `web.config`, `Dockerfile`), la protección contra **CSV Formula Injection** y la exportación en `JSON`, `XML` y `CSV`. |

---

## 🎙️ Diálogos Listos para la Presentación Final (Parcial 3)

---

### 👤 PARTE 1: María Victoria Montes Betancourt
*(Rol: Líder de Proyecto, Integración CI/CD y Desarrolladora Fullstack)*

**🖥️ Qué mostrar en pantalla:**  
Abre el simulador en el navegador en `index.html` y muestra en VS Code el archivo `.github/workflows/deploy-cloud.yml`.

**🗣️ Diálogo de María Victoria:**
> *"¡Hola profesora Alejandra y compañeros! Somos el **Equipo 09** y hoy presentamos la **Entrega Final del Tercer Parcial (Tema 5: Cómputo en la nube y servicios)** de nuestro proyecto **Imperio del Tamal: Simulador de negocio multisucursal en la CDMX**.*
>
> *Como **Líder de Proyecto**, coordiné la integración final de todas las etapas que construimos en el semestre: desde las reglas del negocio y la interfaz web con identidad mexicana, hasta la programación del cliente, el servidor con persistencia y hoy su **despliegue en la nube con Microsoft Azure, patrones de diseño y seguridad web**.*
>
> *Tal como lo proyectamos desde nuestro reporte del Parcial 1, configuramos nuestra arquitectura para **Microsoft Azure App Service** bajo el plan académico gratuito **F1 Free (Azure for Students)**. Además, automatizamos la entrega mediante un pipeline de **CI/CD con GitHub Actions** (`.github/workflows/deploy-cloud.yml`), el cual en cada `git push` valida la plantilla ARM de Azure, audita la sintaxis de Node.js, ejecuta pruebas del filtro de seguridad Anti-XSS y publica la aplicación para que cualquier persona pueda jugarla desde internet.*
>
> *A continuación, mi compañera **Madelein** mostrará la experiencia de usuario y el nuevo panel de monitoreo de Microsoft Azure."*

---

### 👤 PARTE 2: Madelein Laura Zamora Navarro
*(Rol: Diseñadora UI/UX y Experiencia Visual)*

**🖥️ Qué mostrar en pantalla:**  
Muestra rápidamente el flujo visual: `index.html` → `ubicacion.html` (seleccionando una colonia en el mapa de la CDMX) → `menu.html` → `dashboard.html` y haz clic en la pestaña **"☁️ Nube y Seguridad"** de la barra lateral izquierda.

**🗣️ Diálogo de Madelein Laura:**
> *"¡Gracias Victoria! Hola profesora, soy **Madelein Zamora**, encargada del **Diseño UI/UX**.*
>
> *Para esta entrega final cuidamos que toda la interfaz mantuviera los estándares de usabilidad, accesibilidad y diseño responsivo desde cualquier dispositivo conectado a la nube, conservando nuestra identidad inspirada en la gastronomía de la CDMX con los colores **Verde hoja de tamal (`#1E4D2B`)**, **Amarillo maíz (`#F4C430`)** y **Naranja terracota (`#E25822`)**.*
>
> *Además de las pantallas del mapa interactivo de la CDMX, configuración del menú, administración de sucursales y reportes, para este **Tema 5** diseñamos dentro del tablero principal la vista **'☁️ Microsoft Azure Cloud, Patrones de Diseño y Seguridad'**. Desde aquí cualquier usuario o evaluador puede consultar visualmente el estado de salud de nuestra instancia en **Microsoft Azure App Service**, los cuatro patrones de diseño implementados y los controles de seguridad OWASP.*
>
> *Le cedo la palabra a mi compañero **Ángel Androth** para explicar los patrones de diseño en el cliente y la demostración en vivo contra ataques XSS."*

---

### 👤 PARTE 3: Ángel Androth Tejeda Juárez
*(Rol: Desarrollador Frontend y Seguridad del Lado del Cliente)*

**🖥️ Qué mostrar en pantalla:**  
Dentro de `dashboard.html`, en la pestaña **"☁️ Nube y Seguridad"**, señala las tarjetas de **Patrones de Diseño** y haz clic en el botón **"Sanitizar"** dentro del recuadro **"🧪 Prueba Interactiva de Sanitización Anti-XSS"** para que se vea cómo limpia el `<script>alert('hack')</script>`.

**🗣️ Diálogo de Ángel Androth:**
> *"¡Gracias Madelein! Qué tal profesora, soy **Ángel Androth Tejeda**, **Desarrollador Frontend**.*
>
> *En la capa del cliente implementamos dos patrones de diseño clave para aplicaciones desplegadas en la nube:*
> 1. *El **Patrón Module y Singleton (`ImperioApp` en `js/app.js`)**, que encapsula el estado del negocio en una clausura segura y evita exponer variables globales en el navegador.*
> 2. *Y el **Patrón Strategy con Circuit Breaker**, que calcula la elasticidad de la demanda según cada colonia de la CDMX y garantiza alta disponibilidad si la instancia gratuita F1 de Azure entra en reposo.*
>
> *En cuanto a la **seguridad en el cliente y las animaciones con Phaser 3**, integramos el framework **Phaser 3 (`js/eventos-phaser-cashflow.js`)** en el Dashboard para animar en vivo nuestro puesto de tamales, el local formal, los clientes caminando y los **factores externos buenos y malos** que afectan al empresario: desde un pedido corporativo de **200 tamales por el Día de la Candelaria** o un **encargo de cumpleaños**, hasta crisis como un brote de **Gripe Aviar** que afecta los tamales de pollo, un alza por **Huelga en la Leche** que encarece los atoles, un operativo de **Patrulla por permiso vencido** en el triciclo o una **Inundación en el primer local formal**.*

*Además, programamos sanitización preventiva contra ataques de **Cross-Site Scripting (DOM-XSS)** en todas las entradas del usuario.*
>
> *Ahora mi compañero **Diego** explicará los patrones y controles de seguridad del servidor en Azure."*

---

### 👤 PARTE 4: Diego Fernández Martínez
*(Rol: Desarrollador Backend, Patrones de Diseño y Seguridad API)*

**🖥️ Qué mostrar en pantalla:**  
En la misma vista **"☁️ Nube y Seguridad"** de `dashboard.html`, señala la tabla de **Estándares y Controles de Seguridad Implementados** y haz clic en el botón amarillo **"🛡️ Ejecutar Azure Health Check (/api/health)"** para mostrar la telemetría JSON en el recuadro inferior.

**🗣️ Diálogo de Diego:**
> *"¡Gracias Ángel! Hola profesora, soy **Diego Fernández**, **Desarrollador Backend**.*
>
> *Para el **Tema 5**, blindamos el servidor (`server.js`) aplicando estándares **OWASP Top 10** y patrones de arquitectura en la nube:*
> - *Aplicamos el **Patrón Arquitectura en Capas** y el **Patrón Repository (`PartidaRepository`)**, desacoplando el motor financiero de la lectura y escritura de archivos.*
> - *En seguridad HTTP, inyectamos cabeceras obligatorias en todas las respuestas: **Content-Security-Policy (CSP)**, **`X-Frame-Options: SAMEORIGIN`** contra Clickjacking y **`X-Content-Type-Options: nosniff`**.*
> - *Además, implementamos un **Rate Limiter por dirección IP** de **180 peticiones por minuto** que devuelve el código estándar `HTTP 429 Too Many Requests` para prevenir ataques de denegación de servicio (DoS), junto con protección contra **Path Traversal** y límite de payload JSON de 512 KB.*
>
> *Al pulsar **'Ejecutar Azure Health Check'**, consultamos nuestro endpoint **`GET /api/health`**, que es la ruta estándar que **Microsoft Azure App Service** monitorea para comprobar que el servicio está `HEALTHY`, con certificado TLS 1.2 activo y las partidas sincronizadas.*

*También programamos en el Dashboard el **Indicador Estratégico basado en el juego CASHFLOW de Robert Kiyosaki**: un semáforo financiero que calcula el Flujo de Efectivo Neto, los Gastos Fijos y los Días de Reserva de Supervivencia para indicarle objetivamente al empresario en qué momento debe **Abandonar o Declarar Quiebra** (cuando su liquidez cae debajo de `$1,800` o menos de 3 días de reserva), cuándo mantenerse en la **Carrera de la Rata** consolidando efectivo, y cuándo entrar a la **Vía Rápida (Fast Track)** para crecer y abrir una nueva sucursal (`Liquidez >= $9,000` y `+8 días de reserva`).*
>
> *Para cerrar, mi compañera **Mitzi** explicará las plantillas de infraestructura de Microsoft Azure y la persistencia segura."*

---

### 👤 PARTE 5: Mitzi Cecilia García Esquivel
*(Rol: Administradora de Persistencia e Infraestructura en Microsoft Azure)*

**🖥️ Qué mostrar en pantalla:**  
Muestra en VS Code los archivos `azure-deploy.json`, `web.config` y `Dockerfile`, y luego en `dashboard.html` entra a **"📈 Reportes"** y descarga en vivo un reporte en **JSON**, **XML** o **CSV**.

**🗣️ Diálogo de Mitzi Cecilia:**
> *"¡Gracias Diego! Hola profesora, mi nombre es **Mitzi Cecilia García**, responsable de **Persistencia de Datos e Infraestructura en Microsoft Azure**.*
>
> *Para estructurar nuestro despliegue en **Microsoft Azure** aplicando Infraestructura como Código (IaC), creamos tres manifiestos oficiales en la raíz del proyecto:*
> 1. *El archivo **`azure-deploy.json`**, que es una plantilla oficial de **Azure Resource Manager (ARM)**. Define nuestro Plan de App Service en la capa gratuita **F1 Free (Azure for Students)** con runtime Node.js 20 LTS, fuerza el tráfico cifrado con `httpsOnly: true` y `minTlsVersion: 1.2`, deshabilita FTPS inseguro y vincula el monitoreo automático a `/api/health`.*
> 2. *El archivo **`web.config`** para **Azure App Service (IISNode)**, donde configuramos las reglas de enrutamiento hacia `server.js` y eliminamos la cabecera `X-Powered-By` para no exponer información interna del servidor.*
> 3. *Y nuestro **`Dockerfile`** basado en `node:20-alpine` con usuario sin privilegios root (`USER node`) para despliegue en **Azure Container Apps**.*
>
> *Finalmente, en la capa de datos protegimos nuestros archivos **`data/partidas.json`**, **`data/catalogo.xml`** y **`data/historial_ventas.csv`** contra ataques de **CSV Formula Injection**, neutralizando caracteres como `=`, `+`, `-` o `@` antes de exportar los reportes comparativos entre zonas de la CDMX.*
>
> *Con esto el **Equipo 09** concluye la entrega final de **Imperio del Tamal** desplegado en la nube. ¡Muchas gracias profesora por su guía durante el semestre!"*
