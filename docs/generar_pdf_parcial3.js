/**
 * Generador nativo de PDF para el Reporte Final del Parcial 3 (Tema 5: Cómputo en la Nube y Servicios)
 * Imperio del Tamal (Equipo 09 - TESE).
 */
const fs = require('fs');
const path = require('path');

const OUTPUT_PDF = path.join(__dirname, 'Reporte_Final_Parcial_3_Imperio_del_Tamal.pdf');

const WIN_ANSI_MAP = {
    'á': '\\341', 'é': '\\351', 'í': '\\355', 'ó': '\\363', 'ú': '\\372',
    'Á': '\\301', 'É': '\\311', 'Í': '\\315', 'Ó': '\\323', 'Ú': '\\332',
    'ñ': '\\361', 'Ñ': '\\321', 'ü': '\\374', 'Ü': '\\334',
    '¡': '\\241', '¿': '\\277', '•': '\\225', '—': '\\227', '–': '\\226',
    '“': '\\223', '”': '\\224', '‘': '\\221', '’': '\\222', '°': '\\260',
    '×': '\\327', '−': '-'
};

function escapePDFText(str) {
    let out = '';
    for (const ch of String(str || '')) {
        if (ch === '\\') out += '\\\\';
        else if (ch === '(') out += '\\(';
        else if (ch === ')') out += '\\)';
        else if (WIN_ANSI_MAP[ch]) out += WIN_ANSI_MAP[ch];
        else if (ch.charCodeAt(0) >= 32 && ch.charCodeAt(0) <= 126) out += ch;
        else out += ' ';
    }
    return out;
}

function estimateWidth(str, fontSize, bold = false) {
    let w = 0;
    for (const ch of String(str || '')) {
        if ('il.,:;|!I1 '.includes(ch)) w += 0.28;
        else if ('mwMW@%'.includes(ch)) w += 0.82;
        else if (ch === ch.toUpperCase() && ch !== ch.toLowerCase()) w += 0.68;
        else w += 0.53;
    }
    return w * fontSize * (bold ? 1.05 : 1.0);
}

function wrapText(text, maxWidth, fontSize, bold = false) {
    const words = String(text || '').split(/\s+/);
    const lines = [];
    let current = '';

    for (const word of words) {
        const candidate = current ? `${current} ${word}` : word;
        if (estimateWidth(candidate, fontSize, bold) <= maxWidth) {
            current = candidate;
        } else {
            if (current) lines.push(current);
            current = word;
        }
    }
    if (current) lines.push(current);
    return lines.length ? lines : [''];
}

class PDFBuilder {
    constructor() {
        this.pages = [];
        this.currentOps = [];
        this.pageWidth = 612;
        this.pageHeight = 792;
        this.marginLeft = 56;
        this.marginRight = 56;
        this.contentWidth = 612 - 112;
        this.y = 720;
        this.newPage();
    }

    newPage() {
        if (this.currentOps.length > 0) {
            this.pages.push(this.currentOps.join('\n'));
        }
        this.currentOps = [];
        this.rectStroke(28, 28, 556, 736, [0.15, 0.15, 0.15], 0.8);
        this.y = 725;
    }

    ensureSpace(neededHeight) {
        if (this.y - neededHeight < 52) {
            this.newPage();
        }
    }

    rectStroke(x, y, w, h, rgb, lineWidth = 1) {
        this.currentOps.push(
            `${lineWidth.toFixed(2)} w ${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} RG ${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re S`
        );
    }

    rectFillStroke(x, y, w, h, fillRgb, strokeRgb, lineWidth = 0.8) {
        this.currentOps.push(
            `${lineWidth.toFixed(2)} w ${fillRgb[0].toFixed(3)} ${fillRgb[1].toFixed(3)} ${fillRgb[2].toFixed(3)} rg ${strokeRgb[0].toFixed(3)} ${strokeRgb[1].toFixed(3)} ${strokeRgb[2].toFixed(3)} RG ${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re B`
        );
    }

