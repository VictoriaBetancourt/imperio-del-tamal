/**
 * IMPERIO DEL TAMAL - CATÁLOGO COMPLETO DE LAS 16 ALCALDÍAS Y COLONIAS DE LA CDMX (js/colonias-cdmx.js)
 * Incluye más de 230 colonias reales de las 16 alcaldías de la Ciudad de México y un motor
 * generador determinista para que CUALQUIER colonia que escriba el usuario o la profesora funcione al 100%.
 */

(function (root) {
    // Perfiles base por cada una de las 16 Alcaldías de la CDMX (con coordenadas en el mapa SVG 600x440)
    const ALCALDIAS_CDMX = {
        'Álvaro Obregón': {
            cpBase: '01000', coords: { x: 195, y: 285 },
            demanda: 4, renta: 4, competencia: 3, flujoClientes: 4,
            clientesBase: 185, rentaDiaria: 480, costoApertura: 4500, elasticidadPrecio: 0.92, factorCompetencia: 0.94,
            horarioPico: '07:00 - 11:00 hrs (Corporativos Santa Fe / Insurgentes Sur y zonas residenciales)'
        },
        'Azcapotzalco': {
            cpBase: '02000', coords: { x: 245, y: 105 },
            demanda: 4, renta: 3, competencia: 4, flujoClientes: 4,
            clientesBase: 190, rentaDiaria: 390, costoApertura: 4500, elasticidadPrecio: 1.05, factorCompetencia: 0.92,
            horarioPico: '06:30 - 10:30 hrs (Zona industrial Vallejo, universidades y barrios tradicionales)'
        },
        'Benito Juárez': {
            cpBase: '03100', coords: { x: 285, y: 255 },
            demanda: 4, renta: 4, competencia: 3, flujoClientes: 4,
            clientesBase: 185, rentaDiaria: 500, costoApertura: 4500, elasticidadPrecio: 0.95, factorCompetencia: 0.94,
            horarioPico: '07:30 - 11:30 hrs (Mixto: Oficinas corredor Insurgentes/WTC y alta densidad residencial)'
        },
        'Coyoacán': {
            cpBase: '04000', coords: { x: 315, y: 335 },
            demanda: 4, renta: 3, competencia: 3, flujoClientes: 4,
            clientesBase: 175, rentaDiaria: 410, costoApertura: 4500, elasticidadPrecio: 1.00, factorCompetencia: 0.95,
            horarioPico: '08:00 - 12:00 y 18:00 - 22:00 hrs (Turístico, universitario CU y familiar)'
        },
        'Cuajimalpa de Morelos': {
            cpBase: '05000', coords: { x: 135, y: 255 },
            demanda: 4, renta: 4, competencia: 3, flujoClientes: 4,
            clientesBase: 180, rentaDiaria: 520, costoApertura: 4500, elasticidadPrecio: 0.88, factorCompetencia: 0.95,
            horarioPico: '07:00 - 11:00 hrs (Corporativos Santa Fe / Bosques y clima frío ideal para atole)'
        },
        'Cuauhtémoc': {
            cpBase: '06000', coords: { x: 330, y: 180 },
            demanda: 5, renta: 4, competencia: 5, flujoClientes: 5,
            clientesBase: 230, rentaDiaria: 530, costoApertura: 4500, elasticidadPrecio: 1.02, factorCompetencia: 0.90,
            horarioPico: '06:30 - 13:00 hrs (Corazón comercial, oficinas Reforma/Centro y turismo masivo)'
        },
        'Gustavo A. Madero': {
            cpBase: '07000', coords: { x: 350, y: 95 },
            demanda: 5, renta: 3, competencia: 4, flujoClientes: 5,
            clientesBase: 215, rentaDiaria: 380, costoApertura: 4500, elasticidadPrecio: 1.10, factorCompetencia: 0.91,
            horarioPico: '06:00 - 11:00 hrs (Confluencia Basílica, IPN Zacatenco, Lindavista y terminales norte)'
        },
        'Iztacalco': {
            cpBase: '08000', coords: { x: 385, y: 235 },
            demanda: 4, renta: 3, competencia: 4, flujoClientes: 4,
            clientesBase: 185, rentaDiaria: 380, costoApertura: 4500, elasticidadPrecio: 1.06, factorCompetencia: 0.93,
            horarioPico: '06:30 - 10:30 hrs (Zona Ciudad Deportiva, Palacio de los Deportes y colonias populares)'
        },
        'Iztapalapa': {
            cpBase: '09000', coords: { x: 435, y: 285 },
            demanda: 5, renta: 2, competencia: 5, flujoClientes: 5,
            clientesBase: 240, rentaDiaria: 340, costoApertura: 4500, elasticidadPrecio: 1.15, factorCompetencia: 0.89,
            horarioPico: '05:30 - 11:30 hrs (Alcaldía más poblada, Central de Abasto y nodos de transporte oriente)'
        },
        'La Magdalena Contreras': {
            cpBase: '10000', coords: { x: 185, y: 355 },
            demanda: 4, renta: 2, competencia: 3, flujoClientes: 3,
            clientesBase: 155, rentaDiaria: 330, costoApertura: 4500, elasticidadPrecio: 1.04, factorCompetencia: 0.96,
            horarioPico: '07:00 - 11:00 y 18:30 - 21:30 hrs (San Jerónimo, Los Dinamos y barrios familiares)'
        },
        'Miguel Hidalgo': {
            cpBase: '11000', coords: { x: 235, y: 175 },
            demanda: 5, renta: 5, competencia: 4, flujoClientes: 5,
            clientesBase: 215, rentaDiaria: 620, costoApertura: 4500, elasticidadPrecio: 0.86, factorCompetencia: 0.92,
            horarioPico: '07:00 - 11:30 hrs (Polanco, Lomas, Nuevo Polanco y nodos Tacuba/Tacubaya)'
        },
        'Milpa Alta': {
            cpBase: '12000', coords: { x: 450, y: 405 },
            demanda: 3, renta: 2, competencia: 3, flujoClientes: 3,
            clientesBase: 145, rentaDiaria: 280, costoApertura: 4500, elasticidadPrecio: 1.08, factorCompetencia: 0.96,
            horarioPico: '06:30 - 11:00 hrs (Pueblos originarios productores de maíz y mole tradicional)'
        },
        'Tláhuac': {
            cpBase: '13000', coords: { x: 465, y: 345 },
            demanda: 4, renta: 2, competencia: 3, flujoClientes: 4,
            clientesBase: 170, rentaDiaria: 310, costoApertura: 4500, elasticidadPrecio: 1.10, factorCompetencia: 0.94,
            horarioPico: '06:00 - 10:30 hrs (Corredor Línea 12 del Metro y barrios tradicionales del sureste)'
        },
        'Tlalpan': {
            cpBase: '14000', coords: { x: 295, y: 390 },
            demanda: 4, renta: 3, competencia: 3, flujoClientes: 4,
            clientesBase: 180, rentaDiaria: 390, costoApertura: 4500, elasticidadPrecio: 0.98, factorCompetencia: 0.94,
            horarioPico: '07:00 - 11:30 y 18:00 - 21:30 hrs (Zona de Hospitales, Coapa, Centro de Tlalpan y Ajusco)'
        },
        'Venustiano Carranza': {
            cpBase: '15000', coords: { x: 395, y: 175 },
            demanda: 5, renta: 3, competencia: 4, flujoClientes: 5,
            clientesBase: 225, rentaDiaria: 430, costoApertura: 4500, elasticidadPrecio: 1.08, factorCompetencia: 0.91,
            horarioPico: '05:30 - 11:30 hrs (Aeropuerto AICM, Terminal TAPO, La Merced y Jardín Balbuena)'
        },
        'Xochimilco': {
            cpBase: '16000', coords: { x: 380, y: 385 },
            demanda: 4, renta: 2, competencia: 3, flujoClientes: 4,
            clientesBase: 175, rentaDiaria: 330, costoApertura: 4500, elasticidadPrecio: 1.05, factorCompetencia: 0.95,
            horarioPico: '07:00 - 12:00 y 17:00 - 21:00 hrs (Embarcaderos turísticos, mercados y pueblos del sur)'
        }
    };

    //Las 5 zonas destacadas en el reporte del Parcial 1 (con sus IDs exactos para compatibilidad total)
    const ZONAS_DESTACADAS = [
        {
            id: 'polanco',
            nombre: 'Polanco / Reforma',
            alcaldia: 'Miguel Hidalgo',
            codigoPostal: '11560',
            demanda: 5,
            renta: 5,
            competencia: 4,
            flujoClientes: 5,
            clientesBase: 210,
            rentaDiaria: 650,
            costoApertura: 4500,
            elasticidadPrecio: 0.85,
            factorCompetencia: 0.92,
            horarioPico: '07:00 - 11:00 hrs (Oficinas y Corporativos)',
            descripcion: 'Zona corporativa y financiera con alto flujo matutino de oficinistas y excelente disposición de pago.',
            coordsMapa: { x: 220, y: 168 },
            destacada: true
        },
        {
            id: 'coyoacan',
            nombre: 'Coyoacán Centro / Villa Coyoacán',
            nombreCorto: 'Coyoacán',
            alcaldia: 'Coyoacán',
            codigoPostal: '04000',
            demanda: 4,
            renta: 3,
            competencia: 3,
            flujoClientes: 4,
            clientesBase: 165,
            rentaDiaria: 400,
            costoApertura: 4500,
            elasticidadPrecio: 1.0,
            factorCompetencia: 0.95,
            horarioPico: '08:00 - 12:00 y 18:00 - 22:00 hrs (Familiar y Turístico)',
            descripcion: 'Tradición bohemia y familiar. Renta moderada y fuerte consumo de tamales tradicionales y atoles.',
            coordsMapa: { x: 318, y: 338 },
            destacada: true
        },
        {
            id: 'napoles',
            nombre: 'Nápoles',
            alcaldia: 'Benito Juárez',
            codigoPostal: '03810',
            demanda: 4,
            renta: 4,
            competencia: 3,
            flujoClientes: 4,
            clientesBase: 175,
            rentaDiaria: 500,
            costoApertura: 4500,
            elasticidadPrecio: 0.95,
            factorCompetencia: 0.94,
            horarioPico: '07:30 - 11:30 hrs (Mixto: WTC y Residencial)',
            descripcion: 'Equilibrio estratégico entre oficinas del corredor Insurgentes/WTC y edificios residenciales.',
            coordsMapa: { x: 268, y: 258 },
            destacada: true
        },
        {
            id: 'centro',
            nombre: 'Centro Histórico',
            alcaldia: 'Cuauhtémoc',
            codigoPostal: '06000',
            demanda: 5,
            renta: 4,
            competencia: 5,
            flujoClientes: 5,
            clientesBase: 235,
            rentaDiaria: 520,
            costoApertura: 4500,
            elasticidadPrecio: 1.12,
            factorCompetencia: 0.88,
            horarioPico: '06:30 - 13:00 hrs (Comercio y Tránsito Masivo)',
            descripcion: 'El corazón de la CDMX con tráfico peatonal masivo todo el día; alta demanda y competencia intensa.',
            coordsMapa: { x: 382, y: 188 },
            destacada: true
        },
        {
            id: 'buenavista',
            nombre: 'Buenavista',
            alcaldia: 'Cuauhtémoc',
            codigoPostal: '06350',
            demanda: 4,
            renta: 3,
            competencia: 3,
            flujoClientes: 5,
            clientesBase: 185,
            rentaDiaria: 420,
            costoApertura: 4500,
            elasticidadPrecio: 1.05,
            factorCompetencia: 0.93,
            horarioPico: '06:00 - 10:30 hrs (Confluencia Metro, Metrobús y Suburbano)',
            descripcion: 'Punto neurálgico de transporte público con miles de usuarios buscando desayuno rápido cada mañana.',
            coordsMapa: { x: 320, y: 128 },
            destacada: true
        }
    ];

    // Listado completo de colonias por las 16 Alcaldías de la CDMX
    const DIRECTORIO_COLONIAS_POR_ALCALDIA = {
        'Álvaro Obregón': [
            ['San Ángel', '01000', 5, 4], ['Santa Fe (Álvaro Obregón)', '01210', 5, 5], ['Florida', '01030', 4, 4],
            ['Guadalupe Inn', '01020', 4, 4], ['Jardines del Pedregal', '01900', 4, 5], ['San Pedro de los Pinos', '01180', 4, 3],
            ['Las Águilas', '01710', 4, 3], ['Olivar de los Padres', '01780', 4, 3], ['Observatorio', '01186', 5, 3],
            ['Plateros', '01400', 4, 3], ['Merced Gómez', '01600', 4, 3], ['Alpes', '01010', 4, 4],
            ['Axotla', '01030', 4, 3], ['Chimalistac', '01070', 4, 4], ['Tizapán San Ángel', '01090', 4, 3],
            ['Tetelpan', '01700', 3, 3], ['Santa Lucía', '01500', 4, 2], ['Cristo Rey', '01150', 4, 2],
            ['Bellavista', '01140', 4, 3], ['Lomas de Plateros', '01480', 4, 3], ['Molino de Rosas', '01470', 4, 3]
        ],
        'Azcapotzalco': [
            ['Centro de Azcapotzalco', '02000', 5, 3], ['Clavería', '02080', 5, 3], ['Nueva Santa María', '02800', 4, 3],
            ['Industrial Vallejo', '02300', 5, 4], ['El Rosario', '02100', 5, 2], ['San Álvaro', '02090', 4, 3],
            ['Pro Hogar', '02600', 4, 3], ['Ferrería', '02240', 5, 3], ['Santa Cruz Acayucan', '02770', 4, 3],
            ['San Miguel Amantla', '02700', 4, 2], ['Santiago Ahuizotla', '02750', 4, 2], ['Reynosa Tamaulipas', '02200', 4, 2],
            ['Santa Bárbara', '02230', 4, 3], ['San Marcos', '02020', 4, 3], ['Tlatilco', '02860', 4, 3],
            ['Jardín Azpeitia', '02530', 4, 3], ['Victoria de las Democracias', '02630', 4, 2], ['Pasteros', '02150', 4, 2]
        ],
        'Benito Juárez': [
            ['Del Valle Centro', '03100', 5, 4], ['Del Valle Norte', '03103', 5, 4], ['Del Valle Sur', '03104', 5, 4],
            ['Narvarte Poniente', '03020', 5, 4], ['Narvarte Oriente', '03023', 5, 4], ['Portales Norte', '03303', 4, 3],
            ['Portales Sur', '03300', 4, 3], ['Álamos', '03400', 4, 3], ['Mixcoac', '03910', 5, 3],
            ['San José Insurgentes', '03900', 4, 4], ['Xoco', '03330', 5, 4], ['Nochebuena', '03720', 4, 4],
            ['Independencia', '03630', 4, 3], ['Extremadura Insurgentes', '03740', 4, 4], ['Crédito Constructor', '03940', 4, 4],
            ['Ciudad de los Deportes', '03710', 4, 4], ['Vértiz Narvarte', '03600', 4, 3], ['Letrán Valle', '03650', 4, 3],
            ['Nativitas', '03500', 4, 3], ['Moderna', '03510', 4, 3], ['San Simón Ticumac', '03660', 4, 3],
            ['Acacias', '03240', 4, 4], ['Actipan', '03230', 4, 4], ['Insurgentes Mixcoac', '03920', 5, 4]
        ],
        'Coyoacán': [
            ['Del Carmen', '04100', 5, 4], ['Pedregal de Santo Domingo', '04369', 5, 2], ['Copilco Universidad', '04360', 5, 3],
            ['Copilco El Alto', '04360', 4, 3], ['Romero de Terreros', '04310', 4, 4], ['Churubusco Country Club', '04220', 4, 4],
            ['Campestre Churubusco', '04200', 4, 3], ['Ajusco Coyoacán', '04300', 4, 2], ['Santa Úrsula Coapa', '04650', 5, 3],
            ['Prado Churubusco', '04230', 4, 3], ['Paseos de Taxqueña', '04250', 4, 3], ['CTM Culhuacán', '04480', 4, 2],
            ['San Francisco Culhuacán', '04260', 4, 2], ['Ciudad Jardín', '04370', 4, 3], ['Educación', '04400', 4, 3],
            ['Avante', '04460', 4, 3], ['Espartaco', '04870', 4, 3], ['Los Reyes Coyoacán', '04330', 4, 2],
            ['Santa Catarina', '04010', 4, 4], ['San Diego Churubusco', '04120', 4, 4], ['Pedregal de Santa Úrsula', '04600', 5, 2]
        ],
        'Cuajimalpa de Morelos': [
            ['Santa Fe Cuajimalpa', '05348', 5, 5], ['Cuajimalpa Centro', '05000', 4, 3], ['Bosques de las Lomas', '05120', 4, 5],
            ['Contadero', '05500', 4, 3], ['San Mateo Tlaltenango', '05600', 4, 2], ['El Yaqui', '05320', 4, 3],
            ['Vista Hermosa', '05100', 4, 4], ['Jesús del Monte', '05260', 4, 3], ['San Lorenzo Acopilco', '05410', 3, 2],
            ['Lomas de Vista Hermosa', '05100', 4, 4], ['Memetla', '05330', 4, 3], ['Navidad', '05219', 4, 2]
        ],
        'Cuauhtémoc': [
            ['Roma Norte', '06700', 5, 4], ['Roma Sur', '06760', 5, 4], ['Condesa', '06140', 5, 5],
            ['Hipódromo Condesa', '06170', 5, 5], ['Juárez (Zona Rosa)', '06600', 5, 5], ['Santa María la Ribera', '06400', 5, 3],
            ['San Rafael', '06470', 4, 3], ['Doctores', '06720', 5, 3], ['Obrera', '06800', 5, 3],
            ['Morelos (Tepito)', '06200', 5, 3], ['Guerrero', '06300', 5, 3], ['Tabacalera', '06030', 5, 4],
            ['Tlatelolco', '06900', 5, 3], ['Cuauhtémoc', '06500', 5, 4], ['Algarín', '06880', 4, 3],
            ['Tránsito', '06820', 5, 3], ['Asturias', '06850', 4, 3], ['Ampliación Asturias', '06890', 4, 3],
            ['Peralvillo', '06220', 4, 3], ['Valle Gómez', '06240', 4, 2], ['Vista Alegre', '06860', 4, 3],
            ['Buenos Aires', '06780', 4, 3], ['Atlampa', '06450', 4, 2], ['San Simón Tolnáhuac', '06920', 4, 2]
        ],
        'Gustavo A. Madero': [
            ['Lindavista', '07300', 5, 4], ['Tepeyac Insurgentes', '07020', 5, 3], ['Guadalupe Tepeyac', '07840', 5, 3],
            ['San Juan de Aragón', '07950', 5, 2], ['Zacatenco (IPN)', '07360', 5, 3], ['Vallejo', '07870', 4, 3],
            ['Industrial', '07800', 4, 3], ['Martín Carrera', '07070', 5, 2], ['Cuautepec', '07200', 5, 2],
            ['Residencial Zacatenco', '07369', 4, 3], ['Nueva Atzacoalco', '07420', 4, 2], ['Bondojito', '07850', 4, 2],
            ['Tres Estrellas', '07820', 4, 3], ['Estrella', '07810', 4, 3], ['Villa Gustavo A. Madero', '07050', 5, 3],
            ['Magdalena de las Salinas', '07760', 5, 3], ['Panamericana', '07770', 4, 3], ['Santa Rosa', '07620', 4, 2],
            ['acueducto de Guadalupe', '07270', 4, 2], ['Gabriel Hernández', '07080', 4, 2], ['Progreso Nacional', '07600', 4, 2]
        ],
        'Iztacalco': [
            ['Agrícola Oriental', '08500', 5, 2], ['Agrícola Pantitlán', '08100', 5, 2], ['Granjas México', '08400', 5, 3],
            ['Viaducto Piedad', '08200', 4, 3], ['Santa Anita', '08300', 4, 3], ['La Cruz Coyuya', '08310', 4, 3],
            ['Militar Marte', '08830', 4, 3], ['Reforma Iztaccíhuatl', '08810', 4, 3], ['Infonavit Iztacalco', '08900', 4, 2],
            ['Gabriel Ramos Millán', '08000', 5, 2], ['Campamento 2 de Octubre', '08930', 4, 2], ['Juventino Rosas', '08700', 4, 2],
            ['Tlacotal', '08720', 4, 2], ['Zapotla', '08610', 4, 2], ['Barrio San Miguel Iztacalco', '08650', 4, 2]
        ],
        'Iztapalapa': [
            ['Centro de Iztapalapa', '09000', 5, 2], ['Central de Abasto', '09040', 5, 3], ['Escuadrón 201', '09060', 5, 3],
            ['Sinatel', '09470', 4, 3], ['Santa Cruz Meyehualco', '09290', 5, 2], ['San Lorenzo Tezonco', '09790', 5, 2],
            ['Lomas Estrella', '09890', 4, 3], ['Cerro de la Estrella', '09860', 4, 2], ['Constitución de 1917', '09260', 5, 2],
            ['Vicente Guerrero', '09200', 5, 2], ['Paseos de Churubusco', '09030', 4, 3], ['Tepalcates', '09210', 5, 2],
            ['Juan Escutia', '09100', 4, 2], ['San Andrés Tetepilco', '09440', 4, 3], ['Apatlaco', '09430', 4, 2],
            ['Leyes de Reforma', '09310', 4, 2], ['Culhuacán Iztapalapa', '09800', 4, 2], ['Desarrollo Urbano Quetzalcóatl', '09700', 5, 2],
            ['San Miguel Teotongo', '09630', 5, 2], ['Santa Martha Acatitla', '09510', 5, 2], ['El Prado', '09480', 4, 3]
        ],
        'La Magdalena Contreras': [
            ['San Jerónimo Lídice', '10200', 4, 4], ['San Jerónimo Aculco', '10400', 4, 3], ['Barranca Seca', '10580', 4, 2],
            ['La Malinche', '10010', 4, 2], ['Héroes de Padierna (Contreras)', '10700', 4, 3], ['San Bernabé Ocotepec', '10300', 4, 2],
            ['San Nicolás Totolapan', '10900', 4, 2], ['Santa Teresa', '10710', 4, 4], ['El Tanque', '10320', 4, 2],
            ['Las Cruces', '10330', 4, 2], ['Pueblo Nuevo Alto', '10640', 3, 2], ['La Magdalena', '10910', 4, 2]
        ],
        'Miguel Hidalgo': [
            ['Lomas de Chapultepec', '11000', 5, 5], ['Anzures', '11590', 5, 4], ['Granada (Nuevo Polanco)', '11520', 5, 5],
            ['Ampliación Granada', '11529', 5, 5], ['Tacuba', '11410', 5, 3], ['Tacubaya', '11870', 5, 3],
            ['Escandón I Sección', '11800', 5, 4], ['Escandón II Sección', '11800', 5, 4], ['San Miguel Chapultepec', '11850', 4, 4],
            ['Irrigación', '11500', 4, 4], ['Legaria', '11410', 4, 3], ['Popotla', '11400', 4, 3],
            ['Santo Tomás (IPN Casco)', '11340', 5, 3], ['Pensil Norte', '11430', 4, 2], ['Pensil Sur', '11490', 4, 2],
            ['Periodista', '11220', 4, 3], ['Argentina Poniente', '11230', 4, 2], ['Anáhuac', '11320', 5, 3],
            ['Verónica Anzures', '11300', 5, 4], ['Plutarco Elías Calles', '11350', 4, 3], ['Observatorio (Miguel Hidalgo)', '11860', 4, 3]
        ],
        'Milpa Alta': [
            ['Villa Milpa Alta', '12000', 4, 2], ['San Pedro Atocpan', '12200', 4, 2], ['San Antonio Tecómitl', '12100', 4, 2],
            ['San Pablo Oztotepec', '12400', 4, 2], ['San Salvador Cuauhtenco', '12300', 3, 2], ['Santa Ana Tlacotenco', '12900', 3, 2],
            ['San Bartolomé Xicomulco', '12250', 3, 2], ['San Lorenzo Tlacoyucan', '12500', 3, 2], ['San Francisco Tecoxpa', '12700', 3, 2],
            ['San Jerónimo Miacatlán', '12600', 3, 2], ['San Agustín Ohtenco', '12080', 3, 2], ['San Juan Tepenáhuac', '12800', 3, 2]
        ],
        'Tláhuac': [
            ['San Pedro Tláhuac (Centro)', '13000', 4, 2], ['Miguel Hidalgo (Tláhuac)', '13200', 4, 2], ['Del Mar', '13270', 4, 2],
            ['La Nopalera', '13220', 5, 2], ['Santiago Zapotitlán', '13300', 4, 2], ['Santa Catarina Yecahuízotl', '13100', 4, 2],
            ['San Francisco Tlaltenco', '13400', 4, 2], ['San Juan Ixtayopan', '13500', 4, 2], ['Los Olivos', '13210', 4, 2],
            ['San Nicolás Tetelco', '13700', 3, 2], ['San Andrés Mixquic', '13600', 4, 2], ['Agrícola Metropolitana', '13280', 4, 2]
        ],
        'Tlalpan': [
            ['Tlalpan Centro', '14000', 5, 3], ['Villa Coapa', '14390', 5, 4], ['Coapa / Prado Coapa', '14350', 5, 4],
            ['Toriello Guerra (Zona Hospitales)', '14050', 5, 4], ['Pedregal de San Nicolás', '14100', 5, 2], ['Héroes de Padierna (Tlalpan)', '14200', 4, 3],
            ['San Andrés Totoltepec', '14400', 4, 2], ['Isidro Fabela', '14030', 4, 2], ['Peña Pobre', '14060', 4, 3],
            ['Fuentes Brotantes', '14410', 4, 3], ['San Miguel Topilejo', '14500', 4, 2], ['San Pedro Mártir', '14650', 4, 2],
            ['Jardines en la Montaña', '14210', 4, 5], ['Miguel Hidalgo (Tlalpan)', '14260', 4, 2], ['Santa Úrsula Xitla', '14420', 4, 3]
        ],
        'Venustiano Carranza': [
            ['Jardín Balbuena', '15900', 5, 3], ['Moctezuma 2a Sección', '15530', 5, 3], ['Moctezuma 1a Sección', '15500', 5, 3],
            ['Merced Balbuena', '15810', 5, 3], ['Morelos (V. Carranza)', '15270', 5, 3], ['Romero Rubio', '15400', 4, 2],
            ['Peñón de los Baños (AICM)', '15520', 5, 3], ['Jamaica', '15800', 5, 3], ['Puebla', '15020', 4, 3],
            ['20 de Noviembre', '15300', 4, 2], ['Penitenciaría', '15280', 4, 2], ['Arenal 1a Sección', '15600', 4, 2],
            ['Federal', '15700', 5, 3], ['Ignacio Zaragoza', '15000', 4, 3], ['Valentín Gómez Farías', '15010', 4, 3],
            ['San Juan de Aragón (V. Carranza)', '15440', 4, 2], ['Magdalena Mixiuhca', '15850', 5, 3], ['Cuchilla Pantitlán', '15610', 4, 2]
        ],
        'Xochimilco': [
            ['Xochimilco Centro', '16000', 5, 3], ['San Gregorio Atlapulco', '16600', 4, 2], ['Santa María Tepepan', '16020', 4, 3],
            ['La Noria', '16030', 4, 3], ['San Mateo Xalpa', '16800', 4, 2], ['Santiago Tepalcatlalpan', '16200', 4, 2],
            ['Santa Cruz Acalpixca', '16500', 4, 2], ['Huichapan', '16030', 4, 2], ['San Lorenzo La Cebada', '16035', 4, 3],
            ['San Lucas Xochimanca', '16300', 4, 2], ['Santa María Nativitas', '16450', 5, 2], ['San Luis Tlaxialtemalco', '16610', 4, 2]
        ]
    };

    function normalizarId(texto) {
        return String(texto || '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
    }

    // Construir la lista unificada de todas las colonias registradas
    const TODAS_LAS_COLONIAS_CDMX = [...ZONAS_DESTACADAS];

    Object.entries(DIRECTORIO_COLONIAS_POR_ALCALDIA).forEach(([alcaldia, lista]) => {
        const baseAlc = ALCALDIAS_CDMX[alcaldia] || ALCALDIAS_CDMX['Cuauhtémoc'];
        lista.forEach(([nombreColonia, cp, demandaEst, rentaEst], idx) => {
            const slug = normalizarId(`${nombreColonia}-${alcaldia}`);
            // Evitar duplicar las 5 destacadas
            if (TODAS_LAS_COLONIAS_CDMX.some((z) => z.nombre.toLowerCase() === nombreColonia.toLowerCase())) {
                return;
            }
            const clientesBase = Math.round(baseAlc.clientesBase * (0.85 + demandaEst * 0.05));
            const rentaDiaria = Math.round(baseAlc.rentaDiaria * (0.75 + rentaEst * 0.08));
            const offsetX = ((idx % 5) - 2) * 8;
            const offsetY = ((idx % 3) - 1) * 7;

            TODAS_LAS_COLONIAS_CDMX.push({
                id: slug,
                nombre: nombreColonia,
                alcaldia,
                codigoPostal: cp || baseAlc.cpBase,
                demanda: demandaEst,
                renta: rentaEst,
                competencia: baseAlc.competencia,
                flujoClientes: Math.min(5, Math.max(3, demandaEst)),
                clientesBase,
                rentaDiaria,
                costoApertura: 4500,
                elasticidadPrecio: baseAlc.elasticidadPrecio,
                factorCompetencia: baseAlc.factorCompetencia,
                horarioPico: baseAlc.horarioPico,
                descripcion: `Colonia ${nombreColonia} ubicada en la Alcaldía ${alcaldia} (C.P. ${cp}). ${baseAlc.horarioPico}.`,
                coordsMapa: {
                    x: Math.max(85, Math.min(515, baseAlc.coords.x + offsetX)),
                    y: Math.max(55, Math.min(400, baseAlc.coords.y + offsetY))
                },
                destacada: false
            });
        });
    });

    /**
     * Resuelve CUALQUIER colonia de la CDMX (por ID, por nombre exacto, por coincidencia parcial
     * o generando dinámicamente su perfil si la profesora escribe una colonia personalizada).
     */
    function resolverColoniaCDMX(identificadorONombre, alcaldiaOpcional = '') {
        const entrada = String(identificadorONombre || '').trim();
        if (!entrada) return ZONAS_DESTACADAS[0];

        const entradaLower = entrada.toLowerCase();
        const entradaSlug = normalizarId(entrada);

        // 1. Buscar por ID exacto o nombre exacto
        let encontrada = TODAS_LAS_COLONIAS_CDMX.find(
            (z) =>
                z.id === entrada ||
                z.id === entradaSlug ||
                z.nombre.toLowerCase() === entradaLower ||
                (z.nombreCorto && z.nombreCorto.toLowerCase() === entradaLower)
        );
        if (encontrada) return encontrada;

        // 2. Si viene con formato "Nombre Colonia (Alcaldía)" del datalist, extraer el nombre
        const matchParentesis = entrada.match(/^(.+?)\s*\((.+?)\)$/);
        if (matchParentesis) {
            const nom = matchParentesis[1].trim().toLowerCase();
            const alc = matchParentesis[2].trim();
            encontrada = TODAS_LAS_COLONIAS_CDMX.find((z) => z.nombre.toLowerCase() === nom);
            if (encontrada) return encontrada;
            return crearColoniaDinamica(matchParentesis[1].trim(), alc);
        }

        // 3. Buscar coincidencia parcial
        encontrada = TODAS_LAS_COLONIAS_CDMX.find(
            (z) => z.nombre.toLowerCase().includes(entradaLower)
        );
        if (encontrada) return encontrada;

        // 4. Si el usuario/profesora escribió cualquier otra colonia de la CDMX, generarla al vuelo
        return crearColoniaDinamica(entrada, alcaldiaOpcional || 'Cuauhtémoc');
    }

    function crearColoniaDinamica(nombreColonia, alcaldia) {
        const alcFinal = ALCALDIAS_CDMX[alcaldia] ? alcaldia : 'Cuauhtémoc';
        const baseAlc = ALCALDIAS_CDMX[alcFinal];
        const slug = normalizarId(`custom-${nombreColonia}-${alcFinal}`);

        const nuevaZona = {
            id: slug,
            nombre: nombreColonia,
            alcaldia: alcFinal,
            codigoPostal: baseAlc.cpBase,
            demanda: baseAlc.demanda,
            renta: baseAlc.renta,
            competencia: baseAlc.competencia,
            flujoClientes: baseAlc.flujoClientes,
            clientesBase: baseAlc.clientesBase,
            rentaDiaria: baseAlc.rentaDiaria,
            costoApertura: 4500,
            elasticidadPrecio: baseAlc.elasticidadPrecio,
            factorCompetencia: baseAlc.factorCompetencia,
            horarioPico: baseAlc.horarioPico,
            descripcion: `Colonia ${nombreColonia} en la Alcaldía ${alcFinal}, CDMX. ${baseAlc.horarioPico}.`,
            coordsMapa: baseAlc.coords,
            destacada: false
        };

        if (!TODAS_LAS_COLONIAS_CDMX.some((z) => z.id === nuevaZona.id)) {
            TODAS_LAS_COLONIAS_CDMX.push(nuevaZona);
        }
        return nuevaZona;
    }

    const CatalogoCDMX = {
        ALCALDIAS_CDMX,
        LISTA_ALCALDIAS: Object.keys(ALCALDIAS_CDMX),
        ZONAS_DESTACADAS,
        TODAS_LAS_COLONIAS_CDMX,
        resolverColoniaCDMX
    };

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = CatalogoCDMX;
    }
    if (root) {
        root.CatalogoCDMX = CatalogoCDMX;
    }
})(typeof window !== 'undefined' ? window : globalThis);
