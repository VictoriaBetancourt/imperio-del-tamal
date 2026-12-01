/**
 * Generador nativo de PDF para el Manual Explicativo y Guía de Estudio del Equipo 09
 * (Versión amigable y fácil de leer en celular/laptop para estudiar antes de exponer).
 */
const fs = require('fs');
const path = require('path');

const OUTPUT_PDF = path.join(__dirname, 'Manual_Explicativo_Equipo_09.pdf');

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

class ManualPDF {
    constructor() {
        this.pages = [];
        this.currentOps = [];
        this.pageWidth = 612;
        this.marginLeft = 50;
        this.contentWidth = 512;
        this.y = 730;
        this.newPage();
    }

    newPage() {
        if (this.currentOps.length > 0) this.pages.push(this.currentOps.join('\n'));
        this.currentOps = [];
        // Barra verde institucional arriba y marco limpio
        this.rectFill(0, 766, 612, 26, [0.118, 0.302, 0.169]);
        this.text('IMPERIO DEL TAMAL — MANUAL EXPLICATIVO Y GUIA DE ESTUDIO (EQUIPO 09)', 50, 775, 9.5, 'F2', [0.957, 0.769, 0.188]);
        this.y = 740;
    }

    ensureSpace(h) {
        if (this.y - h < 45) this.newPage();
    }

    rectFill(x, y, w, h, rgb) {
        this.currentOps.push(`${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} rg ${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re f`);
    }

    rectFillStroke(x, y, w, h, fillRgb, strokeRgb, lw = 0.7) {
        this.currentOps.push(`${lw.toFixed(2)} w ${fillRgb[0].toFixed(3)} ${fillRgb[1].toFixed(3)} ${fillRgb[2].toFixed(3)} rg ${strokeRgb[0].toFixed(3)} ${strokeRgb[1].toFixed(3)} ${strokeRgb[2].toFixed(3)} RG ${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re B`);
    }

    text(str, x, y, size = 10, font = 'F1', rgb = [0.1, 0.1, 0.1]) {
        this.currentOps.push(`BT /${font} ${size} Tf ${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} rg ${x.toFixed(1)} ${y.toFixed(1)} Td (${escapePDFText(str)}) Tj ET`);
    }

    sectionTitle(str) {
        this.ensureSpace(34);
        this.y -= 8;
        this.rectFill(this.marginLeft, this.y - 6, this.contentWidth, 20, [0.918, 0.953, 0.925]);
        this.rectFill(this.marginLeft, this.y - 6, 4, 20, [0.118, 0.302, 0.169]);
        this.text(str, this.marginLeft + 10, this.y, 11.5, 'F2', [0.118, 0.302, 0.169]);
        this.y -= 22;
    }

    subTitle(str) {
        this.ensureSpace(22);
        this.y -= 4;
        this.text(str, this.marginLeft, this.y, 10.5, 'F2', [0.886, 0.345, 0.133]);
        this.y -= 15;
    }

    paragraph(str, boldPrefix = '', indent = 0, size = 9.8) {
        const full = boldPrefix ? `${boldPrefix} ${str}` : str;
        const lines = wrapText(full, this.contentWidth - indent, size, false);
        this.ensureSpace(lines.length * (size + 4) + 6);
        lines.forEach((line, i) => {
            if (i === 0 && boldPrefix && line.startsWith(boldPrefix)) {
                this.text(boldPrefix, this.marginLeft + indent, this.y, size, 'F2', [0.1, 0.1, 0.1]);
                const off = estimateWidth(boldPrefix + ' ', size, true);
                this.text(line.slice(boldPrefix.length).trimStart(), this.marginLeft + indent + off, this.y, size, 'F1', [0.15, 0.15, 0.15]);
            } else {
                this.text(line, this.marginLeft + indent, this.y, size, 'F1', [0.15, 0.15, 0.15]);
            }
            this.y -= size + 4;
        });
        this.y -= 4;
    }