    text(str, x, y, size = 11, font = 'F1', rgb = [0, 0, 0]) {
        this.currentOps.push(
            `BT /${font} ${size} Tf ${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} rg ${x.toFixed(1)} ${y.toFixed(1)} Td (${escapePDFText(str)}) Tj ET`
        );
    }

    centerText(str, y, size = 12, font = 'F1', rgb = [0, 0, 0]) {
        const w = estimateWidth(str, size, font === 'F2');
        const x = (this.pageWidth - w) / 2;
        this.text(str, x, y, size, font, rgb);
    }

    headingBlue(str, size = 12.5) {
        this.ensureSpace(32);
        this.y -= 10;
        const lines = wrapText(str, this.contentWidth, size, true);
        for (const line of lines) {
            this.text(line, this.marginLeft, this.y, size, 'F2', [0.12, 0.35, 0.49]);
            this.y -= size + 5;
        }
        this.y -= 4;
    }

    subHeadingGreen(str, size = 11.5) {
        this.ensureSpace(26);
        this.y -= 6;
        this.text(str, this.marginLeft, this.y, size, 'F2', [0.118, 0.302, 0.169]);
        this.y -= size + 6;
    }

    paragraph(str, size = 10.5, indent = 0, boldPrefix = '') {
        const fullText = boldPrefix ? `${boldPrefix} ${str}` : str;
        const lines = wrapText(fullText, this.contentWidth - indent, size, false);
        this.ensureSpace(lines.length * (size + 4) + 8);

        lines.forEach((line, idx) => {
            if (idx === 0 && boldPrefix && line.startsWith(boldPrefix)) {
                this.text(boldPrefix, this.marginLeft + indent, this.y, size, 'F2', [0, 0, 0]);
                const offset = estimateWidth(boldPrefix + ' ', size, true);
                const rest = line.slice(boldPrefix.length).trimStart();
                this.text(rest, this.marginLeft + indent + offset, this.y, size, 'F1', [0, 0, 0]);
            } else {
                this.text(line, this.marginLeft + indent, this.y, size, 'F1', [0, 0, 0]);
            }
            this.y -= size + 4.5;
        });
        this.y -= 5;
    }

    bullet(boldTitle, textStr, size = 10.2) {
        this.paragraph(textStr, size, 14, `• ${boldTitle}`);
    }

    infoBox(lines) {
        const h = lines.length * 15 + 14;
        this.ensureSpace(h + 10);
        this.rectFillStroke(this.marginLeft + 15, this.y - h + 6, this.contentWidth - 30, h, [0.95, 0.97, 1.0], [0.12, 0.35, 0.49], 0.8);
        let cy = this.y - 10;
        for (const l of lines) {
            this.centerText(l, cy, 10.2, 'F2', [0.12, 0.35, 0.49]);
            cy -= 15;
        }
        this.y -= h + 10;
    }

    table(headers, rows, colWidths) {
        const fontSize = 9.2;
        const lineHeight = 12.5;
        const headerH = 20;

        this.ensureSpace(headerH + 35);
        let cx = this.marginLeft;
        headers.forEach((h, i) => {
            const w = colWidths[i];
            this.rectFillStroke(cx, this.y - headerH, w, headerH, [0.08, 0.36, 0.48], [0.55, 0.75, 0.88], 0.7);
            this.text(h, cx + 6, this.y - 13.5, 9.5, 'F2', [1, 1, 1]);
            cx += w;
        });
        this.y -= headerH;

        for (const row of rows) {
            const wrappedCells = row.map((cell, i) => wrapText(cell, colWidths[i] - 12, fontSize, i === 0));
            const maxLines = Math.max(...wrappedCells.map((lines) => lines.length));
            const rowH = maxLines * lineHeight + 10;

            if (this.y - rowH < 48) {
                this.newPage();
            }

            let rx = this.marginLeft;
            wrappedCells.forEach((lines, i) => {
                const w = colWidths[i];
                this.rectFillStroke(rx, this.y - rowH, w, rowH, [0.89, 0.95, 0.98], [0.55, 0.75, 0.88], 0.6);
                let ty = this.y - 12;
                lines.forEach((line) => {
                    this.text(line, rx + 6, ty, fontSize, i === 0 ? 'F2' : 'F1', [0.05, 0.05, 0.05]);
                    ty -= lineHeight;
                });
                rx += w;
            });
            this.y -= rowH;
        }
        this.y -= 12;
    }

