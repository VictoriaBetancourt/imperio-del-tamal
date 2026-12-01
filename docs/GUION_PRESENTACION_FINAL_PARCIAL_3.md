# 🎬 Guion Oficial de Presentación Final — Parcial 3 (Equipo 09)

**Proyecto:** Imperio del Tamal — Simulador de negocio multisucursal en CDMX  
**Asignatura:** Programación Web (`AEB-1055`) • Profesora: Alejandra González Sánchez  
**Despliegue en Producción:** Microsoft Azure App Service (`https://imperio-del-tamal-cdmx.azurewebsites.net`)  

> **📌 Nota Importante para el Equipo:** Este guion está diseñado específicamente para que **Madelein, Ángel Androth, Diego y Mitzi** realicen la exposición completa **sin necesidad de la líder (María Victoria)**, cubriendo de forma natural y fluida el 100% de la aplicación, los archivos, Microsoft Azure, Phaser 3, CASHFLOW, las 16 alcaldías, las postulaciones y las fotos reales.

---

## 📋 Reparto Exacto de la Exposición (4 Integrantes — Duración: ~7 a 8 minutos)

| Orden | Integrante | Rol | Qué muestra en pantalla y qué explica |
| :---: | :--- | :--- | :--- |
| **1** | **Zamora Navarro Madelein Laura** | Diseñadora UI/UX y Experiencia Visual | **Bienvenida del equipo**, pantalla de inicio (`index.html`), identidad visual mexicana, **Pantalla 2 (`ubicacion.html`)** con el mapa de CDMX, las **16 Alcaldías (+284 colonias)** y el buscador libre, y **Pantalla 3 (`menu.html`)** con las **9 fotografías reales** de tamales y bebidas. |
| **2** | **Tejeda Juárez Ángel Androth** | Desarrollador Frontend y Animaciones Phaser 3 | Validaciones en el cliente (`menu.html`), patrones de diseño Frontend (**Module/Singleton** y **Strategy**), **escena animada con el framework Phaser 3** (`dashboard.html`) disparando en vivo los **7 factores buenos y malos** (Candelaria, Cumpleaños, Gripe Aviar, Huelga de Leche, Patrulla, Inundación) y la **prueba interactiva Anti-XSS**. |
| **3** | **Fernández Martínez Diego** | Desarrollador Backend, CASHFLOW y Seguridad API | Motor financiero en `server.js` (Node 24 LTS), **Indicador Estratégico CASHFLOW** (Semáforo Verde/Amarillo/Rojo: cuándo abandonar vs. expandirse), **Bolsa de Trabajo y Postulaciones** (contratar candidatos con nombre y puesto), **Crear Sucursal** en cualquier colonia, seguridad OWASP (**CSP, Rate Limiting 180 req/min**) y botón **Azure Health Check (`/api/health`)**. |
| **4** | **García Esquivel Mitzi Cecilia** | Administradora de Persistencia y Microsoft Azure | **Despliegue en Microsoft Azure App Service** (Plan Gratuito F1 Free, `azure-deploy.json`, `web.config`, `index.js`, `Dockerfile` y CI/CD en GitHub Actions), persistencia en `JSON`, `XML` y `CSV` con protección anti **CSV Injection**, vista de **Ventas**, **Reportes Comparativos entre Zonas** con descarga y **cierre final**. |

---

## 🎙️ Diálogos Paso a Paso (Listos para Leer o Practicar)

---

### 👤 PARTE 1: Madelein Laura Zamora Navarro (Aprox. 2 minutos)
*(Rol: Diseñadora UI/UX — Da la bienvenida y muestra Pantallas 1, 2 y 3)*

**🖥️ Qué hacer en pantalla mientras hablas:**
1. Empieza en el link de **Microsoft Azure** en `index.html` (Inicio).
2. Da clic en **"🚀 Crear nueva partida"** para pasar a `ubicacion.html`.
3. En el mapa de la CDMX, haz clic en un pin (ej. *Polanco / Reforma*), luego abre el desplegable de **Alcaldías** para que la maestra vea las **16 Alcaldías**, y escribe una colonia en el buscador (ej. *"Roma Norte"* o *"Lindavista"*) para que vea cómo se mueve el pin naranja `★` y cambian las estrellas.
4. Escribe un nombre de negocio y da clic en **"Continuar ⟶"** para abrir `menu.html` y enseñar las **9 fotos reales** de tamales y bebidas.

