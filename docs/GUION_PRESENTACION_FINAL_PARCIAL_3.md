# 🎬 Guion de Presentación Final — Parcial 3 (Tema 5: Cómputo en la Nube, Patrones y Seguridad)

**Proyecto:** Imperio del Tamal — Simulador de negocio multisucursal en CDMX  
**Asignatura:** Programación Web (`AEB-1055`) • Profesora: Alejandra González Sánchez  
**Equipo 09:** María Victoria Montes Betancourt, Madelein Laura Zamora Navarro, Ángel Androth Tejeda Juárez, Diego Fernández Martínez, Mitzi Cecilia García Esquivel.

---

## 📋 Estructura de la Presentación Final por Rol

| Orden | Integrante | Rol en el Equipo | Qué muestra en pantalla durante la presentación final |
| :---: | :--- | :--- | :--- |
| **1** | **Montes Betancourt María Victoria** | Líder de Proyecto, Integración CI/CD y Fullstack | Muestra el enlace público en la nube funcionando, el pipeline `.github/workflows/deploy-cloud.yml` y la integración de los 5 temas del semestre. |
| **2** | **Zamora Navarro Madelein Laura** | Diseñadora UI/UX y Experiencia Cloud | Muestra el recorrido visual desde `index.html` y `ubicacion.html` (mapa de CDMX) hasta la nueva vista **"☁️ Nube y Seguridad"** en el Dashboard. |
| **3** | **Tejeda Juárez Ángel Androth** | Desarrollador Frontend y Seguridad en Cliente | Muestra `menu.html` y demuestra en vivo en `dashboard.html` (sección **Nube y Seguridad**) la prueba interactiva de **Sanitización Anti-XSS** y el patrón **Module/Singleton**. |
| **4** | **Fernández Martínez Diego** | Desarrollador Backend, Patrones y Seguridad API | Explica los patrones **Repository** y **Strategy**, las cabeceras de seguridad OWASP (`CSP`, `Rate Limiting 180 req/min`) en `server.js` y ejecuta el botón **"🛡️ Ejecutar Health Check y Auditoría"** (`/api/health`). |
| **5** | **García Esquivel Mitzi Cecilia** | Administradora de Persistencia e Infraestructura Cloud | Explica los archivos de despliegue en la nube (`Dockerfile`, `web.config` para Microsoft Azure, `render.yaml`), la persistencia multi-formato (`JSON`, `XML`, `CSV`) y la descarga de reportes comparativos en la nube. |

---

## 🎙️ Diálogos Listos para la Presentación Final (Parcial 3)

---

### 👤 PARTE 1: María Victoria Montes Betancourt
*(Rol: Líder de Proyecto, Integración CI/CD y Desarrolladora Fullstack)*

**🖥️ Qué mostrar en pantalla:**  
Abre el simulador directamente desde el enlace público en la nube (`https://victoriabetancourt.github.io/imperio-del-tamal/` o el servicio en la nube activo) en `index.html`, y muestra brevemente el archivo `.github/workflows/deploy-cloud.yml`.

**🗣️ Diálogo de María Victoria:**
> *"¡Hola profesora Alejandra y compañeros! Somos el **Equipo 09** y hoy presentamos la **Entrega Final del Tercer Parcial (Tema 5: Cómputo en la nube y servicios)** de nuestro proyecto **Imperio del Tamal: Simulador de negocio multisucursal en la CDMX**.*
>
> *Como **Líder de Proyecto**, coordiné la integración final de las cinco etapas que desarrollamos a lo largo del semestre: desde las reglas del negocio y la interfaz con identidad mexicana, hasta la programación del cliente, el servidor con persistencia y hoy su **despliegue en la nube con patrones de diseño y seguridad**.*
>
> *Para que cualquier persona pueda jugar desde su computadora o celular sin instalar nada, implementamos un pipeline de **Integración y Despliegue Continuo (CI/CD)** con **GitHub Actions** (`.github/workflows/deploy-cloud.yml`). Cada vez que hacemos `push` a nuestra rama principal, el pipeline audita automáticamente la sintaxis de nuestros módulos, ejecuta pruebas unitarias sobre el motor financiero y el filtro de seguridad Anti-XSS, y publica el simulador en la nube.*
>
> *A continuación, mi compañera **Madelein** mostrará la experiencia de usuario completa y el nuevo panel de monitoreo en la nube."*

