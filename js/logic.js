/**
 * @typedef {Object} Operacion
 * @property {number} monto       - Monto en USD
 * @property {string} origen      - Moneda origen (USD)
 * @property {string} destino     - Moneda destino (MXN)
 * @property {number} tc          - Tipo de cambio (MXN por 1 USD)
 * @property {number} comisionPct - Porcentaje de comisión aplicado
 * @property {number} comision    - Comisión en MXN
 * @property {number} neto        - Monto neto en MXN después de comisión
 */

/**
 * Crea una operación a partir de monto, tipo de cambio y comisión.
 * @param {number} montoUSD - Monto en USD (> 0)
 * @param {number} tc - Tipo de cambio MXN/USD (> 0)
 * @param {number} comisionPct - Comisión en % (>= 0)
 * @returns {Operacion} Objeto operación calculado
 */
export function crearOperacion(montoUSD, tc, comisionPct) {
  const brutoMXN = montoUSD * tc;                   // USD -> MXN
  const comision = brutoMXN * (comisionPct / 100);  // comisión en MXN
  const netoMXN  = brutoMXN - comision;             // total neto en MXN
return {
    monto: montoUSD,
    origen: "USD",
    destino: "MXN",
    tc,
    comisionPct,
    comision,
    neto: netoMXN
    };
}
