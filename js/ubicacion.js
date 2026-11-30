/**
 * IMPERIO DEL TAMAL - LÓGICA DE SELECCIÓN DE UBICACIÓN (js/ubicacion.js)
 * Pantalla 2: Mapa interactivo de CDMX, buscador de las 16 Alcaldías y +280 colonias
 * (más soporte para cualquier colonia escrita libremente por el usuario o la profesora).
 */

document.addEventListener('DOMContentLoaded', () => {
    const borrador = ImperioApp.obtenerBorrador();
    let zonaSeleccionadaId = borrador.zonaId || 'polanco';

    const todasLasColonias = window.CatalogoCDMX
        ? window.CatalogoCDMX.TODAS_LAS_COLONIAS_CDMX
        : ImperioApp.ZONAS_CDMX;
    const listaAlcaldias = window.CatalogoCDMX
        ? window.CatalogoCDMX.LISTA_ALCALDIAS
        : ['Miguel Hidalgo', 'Cuauhtémoc', 'Benito Juárez', 'Coyoacán'];

    const selectFiltroAlcaldia = document.getElementById('selectFiltroAlcaldia');
    const selectCatalogoColonia = document.getElementById('selectCatalogoColonia');
    const inputBuscarColoniaLibre = document.getElementById('inputBuscarColoniaLibre');
    const btnAplicarColoniaLibre = document.getElementById('btnAplicarColoniaLibre');
    const datalistTodasColoniasCDMX = document.getElementById('datalistTodasColoniasCDMX');

    const contenedorChips = document.getElementById('contenedorChipsZonas');
    const pinesMapa = document.querySelectorAll('.zona-pin[data-zona]');
    const pinColoniaDinamica = document.getElementById('pinColoniaDinamica');
    const textoPinDinamico = document.getElementById('textoPinDinamico');

    const zonaTitulo = document.getElementById('zonaTitulo');
    const zonaAlcaldia = document.getElementById('zonaAlcaldia');
    const zonaDescripcion = document.getElementById('zonaDescripcion');
    const estrellasDemanda = document.getElementById('estrellasDemanda');
    const estrellasRenta = document.getElementById('estrellasRenta');
    const estrellasCompetencia = document.getElementById('estrellasCompetencia');
    const estrellasFlujo = document.getElementById('estrellasFlujo');
    const zonaRentaMonto = document.getElementById('zonaRentaMonto');
    const zonaClientesBase = document.getElementById('zonaClientesBase');

    const formUbicacion = document.getElementById('formUbicacion');
    const inputNombre = document.getElementById('inputNombreNegocio');
    const selectAyudantes = document.getElementById('selectAyudantesIniciales');
    const errorNombre = document.getElementById('errorNombreNegocio');

    if (inputNombre && borrador.nombreNegocio) {
        inputNombre.value = borrador.nombreNegocio;
    }
    if (selectAyudantes && borrador.ayudantesIniciales !== undefined) {
        selectAyudantes.value = String(borrador.ayudantesIniciales);
    }

    // 1. Poblar las 16 Alcaldías y el datalist de autocompletado con las +280 colonias
    function inicializarSelectoresCDMX() {
        if (selectFiltroAlcaldia) {
            selectFiltroAlcaldia.innerHTML =
                `<option value="TODAS">Todas las Alcaldías de la CDMX (16 Alcaldías - ${todasLasColonias.length} colonias)</option>` +
                listaAlcaldias
                    .map((alc) => {
                        const totalAlc = todasLasColonias.filter((c) => c.alcaldia === alc).length;
                        return `<option value="${alc}">${alc} (${totalAlc} colonias)</option>`;
                    })
                    .join('');
        }

        if (datalistTodasColoniasCDMX) {
            datalistTodasColoniasCDMX.innerHTML = todasLasColonias
                .map((c) => `<option value="${c.nombre} (${c.alcaldia})">C.P. ${c.codigoPostal}</option>`)
                .join('');
        }

        poblarSelectColonias('TODAS');
    }

    function poblarSelectColonias(alcaldiaFiltro) {
        if (!selectCatalogoColonia) return;
        const filtradas =
            alcaldiaFiltro === 'TODAS'
                ? todasLasColonias
                : todasLasColonias.filter((c) => c.alcaldia === alcaldiaFiltro);

        // Agrupar por Alcaldía usando <optgroup> para una navegación limpia
        const porAlcaldia = {};
        filtradas.forEach((col) => {
            if (!porAlcaldia[col.alcaldia]) porAlcaldia[col.alcaldia] = [];
            porAlcaldia[col.alcaldia].push(col);
        });

        selectCatalogoColonia.innerHTML = Object.entries(porAlcaldia)
            .map(
                ([alc, cols]) => `
                <optgroup label="📍 Alcaldía ${alc}">
                    ${cols
                        .map(
                            (c) =>
                                `<option value="${c.id}" ${c.id === zonaSeleccionadaId ? 'selected' : ''}>${c.nombre} (C.P. ${c.codigoPostal})</option>`
                        )
                        .join('')}
                </optgroup>
            `
            )
            .join('');
    }

    selectFiltroAlcaldia?.addEventListener('change', () => {
        const alc = selectFiltroAlcaldia.value;
        poblarSelectColonias(alc);
        if (alc !== 'TODAS') {
            const primera = todasLasColonias.find((c) => c.alcaldia === alc);
            if (primera) seleccionarZona(primera.id);
        }
    });

    selectCatalogoColonia?.addEventListener('change', () => {
        if (selectCatalogoColonia.value) {
            seleccionarZona(selectCatalogoColonia.value);
        }
    });

    function aplicarBusquedaLibre() {
        const texto = (inputBuscarColoniaLibre?.value || '').trim();
        if (!texto) return;
        const alcHint =
            selectFiltroAlcaldia && selectFiltroAlcaldia.value !== 'TODAS'
                ? selectFiltroAlcaldia.value
                : 'Cuauhtémoc';
        const zonaResuelta = ImperioApp.obtenerZonaPorId(texto, alcHint);
        poblarSelectColonias( selectFiltroAlcaldia?.value || 'TODAS' );
        seleccionarZona(zonaResuelta.id);
        ImperioApp.mostrarToast(`📍 Colonia "${zonaResuelta.nombre}" (${zonaResuelta.alcaldia}) seleccionada.`);
    }

    btnAplicarColoniaLibre?.addEventListener('click', aplicarBusquedaLibre);
    inputBuscarColoniaLibre?.addEventListener('change', aplicarBusquedaLibre);
    inputBuscarColoniaLibre?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            aplicarBusquedaLibre();
        }
    });

    function renderizarChipsZonas() {
        if (!contenedorChips) return;
        const destacadas = window.CatalogoCDMX
            ? window.CatalogoCDMX.ZONAS_DESTACADAS
            : ImperioApp.ZONAS_CDMX.slice(0, 5);

        contenedorChips.innerHTML = destacadas
            .map(
                (z) => `
            <button type="button" class="zona-chip ${z.id === zonaSeleccionadaId ? 'active' : ''}" data-chip-zona="${z.id}">
                📍 ${z.nombreCorto || z.nombre}
            </button>
        `
            )
            .join('');

        contenedorChips.querySelectorAll('[data-chip-zona]').forEach((btn) => {
            btn.addEventListener('click', () => {
                seleccionarZona(btn.getAttribute('data-chip-zona'));
            });
        });
    }

    function seleccionarZona(zonaId) {
        const zona = ImperioApp.obtenerZonaPorId(zonaId);
        zonaSeleccionadaId = zona.id;

        if (selectCatalogoColonia) {
            // Si la colonia no está en el filtro actual, mostrar todas
            const existeOpcion = Array.from(selectCatalogoColonia.options).some((opt) => opt.value === zona.id);
            if (!existeOpcion) {
                if (selectFiltroAlcaldia) selectFiltroAlcaldia.value = 'TODAS';
                poblarSelectColonias('TODAS');
            }
            selectCatalogoColonia.value = zona.id;
        }

        // Verificar si es uno de los 5 pines fijos del mapa o mover el pin dinámico
        let esPinFijo = false;
        pinesMapa.forEach((pin) => {
            if (pin.getAttribute('data-zona') === zona.id) {
                pin.classList.add('selected');
                esPinFijo = true;
            } else {
                pin.classList.remove('selected');
            }
        });

        if (pinColoniaDinamica) {
            if (!esPinFijo) {
                const coords = zona.coordsMapa || { x: 310, y: 215 };
                pinColoniaDinamica.style.display = 'block';
                pinColoniaDinamica.setAttribute('transform', `translate(${coords.x}, ${coords.y})`);
                if (textoPinDinamico) {
                    textoPinDinamico.textContent =
                        zona.nombre.length > 20 ? zona.nombre.slice(0, 18) + '…' : zona.nombre;
                }
            } else {
                pinColoniaDinamica.style.display = 'none';
            }
        }

        renderizarChipsZonas();

        if (zonaTitulo) zonaTitulo.textContent = zona.nombre.toUpperCase();
        if (zonaAlcaldia) zonaAlcaldia.textContent = `Alcaldía ${zona.alcaldia} • C.P. ${zona.codigoPostal}`;
        if (zonaDescripcion) {
            zonaDescripcion.textContent = `${zona.descripcion}`;
        }
        if (estrellasDemanda) estrellasDemanda.textContent = ImperioApp.formatoEstrellas(zona.demanda);
        if (estrellasRenta) estrellasRenta.textContent = ImperioApp.formatoEstrellas(zona.renta);
        if (estrellasCompetencia) estrellasCompetencia.textContent = ImperioApp.formatoEstrellas(zona.competencia);
        if (estrellasFlujo) estrellasFlujo.textContent = ImperioApp.formatoEstrellas(zona.flujoClientes);
        if (zonaRentaMonto) zonaRentaMonto.textContent = `${ImperioApp.formatoMoneda(zona.rentaDiaria)} / día`;
        if (zonaClientesBase) zonaClientesBase.textContent = `~${zona.clientesBase} clientes / día`;
    }

    pinesMapa.forEach((pin) => {
        pin.addEventListener('click', () => {
            const zId = pin.getAttribute('data-zona');
            if (zId) seleccionarZona(zId);
        });
    });

    inputNombre?.addEventListener('input', () => {
        if (inputNombre.value.trim().length >= 3) {
            errorNombre.style.display = 'none';
        }
    });

    formUbicacion?.addEventListener('submit', (e) => {
        e.preventDefault();
        const nombreLimpio = (inputNombre?.value || '').trim();

        if (nombreLimpio.length < 3) {
            if (errorNombre) {
                errorNombre.textContent = 'El nombre de tu negocio debe tener al menos 3 caracteres.';
                errorNombre.style.display = 'block';
            }
            inputNombre?.focus();
            return;
        }

        // Si escribió algo en el buscador libre y no le dio clic a "Seleccionar", resolverlo antes de continuar
        if (inputBuscarColoniaLibre && inputBuscarColoniaLibre.value.trim().length > 2) {
            const zLibre = ImperioApp.obtenerZonaPorId(
                inputBuscarColoniaLibre.value.trim(),
                selectFiltroAlcaldia?.value !== 'TODAS' ? selectFiltroAlcaldia?.value : ''
            );
            zonaSeleccionadaId = zLibre.id;
        }

        const zonaFinal = ImperioApp.obtenerZonaPorId(zonaSeleccionadaId);

        ImperioApp.guardarBorrador({
            nombreNegocio: nombreLimpio,
            zonaId: zonaFinal.id,
            coloniaNombre: zonaFinal.nombre,
            alcaldiaNombre: zonaFinal.alcaldia,
            ayudantesIniciales: Number(selectAyudantes?.value ?? 1)
        });

        window.location.href = 'menu.html';
    });

    inicializarSelectoresCDMX();
    seleccionarZona(zonaSeleccionadaId);
});
