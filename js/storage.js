const KEY_OPS   = "opsDivisas";
const KEY_PREFS = "prefsDivisas";

/**
 * Lee operaciones guardadas desde localStorage.
 * @returns {import('./logic.js').Operacion[]} Arreglo de operaciones
 */
export function cargarOperaciones() {
    const data = localStorage.getItem(KEY_OPS);
    return data ? JSON.parse(data) : [];
}

/**
 * Persiste operaciones en localStorage.
 * @param {import('./logic.js').Operacion[]} operaciones - Lista a guardar
 * @returns {void}
 */
export function guardarOperaciones(operaciones) {
    localStorage.setItem(KEY_OPS, JSON.stringify(operaciones));
}

/**
 * Guarda preferencias del formulario (tc y comisión) en localStorage.
 * @param {{tc?: string, comision?: string}} prefs - Preferencias a guardar
 * @returns {void}
 */
export function guardarPreferencias(prefs) {
    localStorage.setItem(KEY_PREFS, JSON.stringify({
    tc: prefs.tc ?? "",
    comision: prefs.comision ?? ""
    }));
}

/**
 * Carga preferencias del formulario desde localStorage.
 * @returns {{tc: string, comision: string}} Preferencias cargadas
 */
export function cargarPreferencias() {
    const raw = localStorage.getItem(KEY_PREFS);
    if (!raw) return { tc: "", comision: "" };
        const data = JSON.parse(raw);
    return { tc: data.tc ?? "", comision: data.comision ?? "" };
}