    save(filepath) {
        if (this.currentOps.length > 0) {
            this.pages.push(this.currentOps.join('\n'));
        }

        const objects = [];
        const addObj = (content) => {
            objects.push(content);
            return objects.length;
        };

        addObj('<< /Type /Catalog /Pages 2 0 R >>');
        addObj('');
        addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
        addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');

        const pageIds = [];
        for (const contentStream of this.pages) {
            const streamId = addObj(
                `<< /Length ${Buffer.byteLength(contentStream, 'binary')} >>\nstream\n${contentStream}\nendstream`
            );
            const pageId = addObj(
                `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${streamId} 0 R >>`
            );
            pageIds.push(`${pageId} 0 R`);
        }

        objects[1] = `<< /Type /Pages /Kids [${pageIds.join(' ')}] /Count ${pageIds.length} >>`;

        let pdf = '%PDF-1.4\n';
        const offsets = [0];
        objects.forEach((obj, idx) => {
            offsets.push(Buffer.byteLength(pdf, 'binary'));
            pdf += `${idx + 1} 0 obj\n${obj}\nendobj\n`;
        });

        const xrefStart = Buffer.byteLength(pdf, 'binary');
        pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
        for (let i = 1; i <= objects.length; i++) {
            pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
        }
        pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

        fs.writeFileSync(filepath, Buffer.from(pdf, 'binary'));
    }
}

const pdf = new PDFBuilder();

// ============================================================================
// PÁGINA 1: PORTADA OFICIAL TESE (PARCIAL 3 - TEMA 5 ENTREGA FINAL)
// ============================================================================
pdf.rectFillStroke(486, 668, 72, 78, [1, 1, 1], [0.8, 0.1, 0.1], 1.5);
pdf.rectStroke(496, 678, 52, 58, [0.8, 0.1, 0.1], 1.0);
pdf.text('DE ESTUDIOS', 498, 738, 6.5, 'F2', [0.8, 0.1, 0.1]);
pdf.text('TESE', 510, 704, 11, 'F2', [0.8, 0.1, 0.1]);
pdf.text('DE ECATEPEC', 498, 670, 6.5, 'F2', [0.8, 0.1, 0.1]);

pdf.centerText('Tecnológico de Estudios Superiores', 685, 19, 'F1');
pdf.centerText('de Ecatepec.', 658, 19, 'F1');
pdf.centerText('División de Ingeniería en Sistemas Computacionales.', 632, 13.5, 'F1');

pdf.centerText('Programación Web (AEB-1055).', 575, 16, 'F1');
pdf.centerText('Profesora: Alejandra González Sánchez.', 545, 16, 'F1');

pdf.centerText('Proyecto: Imperio del Tamal.', 485, 16.5, 'F2');
pdf.centerText('Simulador de negocio multisucursal en CDMX.', 460, 16.5, 'F2');
pdf.centerText('Reporte Final de Entrega — Parcial 3 (Tema 5):', 432, 15, 'F2');
pdf.centerText('Cómputo en la Nube y Servicios, Patrones de Diseño,', 410, 13.5, 'F1');
pdf.centerText('Estándares Web, Consideraciones de Seguridad e Integración Final.', 390, 13.5, 'F1');

pdf.centerText('Integrantes (Equipo 09):', 330, 15.5, 'F2');
pdf.centerText('Fernández Martínez Diego (202110011).', 298, 14, 'F1');
pdf.centerText('García Esquivel Mitzi Cecilia (202121190).', 270, 14, 'F1');
pdf.centerText('Montes Betancourt María Victoria (202121271).', 242, 14, 'F1');
pdf.centerText('Tejeda Juárez Ángel Androth (202210130).', 214, 14, 'F1');
pdf.centerText('Zamora Navarro Madelein Laura T (202120404).', 186, 14, 'F1');

