import { crearOperacion } from "./logic.js";
import { cargarOperaciones, guardarOperaciones, guardarPreferencias, cargarPreferencias } from "./storage.js";
import { setMsg, renderTablaYResumen } from "./ui.js";
import { cargarTCDesdeAPI } from "./api.js";

// ------- DOM refs -------
const form        = document.getElementById("form");
const tbody       = document.getElementById("tbody");
const resumen     = document.getElementById("resumen");
const msg         = document.getElementById("msg");
const btnClear    = document.getElementById("limpiar");
const btnCargarTC = document.getElementById("cargar-tc");

const $monto    = document.getElementById("monto");
const $tc       = document.getElementById("tc");
const $comision = document.getElementById("comision");
const $origen   = document.getElementById("origen");
const $destino  = document.getElementById("destino");

// Estado en memoria (fuente de verdad para render/persistencia)
let operaciones = [];

// ------- Utilidades locales -------

/**
 * Aplica valores “fijos” de origen/destino y precarga preferencias + monto demo.
 * @returns {void}
 */
function prepararFormulario() {
    if ($origen)  { $origen.value = "USD"; $origen.readOnly = true; }
    if ($destino) { $destino.value = "MXN"; $destino.readOnly = true; }

  // Precargar preferencias (tc/comision) y un monto demo
    const prefs = cargarPreferencias();
    if ($tc && prefs.tc) $tc.value = prefs.tc;
    if ($comision && typeof prefs.comision !== "undefined") $comision.value = prefs.comision;
    if ($monto && !$monto.value) $monto.value = "100.00";
}

/**
 * Re-renderiza la UI completa y persiste el estado actual.
 * @returns {void}
 */
function syncUI() {
    guardarOperaciones(operaciones);
    renderTablaYResumen(tbody, resumen, operaciones);
}

/**
 * Valida y obtiene valores numéricos de los inputs.
 * @returns {{montoUSD:number, tc:number, comisionPct:number}|null}
 */
function leerYValidarInputs() {
    const montoUSD = Number($monto.value);
    const tc       = Number($tc.value);

  // Comisión opcional: si está vacío, es 0
    const comisionRaw = $comision.value ?? "";
    const comisionPct = comisionRaw.toString().trim() === "" ? 0 : Number(comisionRaw);

    if ([montoUSD, tc].some(v => Number.isNaN(v) || v <= 0)) {
        setMsg(msg, "Monto y TC deben ser > 0.", true);
        return null;
    }
    if (Number.isNaN(comisionPct) || comisionPct < 0) {
        setMsg(msg, "La comisión debe ser >= 0 (o dejar vacío).", true);
    return null;
    }

    return { montoUSD, tc, comisionPct };
}

// ------- Handlers -------

/**
 * Submit del formulario: crea operación, guarda, renderiza.
 * @param {SubmitEvent} e
 * @returns {void}
 */
function onSubmit(e) {
    e.preventDefault();
    const valores = leerYValidarInputs();
    if (!valores) return;

    const { montoUSD, tc, comisionPct } = valores;
    const op = crearOperacion(montoUSD, tc, comisionPct);
    operaciones.push(op);

  // Persistir preferencias útiles para el usuario
    guardarPreferencias({ tc: $tc.value, comision: $comision.value });

    syncUI();
    form.reset();

  // Mantener visibles USD/MXN + preferencias tras reset
    prepararFormulario();

    setMsg(msg, "Orden agregada.");
}

/**
 * Delegación: elimina operación con confirmación (Swal si está disponible).
 * @param {MouseEvent} e
 * @returns {void}
 */
function onDelete(e) {
  const target = /** @type {HTMLElement} */ (e.target);
    if (!target.matches(".btn-del")) return;
    const idx = Number(target.getAttribute("data-index"));
    if (Number.isNaN(idx)) return;

    if (window.Swal) {
        Swal.fire({
            title: "¿Eliminar operación?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Sí, eliminar",
            cancelButtonText: "Cancelar"
    }).then(result => {
    if (result.isConfirmed) {
        operaciones.splice(idx, 1);
        syncUI();
        setMsg(msg, "Orden eliminada.");
    }
    });
    } else {
        operaciones.splice(idx, 1);
        syncUI();
        setMsg(msg, "Orden eliminada.");
    }
}

/**
 * Limpia todas las operaciones guardadas con confirmación.
 * @returns {void}
 */
function limpiarTodo() {
    if (!operaciones.length) return setMsg(msg, "No hay datos.", true);

    if (window.Swal) {
    Swal.fire({
        title: "¿Limpiar todo?",
        text: "Se eliminarán todas las operaciones.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí, limpiar",
        cancelButtonText: "Cancelar"
    }).then(result => {
    if (result.isConfirmed) {
        operaciones = [];
        syncUI();
        setMsg(msg, "Todo limpiado.");
    }
    });
    } else {
        operaciones = [];
        syncUI();
        setMsg(msg, "Todo limpiado.");
    }
}

/**
 * Carga el TC desde la API y lo coloca en el input.
 * @returns {Promise<void>}
 */
async function onCargarTC() {
    try {
        const rate = await cargarTCDesdeAPI();
    if ($tc) {
        $tc.value = rate.toFixed(4);
        guardarPreferencias({ tc: $tc.value, comision: $comision.value });
    }
    setMsg(msg, `TC cargado: ${rate.toFixed(4)} (API exchangerate.host)`, false);
    } catch (err) {
    setMsg(msg, err.message || "Error al cargar TC (API).", true);
    }
}

// ------- Init -------
(function init() {
  operaciones = cargarOperaciones(); // estado inicial desde localStorage
    prepararFormulario();
    renderTablaYResumen(tbody, resumen, operaciones);

  // Eventos
    form.addEventListener("submit", onSubmit);
    tbody.addEventListener("click", onDelete);
    btnClear.addEventListener("click", limpiarTodo);
    btnCargarTC?.addEventListener("click", onCargarTC);
})();