**🗣️ Diálogo de Madelein:**
> *"¡Buenos días profesora Alejandra y compañeros! Nosotros somos el **Equipo 09** y hoy le presentamos la entrega final de **Imperio del Tamal**, un simulador web de negocio multisucursal en la Ciudad de México, ya desplegado y funcionando en vivo en **Microsoft Azure App Service**.*
>
> *Soy **Madelein Zamora**, encargada del **Diseño UI/UX**. Desde el inicio nuestro objetivo fue que la aplicación se sintiera como un verdadero simulador gastronómico y no como un formulario tradicional. Por eso en `css/styles.css` aplicamos una identidad visual mexicana: **Verde hoja de tamal (`#1E4D2B`)**, **Amarillo maíz (`#F4C430`)**, **Naranja terracota (`#E25822`)** y fondo crema (`#FFF9F0`), con tipografías **Montserrat** y **Roboto**.*
>
> *Aquí en la **Pantalla 1 (`index.html`)** recibimos al emprendedor con la ilustración del puesto con vapor animado y dos opciones: crear una nueva partida o cargar una guardada desde el servidor.*
>
> *Al entrar a la **Pantalla 2 (`ubicacion.html`)**, implementamos un **mapa interactivo de la CDMX** junto con el catálogo completo de las **16 Alcaldías y más de 280 colonias reales** (`js/colonias-cdmx.js`). Además, agregamos un **buscador libre con autocompletado**: si usted o cualquier jugador escribe cualquier colonia de la ciudad, el sistema la ubica con un pin dinámico en el mapa y actualiza sus estrellas de **Demanda, Renta, Competencia y Flujo de clientes**, así como su renta diaria.*
>
> *Al avanzar a la **Pantalla 3 (`menu.html`)**, integramos **fotografías reales optimizadas** en `assets/menu/` para todos nuestros tamales —Verde, Mole, Oaxaqueño, Rajas, Rojo y Chocolate— y bebidas —Champurrado, Atole de Vainilla y Café de Olla—, almacenadas localmente para cargar rápido en Azure y respetar nuestra seguridad CSP.*
>
> *Ahora mi compañero **Ángel Androth** explicará las validaciones del cliente, las animaciones con el framework **Phaser 3** y los factores del negocio."*

---

### 👤 PARTE 2: Ángel Androth Tejeda Juárez (Aprox. 2 minutos)
*(Rol: Desarrollador Frontend — Muestra Menú, Animaciones Phaser 3, Factores y Anti-XSS)*

**🖥️ Qué hacer en pantalla mientras hablas:**
1. En `menu.html`, mueve el precio de un tamal con `+` / `-` para que se vea cómo se actualiza en vivo la **Ganancia estimada/día** y da clic en **"🚀 Iniciar negocio"** para entrar al Dashboard (`dashboard.html`). *(O abre directamente una partida guardada en `dashboard.html` para que ya haya 2 sucursales y se vea también el Local Formal en Phaser)*.
2. Señala el recuadro de **🎮 Simulación Animada (Framework Phaser 3)** donde se ven el puesto, el vapor, los clientes y el local formal.
3. Haz clic en **2 factores buenos y 2 malos** de los botones de abajo para que la maestra vea las animaciones en vivo:
   - Clic en **🕯️ Día Candelaria (+200 tamales)** → muestra confeti y monedas `+$5,400`.
   - Clic en **🦠 Gripe Aviar (Pollo)** → muestra alerta sanitaria y cómo afecta el costo/venta.
   - Clic en **🚓 Patrulla (Sin Permiso)** → muestra la patrulla entrando animada con su torreta roja y azul.
   - Clic en **🌊 Inundación del Local** → muestra el cielo nublado, la lluvia y el agua subiendo.
4. *(Opcional rápido)* Entra a **"☁️ Nube y Seguridad"** en el menú izquierdo y haz clic en **"Sanitizar"** en la prueba Anti-XSS.