// ============================================================================
// PÁGINA 2: TEMA 5 — ARQUITECTURA DE CÓMPUTO EN LA NUBE Y SERVICIOS
// ============================================================================
pdf.newPage();
pdf.headingBlue('PARTE 1: TEMA 5. ARQUITECTURA DE CÓMPUTO EN LA NUBE Y SERVICIOS');
pdf.paragraph(
    'Para la entrega final del semestre (Parcial 3 - Tema 5), el Equipo 09 desplegó el simulador Imperio del Tamal en servicios en la nube integrando el trabajo de frontend, backend y persistencia de datos, dejando el juego accesible públicamente a través de internet para cualquier usuario.'
);

pdf.subHeadingGreen('1.1 Modelo de Despliegue Híbrido en la Nube (PaaS + CDN + CI/CD)');
pdf.paragraph(
    'La arquitectura en la nube fue diseñada bajo un esquema de alta disponibilidad que combina distribución global por CDN con infraestructura de contenedores y plataforma como servicio (PaaS):'
);

pdf.table(
    ['Servicio / Componente Cloud', 'Archivo de Configuración', 'Función dentro de la Arquitectura en la Nube'],
    [
        [
            'GitHub Pages CDN +\nGitHub Actions CI/CD',
            '.github/workflows/\ndeploy-cloud.yml',
            'Pipeline automatizado que en cada git push valida la sintaxis de Node.js, ejecuta pruebas de seguridad Anti-XSS y publica el simulador en https://victoriabetancourt.github.io/imperio-del-tamal/.'
        ],
        [
            'Microsoft Azure App Service\n(PaaS Cloud)',
            'web.config y\npackage.json',
            'Configuración de servidor IISNode para alojar la API REST de Node.js en Microsoft Azure (conforme a la arquitectura planeada en el Tema 1), ocultando cabeceras internas X-Powered-By.'
        ],
        [
            'Contenedor Docker Cloud\n(Azure / Render)',
            'Dockerfile,\n.dockerignore y\nrender.yaml',
            'Imagen ligera basada en node:20-alpine que empaqueta el servidor y la capa de datos (JSON, XML, CSV), ejecutándose con usuario sin privilegios root y monitoreo HEALTHCHECK.'
        ],
        [
            'Cloud Health Check Service\n(Telemetría REST)',
            'server.js\n(GET /api/health)',
            'Endpoint estándar de monitoreo en la nube que reporta en tiempo real el estado HEALTHY del servicio, tiempo de actividad (uptime), cabeceras OWASP activas y estado de la persistencia.'
        ]
    ],
    [135, 115, 250]
);

pdf.subHeadingGreen('1.2 Flujo del Pipeline de Integración y Despliegue Continuo (CI/CD)');
pdf.infoBox([
    '1. Push a GitHub (main)  -->  2. GitHub Actions CI: Auditoria de Sintaxis y Seguridad OWASP',
    '3. Pruebas Unitarias del Motor Financiero  -->  4. Despliegue Automatico en la Nube (CDN / PaaS)'
]);
pdf.paragraph(
    'Además, se integró dentro de la Pantalla 4 (dashboard.html) la nueva vista interactiva "Nube y Seguridad", desde la cual cualquier usuario o evaluador puede ejecutar en vivo el Health Check (/api/health) y auditar la telemetría del servicio desplegado.'
);

// ============================================================================
// PÁGINA 3: PATRONES DE DISEÑO Y ESTÁNDARES APLICADOS
// ============================================================================
pdf.newPage();
pdf.headingBlue('PARTE 2: PATRONES DE DISEÑO Y ESTÁNDARES DE INGENIERÍA WEB');
pdf.paragraph(
    'Con el fin de garantizar que el código fuente integrado por los cinco miembros del equipo sea mantenible, escalable y tolerante a fallos en entornos de nube, se aplicaron cuatro patrones de diseño de software:'
);

