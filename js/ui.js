/**
 * Muestra un mensaje accesible y opcionalmente un SweetAlert.
 * @param {HTMLElement} msgEl - Contenedor del mensaje (ej. #msg)
 * @param {string} texto - Mensaje a mostrar
 * @param {boolean} [esError=false] - Indica si es mensaje de error
 * @param {boolean} [usarSwal=true] - Muestra SweetAlert si true
 * @returns {void}
 */
export function setMsg(msgEl, texto, esError = false, usarSwal = true) {
    msgEl.textContent = texto;
    msgEl.className = esError ? "error" : "";
    if (usarSwal && window.Swal) {
    Swal.fire({
        icon: esError ? "error" : "success",
        title: esError ? "Error" : "Listo",
        text: texto,
        timer: 1400,
        showConfirmButton: false
        });
    }
    setTimeout(() => { msgEl.textContent = ""; }, 2000);
}

/**
 * Renderiza la tabla de operaciones y el resumen total.
 * @param {HTMLTableSectionElement} tbody - <tbody> donde inyectar filas
 * @param {HTMLElement} resumenEl - Elemento para texto de resumen
 * @param {import('./logic.js').Operacion[]} operaciones - Lista a renderizar
 * @returns {void}
 */
export function renderTablaYResumen(tbody, resumenEl, operaciones) {
    tbody.innerHTML = "";
    let total = 0;

    operaciones.forEach((op, i) => {
        total += op.neto;

    const tr = document.createElement("tr");
    tr.innerHTML = `
        <td>${i + 1}</td>
        <td>${op.monto.toFixed(2)}</td>
        <td>${op.origen}</td>
        <td>${op.destino}</td>
        <td>${op.tc}</td>
        <td>${op.comision.toFixed(2)} ${op.destino}</td>
        <td>${op.neto.toFixed(2)} ${op.destino}</td>
        <td><button class="btn-del" data-index="${i}">Eliminar</button></td>
    `;
        tbody.appendChild(tr);
    });

    resumenEl.textContent =
        `Operaciones: ${operaciones.length} | Total Neto: ${total.toFixed(2)} MXN`;
}
