'use strict';

const selectorEjercicio = document.querySelector('#selector-ejercicio');
const hojaEjercicio = document.querySelector('#hoja-ejercicio');
const enlaceEjercicio = document.querySelector('#enlace-ejercicio');
const estadoEjercicio = document.querySelector('#estado-ejercicio');

function activarEjercicio() {
    const numeroEjercicio = selectorEjercicio.value;
    if (!/^(0[1-9]|1[0-5])$/.test(numeroEjercicio)) {
        return;
    }
    const rutaHoja = `css/${numeroEjercicio}.css`;
    hojaEjercicio.setAttribute('href', rutaHoja);
    enlaceEjercicio.setAttribute('href', `#ejercicio-${numeroEjercicio}`);
    estadoEjercicio.textContent = `Mostrando ${rutaHoja}`;
}

// El HTML mantiene un ejemplo funcional incluso con JavaScript desactivado.
selectorEjercicio.value = '15';
selectorEjercicio.disabled = false;
selectorEjercicio.addEventListener('change', activarEjercicio);
