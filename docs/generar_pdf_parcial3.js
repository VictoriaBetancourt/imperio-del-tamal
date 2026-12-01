/**
 * Generador nativo de PDF para el Reporte Final del Parcial 3
 * (Tema 5: Cómputo en la Nube con Microsoft Azure, Patrones de Diseño y Seguridad OWASP)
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
// PÁGINA 1: PORTADA OFICIAL TESE (PARCIAL 3 - TEMA 5 MICROSOFT AZURE)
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
pdf.centerText('Cómputo en la Nube con Microsoft Azure, Patrones de Diseño,', 410, 13.5, 'F1');
pdf.centerText('Estándares Web, Consideraciones de Seguridad e Integración Final.', 390, 13.5, 'F1');

pdf.centerText('Integrantes (Equipo 09):', 330, 15.5, 'F2');
pdf.centerText('Fernández Martínez Diego (202110011).', 298, 14, 'F1');
pdf.centerText('García Esquivel Mitzi Cecilia (202121190).', 270, 14, 'F1');
pdf.centerText('Montes Betancourt María Victoria (202121271).', 242, 14, 'F1');
pdf.centerText('Tejeda Juárez Ángel Androth (202210130).', 214, 14, 'F1');
pdf.centerText('Zamora Navarro Madelein Laura T (202120404).', 186, 14, 'F1');

// ============================================================================
// PÁGINA 2: TEMA 5 — CÓMPUTO EN LA NUBE CON MICROSOFT AZURE
// ============================================================================
pdf.newPage();
pdf.headingBlue('PARTE 1: TEMA 5. ARQUITECTURA DE CÓMPUTO EN LA NUBE EN MICROSOFT AZURE');
pdf.paragraph(
    'Cumpliendo con la arquitectura tecnológica establecida desde el Parcial 1, el Equipo 09 implementó el despliegue en la nube del simulador Imperio del Tamal utilizando los servicios de Microsoft Azure (bajo el esquema académico gratuito Azure for Students / Plan F1 Free), integrando el trabajo de frontend, backend y persistencia de datos para dejar el juego accesible desde internet para cualquier persona.'
);

pdf.subHeadingGreen('1.1 Servicios y Manifiestos de Infraestructura en Microsoft Azure');
pdf.table(
    ['Servicio de Microsoft Azure', 'Archivo en el Proyecto', 'Configuración Técnica e Infraestructura como Código'],
    [
        [
            'Microsoft Azure App Service\n(PaaS - Plan F1 Free)',
            'azure-deploy.json,\nweb.config e index.js',
            'Plantilla oficial Azure Resource Manager (ARM) que aprovisiona el recurso Microsoft.Web/sites con runtime Node.js 24 LTS, certificado SSL administrado (httpsOnly: true, TLS 1.2) y ocultamiento de cabecera X-Powered-By.'
        ],
        [
            'Azure Deployment Center &\nGitHub Actions CI/CD',
            '.github/workflows/\ndeploy-cloud.yml',
            'Pipeline automatizado que en cada git push valida la sintaxis de Node.js, verifica la plantilla ARM de Azure, ejecuta pruebas unitarias del filtro Anti-XSS y despliega mediante azure/webapps-deploy@v2.'
        ],
        [
            'Azure Container Apps /\nWeb App for Containers',
            'Dockerfile y\n.dockerignore',
            'Imagen ligera basada en node:20-alpine que empaqueta el servidor y la capa de persistencia (JSON, XML, CSV), ejecutándose con usuario sin privilegios root (USER node) para mayor seguridad en Azure.'
        ],
        [
            'Azure Health Check &\nApplication Monitoring',
            'server.js\n(GET /api/health)',
            'Endpoint configurado en healthCheckPath="/api/health" dentro de Azure App Service que reporta en tiempo real el estado HEALTHY, variables de instancia Azure, uptime y estado de los archivos de datos.'
        ]
    ],
    [135, 115, 250]
);

pdf.subHeadingGreen('1.2 Flujo del Pipeline de Integración y Despliegue Continuo hacia Microsoft Azure');
pdf.infoBox([
    '1. Push a GitHub (main)  -->  2. GitHub Actions CI: Validacion de Plantilla ARM Azure y Seguridad OWASP',
    '3. Pruebas Unitarias del Motor Financiero  -->  4. Despliegue Continuo en Microsoft Azure App Service'
]);
pdf.paragraph(
    'Adicionalmente, se construyó dentro de la Pantalla 4 (dashboard.html) la nueva vista interactiva "Microsoft Azure Cloud y Seguridad", donde el usuario puede ejecutar en vivo el Azure Health Check (/api/health) y consultar la telemetría de la instancia desplegada.'
);

// ============================================================================
// PÁGINA 3: PATRONES DE DISEÑO Y ESTÁNDARES APLICADOS
// ============================================================================
pdf.newPage();
pdf.headingBlue('PARTE 2: PATRONES DE DISEÑO Y ESTÁNDARES DE INGENIERÍA WEB');
pdf.paragraph(
    'Con el fin de garantizar que el código fuente integrado por los cinco miembros del equipo sea mantenible, escalable y tolerante a fallos en Microsoft Azure, se aplicaron cuatro patrones de diseño de software:'
);

pdf.table(
    ['Patrón de Diseño', 'Módulo donde se Aplica', 'Justificación Técnica y Beneficio en Microsoft Azure'],
    [
        [
            '1. Arquitectura en Capas\n(Layered Architecture)',
            'Estructura global:\nPresentación, API REST,\nDominio y Datos',
            'Separa la interfaz de usuario (HTML5/CSS3), los controladores HTTP, el motor matemático de simulación y el acceso a datos. Permite escalar el App Service Plan en Azure sin modificar la interfaz.'
        ],
        [
            '2. Patrón Repository\n(PartidaRepository)',
            'server.js\n(Capa de Persistencia)',
            'Encapsula las operaciones de lectura, escritura y sincronización atómica sobre los archivos estructurados data/partidas.json, data/catalogo.xml y data/historial_ventas.csv dentro del almacenamiento de Azure.'
        ],
        [
            '3. Patrón Strategy &\nCircuit Breaker',
            'js/app.js y server.js\n(Motor Híbrido)',
            'Calcula polimórficamente la demanda según la elasticidad de cada colonia de CDMX y conmuta sin interrupciones al motor de respaldo si la instancia gratuita F1 de Azure entra en reposo.'
        ],
        [
            '4. Patrón Module /\nSingleton (ImperioApp)',
            'js/app.js\n(Estado del Cliente)',
            'Utiliza una expresión de función ejecutada inmediatamente (IIFE) para mantener una única instancia segura del estado del negocio y evitar variables globales expuestas.'
        ]
    ],
    [135, 120, 245]
);

pdf.subHeadingGreen('2.1 Framework Phaser 3, Factores de Negocio, Modelo CASHFLOW y Catálogo Completo CDMX');
pdf.bullet('Animaciones con Framework Phaser 3 (js/eventos-phaser-cashflow.js):', 'Lienzo interactivo con Phaser 3 (CanvasTexture y carga asíncrona instantánea) que anima el puesto/triciclo, el local formal, el vapor de la vaporera, los clientes y 7 factores externos buenos y malos: Día de la Candelaria (+200 tamales), Pedido de Cumpleaños, Reseña Viral, Brote de Gripe Aviar (tamales de pollo), Huelga en la Leche (atoles), Patrulla por permiso vencido e Inundación en el local formal.');
pdf.bullet('Indicador Financiero estilo CASHFLOW:', 'Semáforo empresarial basado en el juego CASHFLOW que calcula Flujo de Efectivo Neto, Gastos Fijos y Días de Reserva para definir cuándo Abandonar/Reestructurar (Liquidez < $1,800 o Reserva < 3 días), cuándo Mantenerse en Carrera de la Rata y cuándo Crecer/Expandirse en Vía Rápida (Liquidez >= $9,000 y Reserva >= 8 días).');
pdf.bullet('16 Alcaldías (+284 Colonias CDMX), Postulaciones y Fotos Reales:', 'Catálogo completo de las 16 alcaldías con buscador libre (js/colonias-cdmx.js), Bolsa de Trabajo con 7 postulantes reales y contratación personalizada por sucursal, más 9 fotografías gastronómicas reales optimizadas en assets/menu/*.jpg respetando la política CSP (img-src self).');

// ============================================================================
// PÁGINA 4: CONSIDERACIONES Y CONTROLES DE SEGURIDAD (OWASP + AZURE)
// ============================================================================
pdf.newPage();
pdf.headingBlue('PARTE 3: CONSIDERACIONES Y CONTROLES DE SEGURIDAD EN AZURE Y OWASP');
pdf.paragraph(
    'Al publicar el simulador en Microsoft Azure, se implementaron seis mecanismos de defensa en profundidad alineados con el estándar OWASP Top 10 y las políticas de seguridad de Azure App Service:'
);

pdf.table(
    ['Amenaza / Riesgo Web', 'Mecanismo de Seguridad Implementado', 'Ubicación en el Proyecto'],
    [
        [
            '1. Cross-Site Scripting\n(XSS Reflejado y DOM)',
            'Sanitización estricta de entradas en cliente y servidor (sanitizarTexto y sanitizarHTML) que elimina etiquetas <script>, eventos inline y esquemas javascript:, complementada con Content-Security-Policy (CSP).',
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
            '4. Clickjacking, MIME y\nTransporte Inseguro',
            'Política httpsOnly=true y minTlsVersion=1.2 en azure-deploy.json, además de cabeceras X-Frame-Options: SAMEORIGIN, X-Content-Type-Options: nosniff y Referrer-Policy.',
            'azure-deploy.json,\nweb.config y server.js'
        ],
        [
            '5. Acceso a Archivos del\nSistema (Path Traversal)',
            'Normalización de rutas con path.normalize() y verificación estricta de prefijo del directorio raíz, rechazando con HTTP 403 cualquier intento de escalar directorios (../).',
            'server.js\n(servirArchivoEstatico)'
        ],
        [
            '6. Ejecución con Privilegios\nElevados en Contenedor',
            'Deshabilitación de FTPS (ftpsState: Disabled) en Azure, usuario sin privilegios "USER node" en Dockerfile y límite máximo de payload JSON de 512 KB.',
            'azure-deploy.json,\nDockerfile y server.js'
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
    ['Integrante y Rol', 'Integración Final en Tema 5 (Microsoft Azure, Patrones y Seguridad)'],
    [
        [
            'Montes Betancourt María Victoria\nLíder de Proyecto y Fullstack',
            'Configuración del pipeline CI/CD hacia Microsoft Azure (.github/workflows/deploy-cloud.yml), coordinación de ramas en Git/GitHub y verificación integral del simulador en la nube.'
        ],
        [
            'Zamora Navarro Madelein Laura\nDiseñadora UI/UX',
            'Diseño visual de la vista "Microsoft Azure Cloud y Seguridad" dentro del Dashboard Principal, indicadores gráficos de telemetría Cloud y validación responsiva en dispositivos móviles y escritorio.'
        ],
        [
            'Tejeda Juárez Ángel Androth\nDesarrollador Frontend',
            'Implementación del Patrón Module/Singleton y Strategy con Circuit Breaker en js/app.js, sanitización preventiva contra DOM-XSS en formularios y módulo interactivo de prueba de sanitización en vivo.'
        ],
        [
            'Fernández Martínez Diego\nDesarrollador Backend',
            'Implementación en server.js de las cabeceras de seguridad OWASP (CSP, X-Frame-Options, nosniff), Rate Limiting por IP (180 req/min), protección Path Traversal y endpoint Azure Health Check (/api/health).'
        ],
        [
            'García Esquivel Mitzi Cecilia\nAdministradora de Persistencia y Cloud',
            'Implementación del Patrón Repository (PartidaRepository), prevención de CSV Formula Injection y elaboración de los manifiestos de Microsoft Azure (azure-deploy.json ARM Template, web.config y Dockerfile).'
        ]
    ],
    [155, 345]
);

pdf.subHeadingGreen('4.1 Configuración de Costos y Mantenimiento en Microsoft Azure');
pdf.bullet('Plan Académico Gratuito (Azure for Students / Tier F1):', 'El uso del SKU F1 Free especificado en azure-deploy.json mantiene el costo operativo en $0.00 MXN para fines académicos y de demostración.');
pdf.bullet('Monitoreo Automatizado:', 'Microsoft Azure consulta periódicamente /api/health para comprobar la salud del contenedor Node.js y reiniciar la instancia automáticamente en caso de fallo.');

pdf.save(OUTPUT_PDF);
console.log('PDF Final Parcial 3 (Microsoft Azure) generado exitosamente en:', OUTPUT_PDF);
