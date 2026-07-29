/**
 * Cálculo simulado (con fines didácticos) del total a pagar y valor de cada
 * cuota para los medios de pago financiados (tarjetas de crédito y préstamo)
 * del flujo de transferencia.
 *
 * Fórmula acordada:
 * - 1 pago: total = importe × 1,0699 (comisión IVA 6,99%).
 * - 2 y 3 cuotas: interés mensual = TEA/100/12;
 *   totalFinanciado = importe × (1 + interésMensual × cuotas) + importe × 0,0699;
 *   cuota = totalFinanciado / cuotas.
 *   El CFTEA se muestra solo como texto informativo/legal, no participa del cálculo.
 */
export const IVA_COMMISSION_RATE = 0.0699;

export const INSTALLMENT_RATES = {
  card: {
    2: { tea: 184, cftea: 249 },
    3: { tea: 150, cftea: 199 },
  },
  loan: {
    2: { tea: 116.94, cftea: 153.69 },
    3: { tea: 116.94, cftea: 153.69 },
  },
};

/**
 * @param {number} amount Importe original a transferir.
 * @param {'card'|'loan'} productType
 * @param {1|2|3} installments Cantidad de cuotas elegidas.
 * @returns {{ installments: number, totalAmount: number, installmentAmount: number, tea: number|null, cftea: number|null }}
 */
export const computeInstallmentPlan = (amount, productType, installments) => {
  const baseAmount = Number(amount) || 0;

  if (installments === 1) {
    const totalAmount = baseAmount * (1 + IVA_COMMISSION_RATE);
    return {
      installments: 1,
      totalAmount,
      installmentAmount: totalAmount,
      tea: null,
      cftea: null,
    };
  }

  const rates = INSTALLMENT_RATES[productType]?.[installments];
  if (!rates) {
    // Fallback defensivo: sin tasa configurada, se comporta como pago único.
    const totalAmount = baseAmount * (1 + IVA_COMMISSION_RATE);
    return {
      installments,
      totalAmount,
      installmentAmount: totalAmount / installments,
      tea: null,
      cftea: null,
    };
  }

  const monthlyRate = rates.tea / 100 / 12;
  const totalAmount =
    baseAmount * (1 + monthlyRate * installments) + baseAmount * IVA_COMMISSION_RATE;

  return {
    installments,
    totalAmount,
    installmentAmount: totalAmount / installments,
    tea: rates.tea,
    cftea: rates.cftea,
  };
};

/** Fecha límite de pago del préstamo: hoy + 20 días, formateada DD/MM/AAAA. */
export const getLoanDueDate = (from = new Date()) => {
  const due = new Date(from);
  due.setDate(due.getDate() + 20);
  const day = String(due.getDate()).padStart(2, '0');
  const month = String(due.getMonth() + 1).padStart(2, '0');
  const year = due.getFullYear();
  return `${day}/${month}/${year}`;
};