pdf.table(
    ['Patrón de Diseño', 'Módulo donde se Aplica', 'Justificación Técnica y Beneficio en la Nube'],
    [
        [
            '1. Arquitectura en Capas\n(Layered Architecture)',
            'Estructura global:\nPresentación, API REST,\nDominio y Datos',
            'Separa la interfaz de usuario (HTML5/CSS3), los controladores HTTP, el motor matemático de simulación y el acceso a datos. Permite escalar o sustituir cualquier capa sin romper las demás.'
        ],
        [
            '2. Patrón Repository\n(PartidaRepository)',
            'server.js\n(Capa de Persistencia)',
            'Encapsula las operaciones de lectura, escritura y sincronización atómica sobre los archivos estructurados data/partidas.json, data/catalogo.xml y data/historial_ventas.csv.'
        ],
        [
            '3. Patrón Strategy &\nCircuit Breaker',
            'js/app.js y server.js\n(Motor Híbrido)',
            'Por un lado calcula polimórficamente la demanda según la elasticidad de cada colonia de CDMX; por otro, conmuta automáticamente al motor local si el usuario accede desde un CDN estático.'
        ],
        [
            '4. Patrón Module /\nSingleton (ImperioApp)',
            'js/app.js\n(Estado del Cliente)',
            'Utiliza una expresión de función ejecutada inmediatamente (IIFE) para mantener una única instancia segura del estado del negocio y evitar variables globales expuestas.'
        ]
    ],
    [135, 120, 245]
);

pdf.subHeadingGreen('2.1 Estándares Web Cumplidos');
pdf.bullet('Estándar RESTful y Códigos de Estado HTTP:', 'Uso semántico de verbos GET, POST, PUT y DELETE con respuestas estandarizadas JSON (200 OK, 201 Created, 400 Bad Request, 403 Forbidden, 404 Not Found, 429 Too Many Requests).');
pdf.bullet('Interoperabilidad de Datos Multi-formato:', 'Cumplimiento simultáneo de los estándares RFC 8259 (JSON), W3C XML 1.0 (catalogo.xml y exportación XML) y RFC 4180 (archivos CSV compatibles con Excel).');
pdf.bullet('HTML5 Semántico y Diseño Responsivo:', 'Uso de etiquetas semánticas (<header>, <aside>, <main>, <section>, <article>), atributos ARIA para accesibilidad y adaptabilidad móvil mediante CSS Grid y Flexbox.');

// ============================================================================
// PÁGINA 4: CONSIDERACIONES Y CONTROLES DE SEGURIDAD (OWASP)
// ============================================================================
pdf.newPage();
pdf.headingBlue('PARTE 3: CONSIDERACIONES Y CONTROLES DE SEGURIDAD EN LA NUBE');
pdf.paragraph(
    'Al exponer una aplicación web en internet mediante servicios en la nube, es indispensable proteger tanto al servidor como a los usuarios finales. Se implementaron seis mecanismos de defensa alineados con las buenas prácticas de OWASP:'
);

pdf.table(
    ['Amenaza / Riesgo Web', 'Mecanismo de Seguridad Implementado', 'Ubicación en el Proyecto'],
    [
        [
            '1. Cross-Site Scripting\n(XSS Reflejado y DOM)',
            'Sanitización estricta de entradas en cliente y servidor (sanitizarTexto y sanitizarHTML) que elimina etiquetas <script>, eventos inline (onload, onclick) y esquemas javascript:, complementada con Content-Security-Policy (CSP).',
            'server.js, js/app.js y\nsimulador interactivo en\ndashboard.html'
        ],
        [
            '2. Denegación de Servicio\n(DoS) y Fuerza Bruta',
            'Rate Limiting en memoria por dirección IP (verificarRateLimit) que restringe el tráfico a 180 peticiones por minuto, exponiendo cabeceras X-RateLimit-Remaining y bloqueando excesos con HTTP 429.',
            'server.js\n(Middleware API REST)'
        ],
        [
            '3. Inyección de Fórmulas\nen Reportes (CSV Injection)',
            'Prefijado y neutralización automática de celdas que inicien con caracteres ejecutables (=, +, -, @) antes de escribir en data/historial_ventas.csv o exportar reportes a hojas de cálculo.',
            'server.js\n(PartidaRepository)'
        ],
        [
            '4. Clickjacking y\nMIME-Sniffing',
            'Inyección obligatoria de cabeceras de seguridad HTTP: X-Frame-Options: SAMEORIGIN, X-Content-Type-Options: nosniff, Referrer-Policy: strict-origin-when-cross-origin y Permissions-Policy.',
            'server.js\n(obtenerCabecerasSeguridad)'
        ],
        [
            '5. Acceso a Archivos del\nSistema (Path Traversal)',
            'Normalización de rutas con path.normalize() y verificación estricta de prefijo del directorio raíz, rechazando con HTTP 403 cualquier intento de escalar directorios (../).',
            'server.js\n(servirArchivoEstatico)'
        ],
        [
            '6. Ejecución con Privilegios\nElevados en Contenedor',
            'Configuración del contenedor Docker sobre Linux Alpine utilizando el usuario sin privilegios "USER node" y límite máximo de payload JSON de 512 KB.',
            'Dockerfile y\nserver.js'
        ]
    ],
    [130, 250, 120]
);