---

### 👤 PARTE 2: Madelein Laura Zamora Navarro
*(Rol: Diseñadora UI/UX y Experiencia Visual)*

**🖥️ Qué mostrar en pantalla:**  
Muestra rápidamente el flujo visual: `index.html` → `ubicacion.html` (seleccionando una colonia en el mapa de la CDMX) → `menu.html` → `dashboard.html` y haz clic en la nueva pestaña **"☁️ Nube y Seguridad"** de la barra lateral izquierda.

**🗣️ Diálogo de Madelein Laura:**
> *"¡Gracias Victoria! Hola profesora, soy **Madelein Zamora**, encargada del **Diseño UI/UX**.*
>
> *Para esta entrega final cuidamos que toda la experiencia visual mantuviera los estándares de usabilidad, accesibilidad y diseño responsivo en cualquier dispositivo desde la nube, conservando nuestra identidad inspirada en la gastronomía de la CDMX con los colores **Verde hoja de tamal (`#1E4D2B`)**, **Amarillo maíz (`#F4C430`)** y **Naranja terracota (`#E25822`)**.*
>
> *Además de las vistas de selección estratégica en el mapa de la CDMX, configuración del menú, sucursales y reportes, para este **Tema 5** diseñamos dentro del tablero principal la nueva vista interactiva **'☁️ Nube y Seguridad'**. En esta pantalla cualquier usuario o evaluador puede visualizar de forma gráfica el estado de salud del servicio en la nube, los cuatro patrones de diseño aplicados y los controles de seguridad activos.*
>
> *Le cedo la palabra a mi compañero **Ángel Androth** para explicar los patrones de diseño en el cliente y la demostración de seguridad contra ataques XSS."*

---

### 👤 PARTE 3: Ángel Androth Tejeda Juárez
*(Rol: Desarrollador Frontend y Seguridad del Lado del Cliente)*

**🖥️ Qué mostrar en pantalla:**  
Dentro de `dashboard.html`, en la pestaña **"☁️ Nube y Seguridad"**, señala las tarjetas de **Patrones de Diseño** y haz clic en el botón **"Sanitizar"** dentro del recuadro **"🧪 Prueba Interactiva de Sanitización Anti-XSS"** para que se vea cómo limpia el `<script>alert('hack')</script>`.

**🗣️ Diálogo de Ángel Androth:**
> *"¡Gracias Madelein! Qué tal profesora, soy **Ángel Androth Tejeda**, **Desarrollador Frontend**.*
>
> *En el lado del cliente aplicamos dos patrones de diseño fundamentales para el despliegue en la nube:*
> 1. *El **Patrón Module y Singleton (`ImperioApp` en `js/app.js`)**, que encapsula todo el estado de la partida y evita exponer variables globales manipulables desde la consola del navegador.*
> 2. *Y el **Patrón Strategy con Circuit Breaker**, que permite que nuestro cliente HTTP (`apiFetch`) se conecte al servidor Node.js cuando está disponible o conmute automáticamente al motor autónomo en la nube estática sin interrumpir la partida del jugador.*
>
> *En cuanto a la **seguridad en el cliente**, implementamos sanitización preventiva contra ataques de **Cross-Site Scripting (DOM-XSS)**. Como podemos ver aquí en la **Prueba Interactiva de Sanitización**, si un usuario malicioso intenta registrar una sucursal o negocio inyectando código como `<script>alert('hack')</script>`, nuestro filtro neutraliza las etiquetas peligrosas antes de insertarlas en el DOM o enviarlas al servidor.*
>
> *Ahora mi compañero **Diego** explicará los patrones y controles de seguridad del lado del servidor."*

---

### 👤 PARTE 4: Diego Fernández Martínez
*(Rol: Desarrollador Backend, Patrones de Diseño y Seguridad API)*

