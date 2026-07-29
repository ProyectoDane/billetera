import {
  computeInstallmentPlan,
  getLoanDueDate,
  IVA_COMMISSION_RATE,
} from '../transferInstallments';

describe('transferInstallments', () => {
  describe('computeInstallmentPlan', () => {
    it('1 pago aplica solo la comisión IVA 6,99%', () => {
      const plan = computeInstallmentPlan(1000, 'card', 1);
      expect(plan.totalAmount).toBeCloseTo(1000 * (1 + IVA_COMMISSION_RATE), 5);
      expect(plan.installmentAmount).toBeCloseTo(plan.totalAmount, 5);
      expect(plan.tea).toBeNull();
      expect(plan.cftea).toBeNull();
    });

    it('2 cuotas de tarjeta usan TEA 184% y CFTEA 249%', () => {
      const plan = computeInstallmentPlan(1000, 'card', 2);
      const monthlyRate = 184 / 100 / 12;
      const expectedTotal = 1000 * (1 + monthlyRate * 2) + 1000 * IVA_COMMISSION_RATE;
      expect(plan.totalAmount).toBeCloseTo(expectedTotal, 5);
      expect(plan.installmentAmount).toBeCloseTo(expectedTotal / 2, 5);
      expect(plan.tea).toBe(184);
      expect(plan.cftea).toBe(249);
    });

    it('3 cuotas de tarjeta usan TEA 150% y CFTEA 199%', () => {
      const plan = computeInstallmentPlan(1000, 'card', 3);
      expect(plan.tea).toBe(150);
      expect(plan.cftea).toBe(199);
      expect(plan.installments).toBe(3);
    });

    it('préstamo usa TEA 116,94% y CFTEA 153,69% para 2 y 3 cuotas', () => {
      const plan2 = computeInstallmentPlan(1000, 'loan', 2);
      const plan3 = computeInstallmentPlan(1000, 'loan', 3);
      expect(plan2.tea).toBeCloseTo(116.94, 2);
      expect(plan2.cftea).toBeCloseTo(153.69, 2);
      expect(plan3.tea).toBeCloseTo(116.94, 2);
      expect(plan3.cftea).toBeCloseTo(153.69, 2);
    });

    it('maneja importe 0 sin lanzar errores', () => {
      const plan = computeInstallmentPlan(0, 'card', 2);
      expect(plan.totalAmount).toBe(0);
      expect(plan.installmentAmount).toBe(0);
    });
  });

  describe('getLoanDueDate', () => {
    it('devuelve la fecha actual + 20 días formateada DD/MM/AAAA', () => {
      const from = new Date(2026, 0, 10); // 10/01/2026
      expect(getLoanDueDate(from)).toBe('30/01/2026');
    });

    it('maneja correctamente el cambio de mes', () => {
      const from = new Date(2026, 0, 25); // 25/01/2026 + 20 días = 14/02/2026
      expect(getLoanDueDate(from)).toBe('14/02/2026');
    });
  });
});