**🗣️ Diálogo de Ángel Androth:**
> *"¡Gracias Madelein! Qué tal profesora, soy **Ángel Androth Tejeda**, **Desarrollador Frontend**.*
>
> *Aquí en `menu.html` aplicamos la lógica del cliente (`js/menu.js`) que valida que ningún precio sea igual o menor a su costo de producción y que al menos un producto esté activo, recalculando al instante la inversión inicial de `$4,500` y la ganancia diaria estimada antes de inaugurar el puesto.*
>
> *Ya dentro del **Dashboard Principal (`dashboard.html`)**, atendimos su observación integrando el **framework Phaser 3** (`js/eventos-phaser-cashflow.js`). Lo configuramos con carga asíncrona para que la página abra en cero milisegundos sin bloquearse y renderizando sobre una **CanvasTexture nativa de Phaser** dentro de un lienzo de altura fija de 220 píxeles.*
>
> *En esta escena animada se ven el puesto en triciclo con su vaporera, el primer local formal cuando el negocio crece y el flujo de clientes. Y aquí debajo integramos **7 factores reales buenos y malos** que afectan al empresario:*
> - *Factores positivos como el **Día de la Candelaria** donde una empresa nos encarga **200 tamales** de golpe, un **pedido de cumpleaños** o una **reseña viral**.*
> - *Y factores negativos como un brote de **Gripe Aviar** que afecta los tamales de pollo, la **Huelga en la Leche** que encarece los atoles, el operativo de la **Patrulla** por permiso vencido en el triciclo —donde vemos entrar la patrulla con torreta animada— y una **Inundación en el local formal** con lluvia y agua subiendo.*
>
> *En arquitectura cliente aplicamos los patrones **Module/Singleton (`ImperioApp`)** y **Strategy con Circuit Breaker**, además de **sanitización preventiva Anti-XSS** para limpiar etiquetas `<script>` en cualquier campo de texto.*
>
> *Ahora mi compañero **Diego** explicará el indicador financiero **CASHFLOW**, las **postulaciones de empleados**, las sucursales y la seguridad del servidor."*

---

### 👤 PARTE 3: Diego Fernández Martínez (Aprox. 2 minutos)
*(Rol: Desarrollador Backend — Muestra CASHFLOW, Bolsa de Trabajo, Sucursales y Seguridad OWASP)*

**🖥️ Qué hacer en pantalla mientras hablas:**
1. En el Dashboard (`dashboard.html`), señala la tarjeta derecha **"🧭 Indicador Estratégico CASHFLOW"** y explica los 3 colores del semáforo (Rojo, Amarillo, Verde).
2. Haz clic en **"👨‍🍳 Contratar ayudante ($600)"** para abrir el modal de **Bolsa de Trabajo y Postulaciones (CDMX)**: muestra los 7 candidatos con su nombre, colonia y experiencia, contrata uno (ej. *Doña Lupita* o *Carlos "El Rápido"*) y señala el formulario inferior para contratar a alguien con nombre personalizado.
3. Entra en el menú izquierdo a **"🏪 Sucursales"** para mostrar que ya aparecen los **nombres y sueldos de cada empleado** en la tarjeta de la sucursal, y luego a **"➕ Crear sucursal"** mostrando las 16 Alcaldías y colonias.
4. Finalmente entra a **"☁️ Nube y Seguridad"** y haz clic en **"🛡️ Ejecutar Azure Health Check (`/api/health`)"** para mostrar la respuesta JSON en vivo del servidor.

**🗣️ Diálogo de Diego:**
> *"¡Gracias Ángel! Hola profesora, soy **Diego Fernández**, **Desarrollador Backend**.*
>
> *Para responder a la pregunta de **en qué momento el empresario decide abandonar o seguir expandiéndose**, investigamos el juego **CASHFLOW** de Robert Kiyosaki y programamos este **Indicador Estratégico CASHFLOW** en el tablero.*
>
> *Nuestro indicador calcula cuatro métricas en tiempo real: el **Flujo de Efectivo Diario (Cashflow)**, los **Gastos Fijos Diarios (renta + sueldos)**, la **Reserva de Supervivencia** —es decir, cuántos días aguanta el negocio sin ventas— y el **Índice de Libertad Financiera**. Con base en esto opera un semáforo objetivo:*
> - *En **🔴 ROJO** (`Liquidez menor a $1,800` o `menos de 3 días de reserva`): indica alerta de quiebra y recomienda reestructurar costos o **abandonar/reiniciar**.*
> - *En **🟡 AMARILLO** (`Liquidez entre $1,800 y $8,999`): estamos en la **Carrera de la Rata**, donde conviene consolidar efectivo antes de asumir más rentas.*
> - *Y en **🟢 VERDE** (`Liquidez mayor o igual a $9,000`, `Cashflow de al menos +$1,200/día` y `8+ días de reserva`): entramos a la **Vía Rápida (Fast Track)**, momento óptimo para pagar los `$4,500` de una nueva sucursal conservando colchón contra crisis.*
>
> *Además, para las contrataciones creamos la **Bolsa de Trabajo y Postulaciones (CDMX)**: al pulsar **Contratar ayudante** vemos a los candidatos postulados con su nombre, colonia, especialidad y sueldo de `$350/día`, e incluso podemos registrar un postulante nuevo al momento. Luego, en la pestaña **Sucursales**, podemos consultar la plantilla exacta de empleados contratados en cada sede.*
>
> *En el servidor (`server.js`, corriendo en **Node.js 24 LTS**), aplicamos los patrones **Arquitectura en Capas** y **Repository (`PartidaRepository`)**, junto con seguridad **OWASP**: cabeceras **CSP**, **X-Frame-Options**, **nosniff**, un **Rate Limiter de 180 peticiones por minuto por IP (`HTTP 429`)**, bloqueo de **Path Traversal (`HTTP 403`)** y el endpoint **`GET /api/health`** que acabamos de ejecutar en vivo.*
>
> *Para cerrar, mi compañera **Mitzi** explicará el despliegue en **Microsoft Azure**, la persistencia y los reportes comparativos."*

