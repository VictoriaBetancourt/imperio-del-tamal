/**
 * IMPERIO DEL TAMAL - MOTOR DE FACTORES DE NEGOCIO, ESCENA ANIMADA PHASER 3 E INDICADOR CASHFLOW
 * (js/eventos-phaser-cashflow.js)
 *
 * Implementa las observaciones de la profesora:
 *  1. Factores buenos y malos que afectan o benefician al empresario:
 *     - Gripe Aviar (afecta tamales de pollo: verde, mole, rojo, oaxaqueño)
 *     - Huelga en la leche (alza de costos en atoles y champurrado)
 *     - Día de la Candelaria (empresa encarga 200 tamales de golpe)
 *     - Pedido especial para fiesta de cumpleaños
 *     - Operativo de patrulla por permiso vencido del triciclo
 *     - Inundación en el primer local formal por tormenta en CDMX
 *  2. Indicador financiero inspirado en el juego CASHFLOW (Robert Kiyosaki):
 *     - Calcula Flujo de Efectivo Neto (Cashflow), Reserva de Liquidez, Punto de Equilibrio
 *       y Semáforo de Decisión: ¿Cuándo ABANDONAR/REESTRUCTURAR vs. MANTENERSE vs. CRECER Y EXPANDIRSE?
 *  3. Animación interactiva con el framework PHASER 3 (con respaldo Canvas 2D automático).
 */