// ============================================================================
// PÁGINA 5: INTEGRACIÓN FINAL DEL EQUIPO 09 Y ENTREGA DEL SIMULADOR
// ============================================================================
pdf.newPage();
pdf.headingBlue('PARTE 4: INTEGRACIÓN DEL TRABAJO EN EQUIPO Y PRESENTACIÓN FINAL');
pdf.paragraph(
    'El proyecto Imperio del Tamal consolida el trabajo colaborativo de los cinco integrantes del Equipo 09 a través de todos los temas del programa de Programación Web (Temas 1 al 5):'
);

pdf.table(
    ['Integrante y Rol', 'Integración Final en Tema 5 (Nube, Patrones y Seguridad)'],
    [
        [
            'Montes Betancourt María Victoria\nLíder de Proyecto y Fullstack',
            'Configuración del pipeline de Integración y Despliegue Continuo en GitHub Actions (.github/workflows/deploy-cloud.yml), coordinación de ramas en Git/GitHub y verificación integral del simulador en la nube.'
        ],
        [
            'Zamora Navarro Madelein Laura\nDiseñadora UI/UX',
            'Diseño visual de la vista "Nube y Seguridad" dentro del Dashboard Principal, indicadores gráficos de telemetría Cloud y validación de consistencia visual y responsiva en dispositivos móviles y escritorio.'
        ],
        [
            'Tejeda Juárez Ángel Androth\nDesarrollador Frontend',
            'Implementación del Patrón Module/Singleton y Strategy con Circuit Breaker en js/app.js, sanitización preventiva contra DOM-XSS en formularios y módulo interactivo de prueba de sanitización en vivo.'
        ],
        [
            'Fernández Martínez Diego\nDesarrollador Backend',
            'Implementación en server.js de las cabeceras de seguridad OWASP (CSP, X-Frame-Options, nosniff), Rate Limiting por IP (180 req/min), protección Path Traversal y endpoint Cloud Health Check (/api/health).'
        ],
        [
            'García Esquivel Mitzi Cecilia\nAdministradora de Persistencia y Cloud',
            'Implementación del Patrón Repository (PartidaRepository), prevención de CSV Formula Injection en reportes y elaboración de los manifiestos de infraestructura en la nube (Dockerfile, web.config para Azure y render.yaml).'
        ]
    ],
    [155, 345]
);

pdf.subHeadingGreen('4.1 Enlaces de Acceso y Comandos de Verificación Final');
pdf.bullet('Enlace Público en la Nube (GitHub Pages CDN):', 'https://victoriabetancourt.github.io/imperio-del-tamal/');
pdf.bullet('Repositorio Oficial en GitHub:', 'https://github.com/VictoriaBetancourt/imperio-del-tamal');
pdf.bullet('Endpoint de Salud y Auditoría Cloud:', 'http://localhost:3000/api/health (o pestaña "Nube y Seguridad" en el Dashboard).');

pdf.save(OUTPUT_PDF);
console.log('PDF Final Parcial 3 generado exitosamente en:', OUTPUT_PDF);