    bullet(boldPrefix, str) {
        this.paragraph(str, `• ${boldPrefix}`, 10, 9.6);
    }

    qa(q, a) {
        const qLines = wrapText(`P: ${q}`, this.contentWidth - 16, 9.6, true);
        const aLines = wrapText(`R: ${a}`, this.contentWidth - 16, 9.4, false);
        const boxH = qLines.length * 13 + aLines.length * 12.8 + 14;
        this.ensureSpace(boxH + 8);

        this.rectFillStroke(this.marginLeft, this.y - boxH + 6, this.contentWidth, boxH, [1.0, 0.985, 0.955], [0.85, 0.80, 0.70], 0.6);
        let cy = this.y - 8;
        qLines.forEach((l) => {
            this.text(l, this.marginLeft + 8, cy, 9.6, 'F2', [0.118, 0.302, 0.169]);
            cy -= 13;
        });
        aLines.forEach((l) => {
            this.text(l, this.marginLeft + 8, cy, 9.4, 'F1', [0.15, 0.15, 0.15]);
            cy -= 12.8;
        });
        this.y -= boxH + 7;
    }

    table(headers, rows, widths) {
        const fs = 8.9;
        const lh = 12;
        this.ensureSpace(45);
        let cx = this.marginLeft;
        headers.forEach((h, i) => {
            this.rectFillStroke(cx, this.y - 18, widths[i], 18, [0.118, 0.302, 0.169], [0.7, 0.8, 0.75], 0.6);
            this.text(h, cx + 6, this.y - 12, 9.2, 'F2', [1, 1, 1]);
            cx += widths[i];
        });
        this.y -= 18;

        for (const row of rows) {
            const cells = row.map((c, i) => wrapText(c, widths[i] - 10, fs, i === 0));
            const maxL = Math.max(...cells.map((l) => l.length));
            const rh = maxL * lh + 8;
            if (this.y - rh < 45) this.newPage();
            let rx = this.marginLeft;
            cells.forEach((lines, i) => {
                this.rectFillStroke(rx, this.y - rh, widths[i], rh, [0.99, 0.98, 0.96], [0.82, 0.78, 0.70], 0.5);
                let ty = this.y - 11;
                lines.forEach((l) => {
                    this.text(l, rx + 5, ty, fs, i === 0 ? 'F2' : 'F1', [0.12, 0.12, 0.12]);
                    ty -= lh;
                });
                rx += widths[i];
            });
            this.y -= rh;
        }
        this.y -= 10;
    }