(function (root) {
    // ========================================================================
    // 1. CATÁLOGO DE FACTORES / EVENTOS BUENOS Y MALOS DEL NEGOCIO
    // ========================================================================
    const CATALOGO_FACTORES = {
        candelaria: {
            id: 'candelaria',
            tipo: 'BUENO',
            icono: '🕯️',
            titulo: '¡Día de la Candelaria! Pedido Corporativo de 200 Tamales',
            descripcion:
                'A una empresa de oficinas le tocaron los muñequitos de la Rosca de Reyes y te encargaron un pedido urgente de 200 tamales surtidos y 80 atoles para su evento matutino.',
            impactoDinero: 5400,
            impactoVentas: 6800,
            impactoCostos: 1400,
            impactoUnidades: 280,
            impactoPopularidad: 6,
            colorBanner: '#1E4D2B',
            colorTexto: '#F4C430',
            efectoPhaser: 'fiesta',
            leccionCashflow:
                'Los picos estacionales (2 de febrero) multiplican tu Flujo de Efectivo (Cashflow). Usa este excedente para adquirir activos (abrir nueva sucursal o formalizar tu local).'
        },
        cumpleanos: {
            id: 'cumpleanos',
            tipo: 'BUENO',
            icono: '🎂',
            titulo: '¡Encargo Especial para Fiesta de Cumpleaños!',
            descripcion:
                'A una vecina le encantaron tus tamales y te contrató una vaporera completa (90 tamales y 45 champurrados) para celebrar el cumpleaños de su familia esta noche.',
            impactoDinero: 2250,
            impactoVentas: 3150,
            impactoCostos: 900,
            impactoUnidades: 135,
            impactoPopularidad: 4,
            colorBanner: '#2E7D32',
            colorTexto: '#FFFFFF',
            efectoPhaser: 'cumpleanos',
            leccionCashflow:
                'La calidad del producto genera ingresos recurrentes por recomendación (clientes leales), elevando tu flujo de efectivo sin gastar en publicidad.'
        },
        influencer: {
            id: 'influencer',
            tipo: 'BUENO',
            icono: '📱',
            titulo: '¡Reseña Viral de Tamales en Redes Sociales!',
            descripcion:
                'Un creador de contenido gastronómico de la CDMX grabó el vapor saliendo de tu olla y recomendó tu sazón. ¡Se formó fila desde las 6:30 AM!',
            impactoDinero: 1850,
            impactoVentas: 2600,
            impactoCostos: 750,
            impactoUnidades: 105,
            impactoPopularidad: 7,
            colorBanner: '#1565C0',
            colorTexto: '#FFFFFF',
            efectoPhaser: 'fiesta',
            leccionCashflow:
                'El prestigio de marca incrementa la velocidad de rotación de tu inventario y mejora tu margen neto.'
        },
        gripe_aviar: {
            id: 'gripe_aviar',
            tipo: 'MALO',
            icono: '🦠',
            titulo: 'Alerta Sanitaria: Brote de Gripe Aviar Afecta Tamales de Pollo',
            descripcion:
                'Un brote de gripe aviar encareció un 45% la pechuga de pollo y redujo la confianza del público en tamales de pollo (Verde, Mole, Rojo y Oaxaqueño). Tuviste que sustituir lote por cerdo y queso certificado.',
            impactoDinero: -1150,
            impactoVentas: -450,
            impactoCostos: 700,
            impactoUnidades: -20,
            impactoPopularidad: -2,
            colorBanner: '#C62828',
            colorTexto: '#FFFFFF',
            efectoPhaser: 'alerta_aviar',
            leccionCashflow:
                'Riesgo de insumos: Diversificar tu menú (tamales de rajas con queso, elote o dulce) protege tu flujo de efectivo cuando un insumo cárnico entra en crisis.'
        },
        huelga_leche: {
            id: 'huelga_leche',
            tipo: 'MALO',
            icono: '🥛',
            titulo: 'Alza de Insumos por Huelga en la Industria Lechera',
            descripcion:
                'Una huelga de distribuidores de leche disparó el costo de producción de tu Atole de Vainilla y Champurrado, obligándote a comprar leche a sobrecosto para no fallarle a tus clientes.',
            impactoDinero: -850,
            impactoVentas: 0,
            impactoCostos: 850,
            impactoUnidades: 0,
            impactoPopularidad: 0,
            colorBanner: '#D84315',
            colorTexto: '#FFFFFF',
            efectoPhaser: 'huelga_leche',
            leccionCashflow:
                'Inflación de costos variables: Cuando sube un insumo clave como la leche, impulsar el Café de Olla (que no usa leche) compensa la caída del margen.'
        },
        patrulla: {
            id: 'patrulla',
            tipo: 'MALO',
            icono: '🚓',
            titulo: '¡La Patrulla Detuvo tu Triciclo por Permiso Vencido!',
            descripcion:
                'Inspectores de vía pública y una patrulla llegaron a tu esquina porque se venció tu permiso temporal de venta en calle. No pudiste vender a mitad de la mañana y tuviste que pagar multa y renovación urgente.',
            impactoDinero: -1450,
            impactoVentas: -650,
            impactoCostos: 800,
            impactoUnidades: -28,
            impactoPopularidad: -3,
            colorBanner: '#B71C1C',
            colorTexto: '#FFF59D',
            efectoPhaser: 'patrulla',
            leccionCashflow:
                'Riesgo regulatorio del comercio informal: Mantener tus permisos al día o dar el salto a tu primer local formal evita multas que drenan tu capital.'
        },
        inundacion: {
            id: 'inundacion',
            tipo: 'MALO',
            icono: '🌊',
            titulo: '¡Tromba e Inundación en tu Local Formal de CDMX!',
            descripcion:
                'Una lluvia torrencial colapsó el drenaje de la avenida e inundó la entrada de tu local formal. Tuviste que invertir en bombeo, desinfección y reponer dos costales de masa dañados por el agua.',
            impactoDinero: -1600,
            impactoVentas: -500,
            impactoCostos: 1100,
            impactoUnidades: -22,
            impactoPopularidad: -1,
            colorBanner: '#0D47A1',
            colorTexto: '#FFFFFF',
            efectoPhaser: 'inundacion',
            leccionCashflow:
                'En el juego CASHFLOW, las contingencias imprevistas prueban tu Fondo de Reserva. Un empresario con reserva de liquidez absorbe el golpe sin quebrar.'
        }
    };

    const LISTA_FACTORES = Object.values(CATALOGO_FACTORES);

    function elegirFactorAleatorio() {
        const idx = Math.floor(Math.random() * LISTA_FACTORES.length);
        return LISTA_FACTORES[idx];
    }

    // ========================================================================
    // 2. INDICADOR FINANCIERO ESTILO "CASHFLOW" (ABANDONAR VS EXPANDIRSE)
    // ========================================================================
    /**
     * Evalúa la salud financiera del negocio siguiendo la filosofía del juego CASHFLOW:
     *  - Flujo de Efectivo Neto (Cashflow Diario) = Ventas Hoy - Costos Fijos y Variables Hoy
     *  - Costos Fijos Diarios = Renta por Zona + Sueldos de Ayudantes
     *  - Razón de Cobertura de Gastos (Cashflow / Costos Fijos)
     *  - Reserva de Supervivencia (Días que puede operar sin ventas = Dinero Disponible / Costos Fijos)
     *  - Semáforo de Decisión Estratégica:
     *      🔴 ABANDONAR / REESTRUCTURAR URGENTE
     *      🟡 MANTENERSE Y OPTIMIZAR ("Carrera de la Rata")
     *      🟢 CRECER Y EXPANDIRSE ("Vía Rápida / Fast Track")
     */
    function evaluarIndicadorCashflow(partida) {
        const dinero = Number(partida?.dineroDisponible || 0);
        const ventasHoy = Number(partida?.resumenHoy?.ventasHoy || 0);
        const costosHoy = Number(partida?.resumenHoy?.costosHoy || 0);
        const gananciaNetaHoy = Number(partida?.resumenHoy?.gananciaHoy || 0);
        const sucursales = partida?.sucursales || [];

        const gastosFijosDiarios = sucursales.reduce((acc, s) => {
            const renta = Number(s.rentaHoy || 450);
            const sueldos = Number(s.sueldosHoy ?? (s.ayudantes || 0) * 350);
            return acc + renta + sueldos;
        }, 0) || 800;

        const margenNetoPorcentaje = ventasHoy > 0 ? Math.round((gananciaNetaHoy / ventasHoy) * 100) : 0;
        const diasSupervivencia = Math.max(0, Math.round(dinero / Math.max(1, gastosFijosDiarios)));
        const indiceLibertadFinanciera = Math.round((gananciaNetaHoy / Math.max(1, gastosFijosDiarios)) * 100);

        let estadoSemaforo = 'AMARILLO';
        let tituloDecision = '🟡 CARRERA DE LA RATA — MANTENERSE Y OPTIMIZAR FLUJO';
        let colorSemaforo = '#F4C430';
        let colorFondo = '#FFF9DB';
        let recomendacionCashflow = '';
        let indicadorClave = '';

        // Regla 1: ¿En qué momento decidimos ABANDONAR o reestructurar?
        if (dinero < 1800 || (gananciaNetaHoy < 0 && diasSupervivencia < 3)) {
            estadoSemaforo = 'ROJO';
            tituloDecision = '🔴 ALERTA DE QUIEBRA — REESTRUCTURAR O ABANDONAR EL NEGOCIO';
            colorSemaforo = '#C62828';
            colorFondo = '#FFEBEE';
            indicadorClave = `Reserva crítica (${diasSupervivencia} días de operación) y Liquidez < $1,800`;
            recomendacionCashflow =
                'INDICADOR DE ABANDONO ACTIVADO: Tus costos operativos y crisis han reducido tu reserva por debajo del umbral de supervivencia (< 3 días de gastos fijos). En el modelo CASHFLOW, debes subir precios de inmediato, reducir costos fijos o declarar quiebra (abandonar partida) antes de adquirir deuda impagable.';
        }
        // Regla 2: ¿En qué momento decidimos SEGUIR CRECIENDO Y EXPANDIRNOS?
        else if (dinero >= 9000 && gananciaNetaHoy >= 1200 && diasSupervivencia >= 8) {
            estadoSemaforo = 'VERDE';
            tituloDecision = '🟢 VÍA RÁPIDA (FAST TRACK) — MOMENTO ÓPTIMO PARA CRECER Y EXPANDIRSE';
            colorSemaforo = '#1E4D2B';
            colorFondo = '#E8F5E9';
            indicadorClave = `Cashflow Positivo (+$${gananciaNetaHoy.toLocaleString('es-MX')}/día), Margen ${margenNetoPorcentaje}% y Reserva de ${diasSupervivencia} días`;
            recomendacionCashflow =
                'INDICADOR DE EXPANSIÓN ACTIVADO: Tu Flujo de Efectivo Neto (Cashflow) cubre más del 100% de tus gastos fijos y cuentas con más de $9,000 de capital líquido (cubriendo los $4,500 de inversión de apertura + colchón contra contingencias como inundación o gripe aviar). ¡Es momento de abrir una nueva sucursal o contratar más ayudantes!';
        }
        // Regla 3: Zona intermedia (Carrera de la Rata)
        else {
            estadoSemaforo = 'AMARILLO';
            tituloDecision = '🟡 CARRERA DE LA RATA — CONSOLIDAR FLUJO ANTES DE EXPANDIR';
            colorSemaforo = '#E65100';
            colorFondo = '#FFF3E0';
            indicadorClave = `Liquidez actual: $${dinero.toLocaleString('es-MX')} (Meta segura para expandir: $9,000 y +8 días de reserva)`;
            recomendacionCashflow =
                'INDICADOR DE CONSOLIDACIÓN: Tu negocio es rentable hoy, pero abrir otra sucursal en este instante te dejaría vulnerable ante una crisis (patrulla, huelga de leche o gripe aviar). Simula más días, ajusta precios en el menú y acumula al menos $9,000 de reserva antes de expandirte.';
        }

        return {
            estadoSemaforo,
            tituloDecision,
            colorSemaforo,
            colorFondo,
            indicadorClave,
            recomendacionCashflow,
            metricas: {
                flujoEfectivoDiario: gananciaNetaHoy,
                gastosFijosDiarios,
                margenNetoPorcentaje,
                diasSupervivencia,
                indiceLibertadFinanciera
            }
        };
    }

    // ========================================================================
    // 3. MOTOR DE ANIMACIÓN INTERACTIVA CON PHASER 3 (Y FALLBACK CANVAS 2D)
    // ========================================================================
    let estadoAnimacion = {
        eventoActivo: null,
        ticksEvento: 0,
        particulasVapor: [],
        clientes: [],
        monedasFlotantes: [],
        lluviaGotas: [],
        patrullaX: -120,
        nivelAgua: 0,
        textoBanner: '🫔 Puesto y Local Operando en CDMX',
        colorBanner: '#1E4D2B',
        sucursalesCount: 1,
        ayudantesCount: 1
    };

    function inicializarParticulas() {
        estadoAnimacion.particulasVapor = Array.from({ length: 14 }, (_, i) => ({
            x: 225 + (i % 4) * 8,
            y: 115 - i * 5,
            r: 4 + (i % 3) * 2,
            alpha: 0.7 - (i % 5) * 0.1,
            vy: 0.6 + (i % 3) * 0.25
        }));

        estadoAnimacion.clientes = Array.from({ length: 5 }, (_, i) => ({
            x: 420 + i * 75,
            y: 148 + (i % 2) * 8,
            vx: -(1.1 + (i % 3) * 0.35),
            emoji: ['🚶‍♂️', '🚶‍♀️', '🏃‍♂️', '👩‍💼', '👨‍💼'][i % 5],
            atendido: false
        }));

        estadoAnimacion.lluviaGotas = Array.from({ length: 45 }, () => ({
            x: Math.random() * 760,
            y: Math.random() * 210,
            vy: 4 + Math.random() * 3
        }));
    }

    function dispararAnimacionFactor(factorObj, partida) {
        if (!factorObj) return;
        estadoAnimacion.eventoActivo = factorObj;
        estadoAnimacion.ticksEvento = 260; // ~4.5 segundos de animación intensa
        estadoAnimacion.textoBanner = `${factorObj.icono} ${factorObj.titulo}`;
        estadoAnimacion.colorBanner = factorObj.colorBanner || '#1E4D2B';
        estadoAnimacion.patrullaX = -110;
        estadoAnimacion.nivelAgua = factorObj.efectoPhaser === 'inundacion' ? 26 : 0;

        if (partida) {
            estadoAnimacion.sucursalesCount = (partida.sucursales || []).length;
            estadoAnimacion.ayudantesCount = (partida.sucursales || []).reduce(
                (a, s) => a + (s.ayudantes || 0),
                0
            );
        }

        // Generar monedas o alertas flotantes
        const signo = factorObj.impactoDinero >= 0 ? '+' : '-';
        const textoMonto = `${signo}$${Math.abs(factorObj.impactoDinero).toLocaleString('es-MX')}`;
        for (let i = 0; i < 6; i++) {
            estadoAnimacion.monedasFlotantes.push({
                x: 160 + i * 85,
                y: 135 - (i % 2) * 18,
                vy: -0.9,
                alpha: 1.0,
                texto: i % 2 === 0 ? textoMonto : factorObj.icono,
                color: factorObj.impactoDinero >= 0 ? '#1B5E20' : '#B71C1C'
            });
        }
    }

    function actualizarEstadoFrame() {
        // 1. Vapor de la vaporera
        estadoAnimacion.particulasVapor.forEach((p) => {
            p.y -= p.vy;
            p.x += Math.sin(p.y * 0.08) * 0.35;
            if (p.y < 52) {
                p.y = 118;
                p.x = 222 + Math.random() * 22;
            }
        });

        // 2. Clientes caminando hacia el puesto de tamales
        estadoAnimacion.clientes.forEach((c) => {
            c.x += c.vx;
            if (c.x < 275 && !c.atendido) {
                c.atendido = true;
                estadoAnimacion.monedasFlotantes.push({
                    x: 255 + Math.random() * 25,
                    y: 112,
                    vy: -0.8,
                    alpha: 1.0,
                    texto: '+$25 🫔',
                    color: '#1E4D2B'
                });
            }
            if (c.x < 60) {
                c.x = 740 + Math.random() * 60;
                c.atendido = false;
            }
        });

        // 3. Monedas / textos flotantes
        estadoAnimacion.monedasFlotantes.forEach((m) => {
            m.y += m.vy;
            m.alpha -= 0.012;
        });
        estadoAnimacion.monedasFlotantes = estadoAnimacion.monedasFlotantes.filter((m) => m.alpha > 0.05);

        // 4. Efectos especiales del evento activo (Patrulla, Inundación, Fiesta, Gripe Aviar, Huelga)
        if (estadoAnimacion.ticksEvento > 0) {
            estadoAnimacion.ticksEvento -= 1;
            const ef = estadoAnimacion.eventoActivo?.efectoPhaser;
            if (ef === 'patrulla') {
                if (estadoAnimacion.patrullaX < 310) {
                    estadoAnimacion.patrullaX += 3.8;
                }
            } else if (ef === 'inundacion') {
                estadoAnimacion.lluviaGotas.forEach((g) => {
                    g.y += g.vy;
                    if (g.y > 210) {
                        g.y = 30;
                        g.x = Math.random() * 760;
                    }
                });
            }
        }
    }

    function dibujarEscenaEnCanvas(ctx, W, H) {
        ctx.clearRect(0, 0, W, H);

        const ef = estadoAnimacion.ticksEvento > 0 ? estadoAnimacion.eventoActivo?.efectoPhaser : null;

        // Cielo de la CDMX (cambia según clima/evento)
        const gradCielo = ctx.createLinearGradient(0, 0, 0, H);
        if (ef === 'inundacion') {
            gradCielo.addColorStop(0, '#37474F');
            gradCielo.addColorStop(1, '#78909C');
        } else if (ef === 'patrulla' || ef === 'alerta_aviar' || ef === 'huelga_leche') {
            gradCielo.addColorStop(0, '#FFF3E0');
            gradCielo.addColorStop(1, '#FFE0B2');
        } else {
            gradCielo.addColorStop(0, '#E3F2FD');
            gradCielo.addColorStop(1, '#FFF9F0');
        }
        ctx.fillStyle = gradCielo;
        ctx.fillRect(0, 0, W, H);

        // Silueta urbana de fondo (Edificios de Reforma / CDMX)
        ctx.fillStyle = ef === 'inundacion' ? '#546E7A' : '#D7CCC8';
        const edificios = [
            [20, 55, 45, 115],
            [72, 42, 52, 128],
            [520, 48, 55, 122],
            [585, 36, 48, 134],
            [642, 60, 62, 110]
        ];
        edificios.forEach(([ex, ey, ew, eh]) => {
            ctx.fillRect(ex, ey, ew, eh);
        });

        // Banqueta y Calle de la CDMX
        ctx.fillStyle = '#CFD8DC';
        ctx.fillRect(0, 154, W, 18);
        ctx.fillStyle = '#455A64';
        ctx.fillRect(0, 172, W, 48);

        // Líneas amarillas de la avenida
        ctx.fillStyle = '#F4C430';
        for (let lx = 15; lx < W; lx += 55) {
            ctx.fillRect(lx, 194, 28, 4);
        }

        // Si el jugador ya creció (2+ sucursales), dibujar el Local Formal al lado del puesto tradicional
        if (estadoAnimacion.sucursalesCount >= 2) {
            ctx.fillStyle = '#FFF9F0';
            ctx.strokeStyle = '#1E4D2B';
            ctx.lineWidth = 2.5;
            ctx.fillRect(35, 72, 125, 84);
            ctx.strokeRect(35, 72, 125, 84);

            // Toldo del Local Formal
            ctx.fillStyle = '#1E4D2B';
            ctx.fillRect(32, 66, 131, 18);
            ctx.fillStyle = '#F4C430';
            ctx.font = 'bold 10px Montserrat, sans-serif';
            ctx.fillText('LOCAL FORMAL CDMX', 42, 79);

            // Ventana y puerta del local
            ctx.fillStyle = '#BBDEFB';
            ctx.fillRect(46, 94, 44, 34);
            ctx.fillStyle = '#8D6E63';
            ctx.fillRect(104, 96, 36, 60);
        }

        // Puesto Tradicional / Triciclo con Vaporera
        // Toldo verde y amarillo maíz
        ctx.fillStyle = '#1E4D2B';
        ctx.fillRect(178, 74, 112, 16);
        ctx.fillStyle = '#F4C430';
        ctx.fillRect(194, 74, 22, 16);
        ctx.fillRect(242, 74, 22, 16);

        // Postes del puesto
        ctx.fillStyle = '#546E7A';
        ctx.fillRect(184, 90, 4, 38);
        ctx.fillRect(280, 90, 4, 38);

        // Partículas de vapor subiendo de la vaporera
        estadoAnimacion.particulasVapor.forEach((p) => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0.15, p.alpha)})`;
            ctx.fill();
        });

        // Olla Vaporera de aluminio
        ctx.fillStyle = '#B0BEC5';
        ctx.strokeStyle = '#263238';
        ctx.lineWidth = 2;
        ctx.fillRect(216, 98, 34, 28);
        ctx.strokeRect(216, 98, 34, 28);

        // Olla de Atole terracota
        ctx.fillStyle = '#E25822';
        ctx.fillRect(255, 104, 22, 22);
        ctx.strokeRect(255, 104, 22, 22);

        // Mostrador amarillo maíz del puesto
        ctx.fillStyle = '#F4C430';
        ctx.fillRect(180, 126, 108, 26);
        ctx.strokeRect(180, 126, 108, 26);
        ctx.fillStyle = '#1E4D2B';
        ctx.font = 'bold 10px Montserrat, sans-serif';
        ctx.fillText('IMPERIO DEL TAMAL', 186, 142);

        // Ruedas del triciclo
        ctx.beginPath();
        ctx.arc(198, 155, 8, 0, Math.PI * 2);
        ctx.arc(270, 155, 8, 0, Math.PI * 2);
        ctx.fillStyle = '#263238';
        ctx.fill();

        // Tamalero y Ayudantes animados
        ctx.font = '22px sans-serif';
        ctx.fillText('👨‍🍳', 190, 120);
        if (estadoAnimacion.ayudantesCount >= 2) {
            ctx.fillText('👩‍🍳', 140, 148);
        }

        // Clientes caminando en la calle
        ctx.font = '23px sans-serif';
        estadoAnimacion.clientes.forEach((c) => {
            ctx.fillText(c.emoji, c.x, c.y);
        });

        // EFECTOS ANIMADOS DE LOS FACTORES DE LA PROFESORA
        if (ef === 'patrulla') {
            // Patrulla de la CDMX con torreta parpadeante
            const px = estadoAnimacion.patrullaX;
            ctx.fillStyle = '#1A237E';
            ctx.fillRect(px, 148, 86, 26);
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(px + 24, 148, 36, 26);
            ctx.fillStyle = '#263238';
            ctx.beginPath();
            ctx.arc(px + 18, 176, 8, 0, Math.PI * 2);
            ctx.arc(px + 68, 176, 8, 0, Math.PI * 2);
            ctx.fill();
            // Torreta roja/azul parpadeando
            const flashRojo = Math.floor(estadoAnimacion.ticksEvento / 6) % 2 === 0;
            ctx.fillStyle = flashRojo ? '#FF1744' : '#00E5FF';
            ctx.beginPath();
            ctx.arc(px + 42, 142, 7, 0, Math.PI * 2);
            ctx.fill();
            ctx.font = 'bold 10px Roboto, sans-serif';
            ctx.fillStyle = '#1A237E';
            ctx.fillText('POLICÍA', px + 24, 165);
        } else if (ef === 'inundacion') {
            // Lluvia intensa e inundación subiendo en la calle y el local
            ctx.strokeStyle = 'rgba(179, 229, 252, 0.75)';
            ctx.lineWidth = 1.5;
            estadoAnimacion.lluviaGotas.forEach((g) => {
                ctx.beginPath();
                ctx.moveTo(g.x, g.y);
                ctx.lineTo(g.x - 4, g.y + 10);
                ctx.stroke();
            });
            ctx.fillStyle = 'rgba(2, 136, 209, 0.55)';
            ctx.fillRect(0, H - 36, W, 36);
            ctx.font = '20px sans-serif';
            ctx.fillText('🌊💧🌊💧🌊', 55, H - 14);
        } else if (ef === 'alerta_aviar') {
            ctx.font = '26px sans-serif';
            ctx.fillText('🦠🐔⚠️', 310, 105);
        } else if (ef === 'huelga_leche') {
            ctx.font = '26px sans-serif';
            ctx.fillText('🥛🪧📈', 310, 105);
        } else if (ef === 'fiesta' || ef === 'cumpleanos') {
            ctx.font = '24px sans-serif';
            const offsetBounce = Math.sin(estadoAnimacion.ticksEvento * 0.2) * 5;
            ctx.fillText(ef === 'cumpleanos' ? '🎂🎈🎉🫔' : '🕯️🫔☕🎉', 305, 102 + offsetBounce);
        }

        // Monedas y textos flotantes
        ctx.font = 'bold 13px Montserrat, sans-serif';
        estadoAnimacion.monedasFlotantes.forEach((m) => {
            ctx.fillStyle = m.color || '#1E4D2B';
            ctx.globalAlpha = Math.max(0, m.alpha);
            ctx.fillText(m.texto, m.x, m.y);
            ctx.globalAlpha = 1.0;
        });

        // Banner superior informativo dentro del lienzo Phaser/Canvas
        ctx.fillStyle = estadoAnimacion.colorBanner || '#1E4D2B';
        ctx.fillRect(0, 0, W, 30);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 12px Montserrat, sans-serif';
        ctx.fillText(estadoAnimacion.textoBanner, 14, 19);

        // Etiqueta derecha del motor Phaser
        ctx.fillStyle = '#F4C430';
        ctx.font = 'bold 10px Roboto, sans-serif';
        const motorLabel = typeof window.Phaser !== 'undefined' ? '⚡ PHASER 3 ENGINE ACTIVO' : '⚡ PHASER / CANVAS 2D ENGINE';
        ctx.fillText(motorLabel, W - 175, 19);
    }

    let instanciaPhaserGame = null;
    let rafLoopId = null;
    let contenedorActivoId = null;

    function montarPhaserReal(contenedorId) {
        const contenedor = document.getElementById(contenedorId);
        if (!contenedor || typeof window.Phaser === 'undefined') return false;
        if (instanciaPhaserGame) return true;

        try {
            if (rafLoopId) {
                cancelAnimationFrame(rafLoopId);
                rafLoopId = null;
            }
            contenedor.innerHTML = '';

            const config = {
                type: window.Phaser.CANVAS,
                parent: contenedorId,
                width: 740,
                height: 210,
                backgroundColor: '#FFF9F0',
                banner: false,
                scale: {
                    mode: window.Phaser.Scale ? window.Phaser.Scale.NONE : 0
                },
                scene: {
                    create: function () {
                        // Usar CanvasTexture nativa de Phaser 3 para que Phaser la dibuje en cada frame
                        // sin que el renderer la borre y sin provocar crecimiento infinito del contenedor
                        if (this.textures.exists('escenaTamalCDMX')) {
                            this.textures.remove('escenaTamalCDMX');
                        }
                        this.escenaTex = this.textures.createCanvas('escenaTamalCDMX', 740, 210);
                        this.escenaCtx = this.escenaTex.getContext();
                        this.add.image(370, 105, 'escenaTamalCDMX');

                        // Fijar estilos CSS del canvas de Phaser para que ocupe exactamente el recuadro de 220px
                        const phaserCanvas = this.sys.game.canvas;
                        if (phaserCanvas) {
                            phaserCanvas.style.width = '100%';
                            phaserCanvas.style.height = '100%';
                            phaserCanvas.style.display = 'block';
                            phaserCanvas.style.objectFit = 'fill';
                        }

                        // Dibujar el primer frame de inmediato
                        dibujarEscenaEnCanvas(this.escenaCtx, 740, 210);
                        this.escenaTex.refresh();
                    },
                    update: function () {
                        actualizarEstadoFrame();
                        if (this.escenaCtx && this.escenaTex) {
                            dibujarEscenaEnCanvas(this.escenaCtx, 740, 210);
                            this.escenaTex.refresh();
                        }
                    }
                }
            };

            instanciaPhaserGame = new window.Phaser.Game(config);
            return true;
        } catch (err) {
            console.warn('Error inicializando Phaser 3, manteniendo Canvas 2D:', err.message);
            return false;
        }
    }

    function actualizarAPhaserReal() {
        if (contenedorActivoId && !instanciaPhaserGame && typeof window.Phaser !== 'undefined') {
            montarPhaserReal(contenedorActivoId);
        }
    }

    function iniciarMotorVisualPhaser(contenedorId, partidaInicial) {
        const contenedor = document.getElementById(contenedorId);
        if (!contenedor) return;

        contenedorActivoId = contenedorId;

        if (estadoAnimacion.particulasVapor.length === 0) {
            inicializarParticulas();
        }
        if (partidaInicial) {
            estadoAnimacion.sucursalesCount = (partidaInicial.sucursales || []).length;
            estadoAnimacion.ayudantesCount = (partidaInicial.sucursales || []).reduce(
                (a, s) => a + (s.ayudantes || 0),
                0
            );
        }

        // Si Phaser 3 ya está montado, solo actualizamos contadores sin reconstruir el lienzo
        if (instanciaPhaserGame) {
            return;
        }

        // Si Phaser 3 ya terminó de cargar, montamos Phaser de inmediato
        if (typeof window.Phaser !== 'undefined' && montarPhaserReal(contenedorId)) {
            return;
        }

        // Arranque INSTANTÁNEO (0 ms) mientras Phaser 3 descarga en segundo plano (async)
        if (rafLoopId) {
            cancelAnimationFrame(rafLoopId);
            rafLoopId = null;
        }
        contenedor.innerHTML = '';
        const canvas = document.createElement('canvas');
        canvas.width = 740;
        canvas.height = 210;
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.display = 'block';
        contenedor.appendChild(canvas);
        const ctx = canvas.getContext('2d');

        function loop() {
            actualizarEstadoFrame();
            dibujarEscenaEnCanvas(ctx, 740, 210);
            rafLoopId = requestAnimationFrame(loop);
        }
        rafLoopId = requestAnimationFrame(loop);
    }

    const MotorEventosCashflow = {
        CATALOGO_FACTORES,
        LISTA_FACTORES,
        elegirFactorAleatorio,
        evaluarIndicadorCashflow,
        iniciarMotorVisualPhaser,
        actualizarAPhaserReal,
        dispararAnimacionFactor
    };

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = MotorEventosCashflow;
    }
    if (root) {
        root.MotorEventosCashflow = MotorEventosCashflow;
    }
})(typeof window !== 'undefined' ? window : globalThis);
