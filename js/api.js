// api.js

/**
 * Intenta obtener el TC USD→MXN desde varios proveedores libres.
 * Retorna el primero válido.
 * @returns {Promise<number>} TC MXN por 1 USD
 * @throws {Error} si todos los proveedores fallan
 */
export async function cargarTCDesdeAPI() {
  /** @type {Array<() => Promise<number>>} */
    const providers = [
    // 1) exchangerate.host
    async () => {
        const res = await fetch("https://api.exchangerate.host/latest?base=USD&symbols=MXN", { cache: "no-store" });
        if (!res.ok) throw new Error(`exchangerate.host status ${res.status}`);
        const data = await safeJson(res);
        const rate = data?.rates?.MXN;
        if (typeof rate !== "number") throw new Error("exchangerate.host formato inesperado");
        return rate;
    },
    // 2) frankfurter.app
    async () => {
        const res = await fetch("https://api.frankfurter.app/latest?from=USD&to=MXN", { cache: "no-store" });
        if (!res.ok) throw new Error(`frankfurter status ${res.status}`);
        const data = await safeJson(res);
        const rate = data?.rates?.MXN;
        if (typeof rate !== "number") throw new Error("frankfurter formato inesperado");
        return rate;
    },
    // 3) open.er-api.com
    async () => {
        const res = await fetch("https://open.er-api.com/v6/latest/USD", { cache: "no-store" });
        if (!res.ok) throw new Error(`er-api status ${res.status}`);
        const data = await safeJson(res);
        const rate = data?.rates?.MXN || data?.conversion_rates?.MXN;
        if (typeof rate !== "number") throw new Error("er-api formato inesperado");
        return rate;
    },
];

    const errors = [];
    for (const p of providers) {
    try {
        const rate = await p();
        return rate;
    } catch (e) {
        errors.push(e?.message || String(e));
    }
}
    throw new Error("No se pudo obtener TC. Detalles: " + errors.join(" | "));
}

/**
 * Intenta parsear JSON de forma segura (algunas APIs devuelven HTML en errores).
 * @param {Response} res
 * @returns {Promise<any>}
 */
async function safeJson(res) {
    const text = await res.text();
    try {
    return JSON.parse(text);
    } catch {
    // Adjunta un fragmento para facilitar depuración
    throw new Error("Respuesta no JSON: " + text.slice(0, 120) + "…");
    }
}