**🖥️ Qué mostrar en pantalla:**  
En la misma vista **"☁️ Nube y Seguridad"** de `dashboard.html`, señala la tabla de **Estándares y Controles de Seguridad Implementados** y haz clic en el botón amarillo **"🛡️ Ejecutar Health Check y Auditoría"** para mostrar la respuesta JSON en vivo del endpoint `GET /api/health` en el recuadro inferior.

**🗣️ Diálogo de Diego:**
> *"¡Gracias Ángel! Hola profesora, soy **Diego Fernández**, **Desarrollador Backend**.*
>
> *Para el **Tema 5**, reforzamos el servidor (`server.js`) aplicando estándares de seguridad **OWASP** y patrones de arquitectura empresarial:*
> - *Implementamos el **Patrón Arquitectura en Capas** y el **Patrón Repository (`PartidaRepository`)**, desacoplando la lógica de simulación financiera de la lectura y escritura en disco.*
> - *En seguridad HTTP, inyectamos cabeceras de protección en cada respuesta del servidor: **Content-Security-Policy (CSP)** para autorizar únicamente scripts propios, **`X-Frame-Options: SAMEORIGIN`** contra Clickjacking y **`X-Content-Type-Options: nosniff`**.*
> - *También programamos un **Rate Limiter en memoria por dirección IP** que permite máximo **180 peticiones por minuto**, devolviendo el código estándar `HTTP 429 Too Many Requests` para mitigar ataques de denegación de servicio (DoS), además de bloquear intentos de **Path Traversal** y limitar el tamaño del payload JSON a 512 KB.*
>
> *Al pulsar **'Ejecutar Health Check y Auditoría'**, consumimos el endpoint estándar de nube **`GET /api/health`**, el cual devuelve en tiempo real la telemetría del servidor, su estado `HEALTHY`, las cabeceras OWASP activas y las partidas sincronizadas.*
>
> *Para finalizar, mi compañera **Mitzi** explicará la infraestructura de contenedores en la nube y la persistencia segura."*

---

### 👤 PARTE 5: Mitzi Cecilia García Esquivel
*(Rol: Administradora de Persistencia e Infraestructura en la Nube)*

**🖥️ Qué mostrar en pantalla:**  
Muestra los archivos `Dockerfile`, `web.config` (Azure) y `render.yaml`, y luego en `dashboard.html` entra a **"📈 Reportes"** y descarga en vivo el reporte en **JSON**, **XML** o **CSV**.

**🗣️ Diálogo de Mitzi Cecilia:**
> *"¡Gracias Diego! Hola profesora, mi nombre es **Mitzi Cecilia García**, responsable de **Persistencia de Datos e Infraestructura en la Nube**.*
>
> *Para garantizar la portabilidad del simulador en distintos proveedores de cómputo en la nube, preparamos la infraestructura como código mediante tres configuraciones estándar:*
> 1. *Un **`Dockerfile`** basado en `node:20-alpine` que aplica el estándar de seguridad de ejecutarse con un usuario sin privilegios root (`USER node`) e integra un `HEALTHCHECK` automático hacia `/api/health`.*
> 2. *El archivo **`web.config`** para despliegue directo en **Microsoft Azure App Service**, tal como lo proyectamos desde nuestro reporte del Parcial 1, donde además removemos la cabecera `X-Powered-By` para no exponer tecnologías internas.*
> 3. *Y el blueprint **`render.yaml`** junto con **GitHub Pages** para disponibilidad pública inmediata.*
>
> *Finalmente, en la capa de persistencia protegimos nuestros archivos **`data/partidas.json`**, **`data/catalogo.xml`** y **`data/historial_ventas.csv`** contra **CSV Formula Injection**, escapando caracteres como `=`, `+`, `-` o `@` antes de exportar los reportes comparativos entre zonas de la CDMX.*
>
> *Con esto el **Equipo 09** entrega **Imperio del Tamal** 100% funcional, seguro, documentado y desplegado en la nube. ¡Muchas gracias profesora por todo el semestre!"*