---

### 👤 PARTE 4: Mitzi Cecilia García Esquivel (Aprox. 1.5 a 2 minutos)
*(Rol: Administradora de Persistencia y Cloud — Muestra Reportes, Ventas y Microsoft Azure)*

**🖥️ Qué hacer en pantalla mientras hablas:**
1. En el menú izquierdo de `dashboard.html`, entra a **"🧾 Ventas"** y filtra por una sucursal para enseñar el historial detallado.
2. Entra a **"📈 Reportes"** y muestra las dos tablas comparativas (**Sucursales Activas** desglosando Insumos + Sueldos + Renta, y **Comparativa de Zonas de la CDMX** con ROI y recomendación de expansión) y haz clic en **"📊 Descargar CSV"** o **"🗂️ Descargar XML"**.
3. Muestra brevemente en VS Code o GitHub los archivos de infraestructura en la nube: `azure-deploy.json`, `web.config`, `Dockerfile` y la pestaña **GitHub Actions** con los checks verdes ✅ hacia **Microsoft Azure**.

**🗣️ Diálogo de Mitzi Cecilia:**
> *"¡Gracias Diego! Hola profesora, mi nombre es **Mitzi Cecilia García**, responsable de **Persistencia de Datos e Infraestructura en Microsoft Azure**.*
>
> *Para la persistencia de datos del Tema 4 y Tema 5 manejamos tres formatos estructurados sincronizados por nuestro repositorio en el servidor:*
> - **`data/catalogo.xml`**: *estructura en XML los parámetros iniciales, los 5 niveles de crecimiento, las zonas y los productos.*
> - **`data/partidas.json`**: *guarda las partidas activas, sucursales, empleados contratados, historial de 7 días y bitácora de factores.*
> - **`data/historial_ventas.csv`**: *registra cada venta realizada y aplica protección contra **CSV Formula Injection**, neutralizando caracteres como `=`, `+`, `-` o `@` antes de exportar.*
>
> *Aquí en la sección de **Reportes Comparativos** el servidor analiza los costos reales de cada sede (Insumos, Sueldos y Renta), proyecta el Retorno de Inversión en días y recomienda la mejor colonia para expandirnos, permitiendo descargar el reporte en **JSON, XML y CSV**.*
>
> *Por último, para cumplir con el **Tema 5 (Cómputo en la Nube)**, tal como propusimos desde el Parcial 1, desplegamos toda la aplicación en **Microsoft Azure App Service** utilizando la cuenta académica gratuita (**Azure for Students — Plan F1 Free** con runtime **Node.js 24 LTS**).*
>
> *Incluimos Infraestructura como Código con la plantilla ARM **`azure-deploy.json`** —donde forzamos tráfico cifrado **`httpsOnly: true`** y **`TLS 1.2`**—, **`web.config`** sin cabecera `X-Powered-By`, un **`Dockerfile`** seguro con usuario sin privilegios root (`USER node`) y **CI/CD automatizado con GitHub Actions** que audita el código y publica automáticamente cada cambio en Microsoft Azure.*
>
> *Con esto el **Equipo 09** concluye la presentación final de **Imperio del Tamal**. ¡Muchas gracias profesora por su atención y quedamos atentos a sus preguntas!"*