    save(filepath) {
        if (this.currentOps.length > 0) this.pages.push(this.currentOps.join('\n'));
        const objs = [];
        const add = (c) => { objs.push(c); return objs.length; };
        add('<< /Type /Catalog /Pages 2 0 R >>');
        add('');
        add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
        add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
        const pIds = [];
        for (const s of this.pages) {
            const sid = add(`<< /Length ${Buffer.byteLength(s, 'binary')} >>\nstream\n${s}\nendstream`);
            const pid = add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${sid} 0 R >>`);
            pIds.push(`${pid} 0 R`);
        }
        objs[1] = `<< /Type /Pages /Kids [${pIds.join(' ')}] /Count ${pIds.length} >>`;
        let pdf = '%PDF-1.4\n';
        const off = [0];
        objs.forEach((o, i) => { off.push(Buffer.byteLength(pdf, 'binary')); pdf += `${i + 1} 0 obj\n${o}\nendobj\n`; });
        const xref = Buffer.byteLength(pdf, 'binary');
        pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
        for (let i = 1; i <= objs.length; i++) pdf += `${String(off[i]).padStart(10, '0')} 00000 n \n`;
        pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
        fs.writeFileSync(filepath, Buffer.from(pdf, 'binary'));
    }
}

const doc = new ManualPDF();

// TÍTULO PRINCIPAL
doc.text('MANUAL EXPLICATIVO DE LA PAGINA — IMPERIO DEL TAMAL', 50, doc.y, 15, 'F2', [0.118, 0.302, 0.169]);
doc.y -= 18;
doc.text('Guia super facil de leer para Madelein, Angel Androth, Diego y Mitzi (Exposicion Final)', 50, doc.y, 10, 'F1', [0.35, 0.35, 0.35]);
doc.y -= 18;

doc.sectionTitle('1. RESUMEN EN 30 SEGUNDOS: QUE HACE NUESTRA PAGINA');
doc.paragraph(
    'Imperio del Tamal es un simulador web de negocio donde emprendes con un puesto de tamales en la CDMX y tomas decisiones reales para convertirlo en una cadena multisucursal: eliges cualquier colonia de las 16 Alcaldias, armas tu menu con fotos reales y precios, enfrentas factores buenos y malos animados con Phaser 3, contratas postulantes de una bolsa de trabajo, decides si expandirte o abandonar con el Semaforo CASHFLOW y todo corre en vivo en Microsoft Azure.'
);

doc.sectionTitle('2. QUE HACE CADA PANTALLA Y CADA BOTON (MANUAL DE USUARIO)');
doc.subTitle('Pantalla 1: Inicio (index.html)');
doc.bullet('Crear nueva partida:', 'Te lleva a Pantalla 2 (ubicacion.html) para iniciar un puesto desde cero.');
doc.bullet('Cargar partida:', 'Consulta al servidor (GET /api/partidas) las partidas guardadas en data/partidas.json para entrar directo al Dashboard.');

doc.subTitle('Pantalla 2: Seleccion de Ubicacion (ubicacion.html)');
doc.bullet('Mapa + 16 Alcaldias (+284 Colonias):', 'Puedes filtrar por cualquiera de las 16 Alcaldias o escribir el nombre de cualquier colonia de la CDMX en el buscador libre. Si la maestra escribe una colonia muy especifica, el sistema la crea al instante, actualiza sus estrellas (Demanda, Renta, Competencia, Flujo) y mueve un pin naranja con estrella en el mapa.');
doc.bullet('Validacion de nombre:', 'No deja avanzar si el nombre del negocio tiene menos de 3 letras.');

doc.subTitle('Pantalla 3: Configuracion del Menu (menu.html)');
doc.bullet('9 Fotografias Gastronomicas Reales:', 'Los 6 tamales y 3 bebidas muestran fotos reales guardadas localmente en assets/menu/*.jpg (no dependen de APIs externas y cumplen la seguridad CSP).');
doc.bullet('Validacion de precios:', 'No permite poner un precio igual o menor al costo de produccion, ni dejar 0 productos activos. El panel derecho calcula en vivo la Inversion Inicial ($4,500) y la Ganancia diaria estimada.');

doc.subTitle('Pantalla 4: Dashboard Principal (dashboard.html — 8 Vistas SPA)');
doc.bullet('1) Dashboard (KPIs y Niveles):', 'Muestra Dinero disponible, Popularidad, Sucursales, Nivel 1 a 5 (Puesto de Barrio hasta Imperio del Tamal), Ventas/Costos/Ganancia de hoy y grafica de los ultimos 7 dias.');
doc.bullet('2) Escena Animada con Phaser 3 + 7 Factores:', 'Dibuja en vivo el triciclo con vaporera, el local formal (al tener 2+ sucursales) y clientes. Debajo hay 7 botones para probar en vivo los factores de la maestra: Dia de la Candelaria (+200 tamales), Pedido Cumpleanos, Resena Viral, Gripe Aviar (afecta pollo), Huelga en la Leche (afecta atoles), Patrulla (torreta animada por permiso vencido) e Inundacion del local (lluvia y agua).');
doc.bullet('3) Indicador Estrategico CASHFLOW:', 'Basado en el juego CASHFLOW de Robert Kiyosaki. Semaforo: ROJO = Abandonar/Reestructurar (Liquidez < $1,800 o Reserva < 3 dias); AMARILLO = Carrera de la Rata (Mantenerse entre $1,800 y $8,999); VERDE = Via Rapida (Liquidez >= $9,000, Cashflow >= +$1,200/dia y Reserva >= 8 dias -> momento seguro para abrir sucursal).');
doc.bullet('4) Bolsa de Trabajo y Postulaciones:', 'Al dar clic en Contratar ayudante ($600) se abre un modal con 7 candidatos con nombre, colonia y experiencia (ej. Dona Lupita, Carlos El Rapido) y un formulario para contratar un nombre personalizado. Cada ayudante cuesta $350/dia y suma +65 a +75 unidades diarias.');
doc.bullet('5) Sucursales y Crear Sucursal:', 'Muestra tarjetas por sede con la plantilla de empleados contratados (nombre y sueldo) y permite abrir nuevas sucursales en cualquiera de las 16 alcaldias.');
doc.bullet('6) Menu, Ventas y Reportes:', 'Menu con fotos reales y boton para agregar sabores nuevos; Ventas con filtro por sucursal; Reportes comparativos entre sucursales y zonas con ROI y descarga en JSON, XML y CSV.');
doc.bullet('7) Nube y Seguridad (Microsoft Azure):', 'Explica los 4 patrones de diseno, controles OWASP, trae una prueba interactiva Anti-XSS en vivo y el boton Azure Health Check (/api/health).');

doc.sectionTitle('3. ACORDEON DE ARCHIVOS: DONDE ESTA CADA COSA EN EL CODIGO');
doc.table(
    ['Si la maestra pregunta por...', 'Archivo exacto', 'Que explicar en 1 frase'],
    [
        ['16 Alcaldias y +284 colonias', 'js/colonias-cdmx.js', 'Contiene las 16 alcaldias, 284 colonias y el buscador libre resolverColoniaCDMX.'],
        ['Phaser 3, Factores y CASHFLOW', 'js/eventos-phaser-cashflow.js', 'Tiene los 7 factores, la escena animada Phaser 3 (CanvasTexture) y el Semaforo CASHFLOW.'],
        ['Fotos reales del menu', 'assets/menu/*.jpg y js/menu.js', '9 fotos reales locales optimizadas (~75 KB) + validacion Precio > Costo.'],
        ['Postulaciones y Dashboard', 'dashboard.html y js/dashboard.js', 'Controla las 8 vistas SPA, modal de candidatos, grafica 7 dias y panel Azure.'],
        ['Patrones Cliente y Anti-XSS', 'js/app.js', 'Patron Module/Singleton (ImperioApp), Strategy/Circuit Breaker y filtro sanitizarHTML.'],
        ['Servidor, API REST y OWASP', 'server.js e index.js', 'Servidor Node 24 con Repository Pattern, CSP, Rate Limit (180/min) y /api/health.'],
        ['Persistencia JSON/XML/CSV', 'data/partidas.json, catalogo.xml, historial_ventas.csv', 'Guarda partidas, catalogo XML y ventas CSV protegidas contra CSV Injection.'],
        ['Microsoft Azure y CI/CD', 'azure-deploy.json, web.config, Dockerfile, .github/workflows/', 'Plantilla ARM de Azure (Plan F1 Free, HTTPS/TLS 1.2) y despliegue automatico en GitHub Actions.']
    ],
    [135, 160, 217]
);

doc.sectionTitle('4. PREGUNTAS DIFICILES QUE PUEDE HACER LA MAESTRA Y COMO CONTESTAR');
doc.qa(
    '¿En que momento decide el empresario abandonar o expandirse? ¿Cual es el indicador?',
    'Usamos un semaforo basado en el juego CASHFLOW: mide Liquidez, Flujo de Efectivo Diario y Dias de Reserva (Dinero / Gastos Fijos). En ROJO (< $1,800 o < 3 dias de reserva) debe reestructurar o abandonar; en AMARILLO consolidar en la Carrera de la Rata; y en VERDE (>= $9,000, Cashflow >= +$1,200/dia y >= 8 dias de reserva) es momento seguro de abrir otra sucursal.'
);
doc.qa(
    '¿Por que usaron Phaser 3 y que anima exactamente?',
    'Integramos Phaser 3 (js/eventos-phaser-cashflow.js) con carga asincrona y CanvasTexture fija de 220px para no frenar la pagina. Anima el puesto en triciclo, el local formal, el vapor, los clientes y los 7 factores buenos y malos (patrulla con torreta, lluvia de inundacion, gripe aviar, huelga de leche, Dia de la Candelaria y cumpleanos).'
);
doc.qa(
    '¿Donde puedo ver a quien contrate como ayudante?',
    'Al pulsar Contratar ayudante se abre la Bolsa de Trabajo (CDMX) con 7 candidatos con nombre, colonia y experiencia, mas un formulario para contratar a alguien nuevo. En la pestana Sucursales aparece la plantilla contratada con nombre, puesto y sueldo ($350/dia) en cada sucursal.'
);
doc.qa(
    '¿Que pasa si quiero abrir un puesto en una colonia que no sale en el mapa?',
    'Tanto en Ubicacion como en Crear Sucursal incluimos las 16 Alcaldias (+284 colonias) y un buscador libre. Si escribe cualquier colonia, el motor la crea al instante, calcula sus estrellas y coloca un pin naranja en el mapa.'
);
doc.qa(
    '¿Que patrones de diseno y seguridad OWASP implementaron?',
    'Aplicamos 4 patrones: Arquitectura en Capas, Repository (PartidaRepository), Strategy/Circuit Breaker y Module/Singleton (ImperioApp). En seguridad OWASP: cabeceras CSP, X-Frame-Options, nosniff, Rate Limiting de 180 req/min (HTTP 429), sanitizacion Anti-XSS, anti CSV-Injection, anti Path Traversal (HTTP 403) y HTTPS/TLS 1.2 en Azure.'
);
doc.qa(
    '¿Por que Microsoft Azure y como se actualiza automaticamente?',
    'Lo elegimos desde el Parcial 1 usando Azure App Service (Plan F1 Free de Azure for Students con Node 24 LTS, costo $0). Se actualiza con CI/CD en GitHub Actions: cada git push valida sintaxis, la plantilla ARM azure-deploy.json y el filtro Anti-XSS antes de publicar en Azure.'
);

doc.sectionTitle('5. CHECKLIST DE 2 MINUTOS ANTES DE PASAR A EXPONER');
doc.bullet('Paso 1 (Madelein):', 'Abrir https://imperio-del-tamal-cdmx.azurewebsites.net 2 minutos antes (para despertar el plan F1 Free). Mostrar Inicio -> Ubicacion (buscar colonia en las 16 Alcaldias) -> Menu (mostrar las 9 fotos reales).');
doc.bullet('Paso 2 (Angel):', 'Mostrar validacion de precios -> entrar al Dashboard -> disparar Candelaria, Gripe Aviar, Patrulla e Inundacion en el recuadro de Phaser 3 -> mostrar prueba Anti-XSS.');
doc.bullet('Paso 3 (Diego):', 'Explicar Semaforo CASHFLOW -> abrir Bolsa de Trabajo y contratar un postulante -> enseñar plantilla en Sucursales -> ejecutar Azure Health Check (/api/health).');
doc.bullet('Paso 4 (Mitzi):', 'Mostrar Ventas -> Reportes Comparativos (descargar CSV o XML) -> enseñar azure-deploy.json y GitHub Actions con palomitas verdes.');

doc.save(OUTPUT_PDF);
console.log('Manual Explicativo PDF generado en:', OUTPUT_PDF);
