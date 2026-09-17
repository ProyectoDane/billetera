import { useMemo } from 'react';
import { getLoanDueDate } from '../../../utils/functions/transferInstallments';
import { gradients } from '../../../theme';

/**
 * Arma la lista de medios de pago disponibles (Caja de Ahorro/dinero en
 * cuenta, siempre presente, más Préstamo, VISA y Mastercard según lo
 * habilitado en la configuración compartida `PaymentSimulationSettings`).
 * Usado tanto por el flujo de Transferencia como por el de Pagar con QR.
 */
/**
 * Arma la lista de medios de pago disponibles (Caja de Ahorro/dinero en
 * cuenta, siempre presente, más Préstamo, VISA y Mastercard según lo
 * habilitado en la configuración compartida `PaymentSimulationSettings`).
 * Usado tanto por el flujo de Transferencia como por el de Pagar con QR.
 *
 * Si se pasan `amount` y `accountBalance`, la opción `account` incluye
 * `insufficientFunds: true` cuando el monto a pagar supera el saldo en
 * cuenta configurado, para que el selector la muestre grisada.
 */
export const usePaymentSourceOptions = (settings, amount, accountBalance) =>
  useMemo(() => {
    const options = [
      {
        id: 'account',
        title: 'CAJA DE AHORRO',
        subtitle: 'Dinero en cuenta',
        colors: gradients.sourceWallet,
        productType: null,
        insufficientFunds: (Number(amount) || 0) > (Number(accountBalance) || 0),
      },
    ];
    if (settings?.loanEnabled) {
      options.push({
        id: 'loan',
        title: 'PRÉSTAMO',
        subtitle: `Usá ahora y pagá el ${getLoanDueDate()}`,
        colors: gradients.sourceCredit,
        productType: 'loan',
      });
    }
    if (settings?.visaEnabled) {
      options.push({
        id: 'visa',
        title: 'TARJETA DE CRÉDITO',
        brand: 'VISA',
        subtitle: `**** ${settings.visaLast3 || '000'}`,
        colors: gradients.sourceDebit,
        productType: 'card',
      });
    }
    if (settings?.masterEnabled) {
      options.push({
        id: 'master',
        title: 'TARJETA DE CRÉDITO',
        brand: 'MASTERCARD',
        subtitle: `**** ${settings.masterLast3 || '000'}`,
        colors: gradients.sourceCash,
        productType: 'card',
      });
    }
    return options;
  }, [settings, amount, accountBalance]);

/**
 * Label legible de un medio de pago, usado en las pantallas de confirmación
 * de Transferencia y de QR.
 */
export const paymentMethodLabel = (paymentMethod) => {
  if (!paymentMethod) return 'MI BILLETERA';
  if (paymentMethod.id === 'account') return 'CAJA DE AHORRO / DINERO EN CUENTA';
  if (paymentMethod.brand) return `${paymentMethod.title} ${paymentMethod.brand}`;
  return paymentMethod.title;
};
