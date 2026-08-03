import * as Wallet from '../../../../dataAccess/Wallet';
import * as Savings from '../../../../dataAccess/Savings';

import {
  calcularEntraSale,
  calcularEntraSaleManualPayment,
  calcularEntraSaleManualPaymentV2,
  innerSaveAddRemove,
  innerSaveAddRemoveSavings,
  innerSaveManualPayment,
  innerSaveManualPaymentSavings,
} from '../utils';

describe('AddRemove utils', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('calcularEntraSale', () => {
    it('should push to subMoney when quantity decreased', () => {
      const subMoney = [];
      const addMoney = [];
      const initialList = [{ id: 1, quantity: 5 }];
      const novedades = [{ id: 1, quantity: 2 }];

      calcularEntraSale(subMoney, addMoney, initialList, novedades);

      expect(subMoney).toEqual([{ money_id: 1, quantity: 3 }]);
      expect(addMoney).toEqual([]);
    });

    it('should push to addMoney when quantity increased', () => {
      const subMoney = [];
      const addMoney = [];
      const initialList = [{ id: 1, quantity: 2 }];
      const novedades = [{ id: 1, quantity: 5 }];

      calcularEntraSale(subMoney, addMoney, initialList, novedades);

      expect(addMoney).toEqual([{ money_id: 1, quantity: 3 }]);
      expect(subMoney).toEqual([]);
    });

    it('should not push anything when quantity is unchanged', () => {
      const subMoney = [];
      const addMoney = [];
      const initialList = [{ id: 1, quantity: 4 }];
      const novedades = [{ id: 1, quantity: 4 }];

      calcularEntraSale(subMoney, addMoney, initialList, novedades);

      expect(subMoney).toEqual([]);
      expect(addMoney).toEqual([]);
    });

    it('should handle multiple items with mixed changes', () => {
      const subMoney = [];
      const addMoney = [];
      const initialList = [
        { id: 1, quantity: 5 },
        { id: 2, quantity: 1 },
        { id: 3, quantity: 3 },
      ];
      const novedades = [
        { id: 1, quantity: 2 }, // decreased
        { id: 2, quantity: 4 }, // increased
        { id: 3, quantity: 3 }, // unchanged
      ];

      calcularEntraSale(subMoney, addMoney, initialList, novedades);

      expect(subMoney).toEqual([{ money_id: 1, quantity: 3 }]);
      expect(addMoney).toEqual([{ money_id: 2, quantity: 3 }]);
    });
  });

  describe('calcularEntraSaleManualPayment', () => {
    it('should only compare against initial items with quantity > 0', () => {
      const subMoney = [];
      const initialList = [
        { id: 1, quantity: 0 },
        { id: 2, quantity: 5 },
      ];
      const novedades = [{ id: 2, quantity: 3 }];

      calcularEntraSaleManualPayment(subMoney, initialList, novedades);

      expect(subMoney).toEqual([{ money_id: 2, quantity: 2 }]);
    });

    it('should not push when actual value is greater or equal', () => {
      const subMoney = [];
      const initialList = [{ id: 1, quantity: 4 }];
      const novedades = [{ id: 1, quantity: 4 }];

      calcularEntraSaleManualPayment(subMoney, initialList, novedades);

      expect(subMoney).toEqual([]);
    });
  });

  describe('calcularEntraSaleManualPaymentV2', () => {
    it('should push to subMoney when quantity decreased', () => {
      const subMoney = [];
      const initial = [{ id: 1, quantity: 5 }];
      const novedades = [{ id: 1, quantity: 1 }];

      calcularEntraSaleManualPaymentV2(subMoney, initial, novedades);

      expect(subMoney).toEqual([{ money_id: 1, quantity: 4 }]);
    });

    it('should not push when quantity increased or stayed the same', () => {
      const subMoney = [];
      const initial = [{ id: 1, quantity: 1 }];
      const novedades = [{ id: 1, quantity: 5 }];

      calcularEntraSaleManualPaymentV2(subMoney, initial, novedades);

      expect(subMoney).toEqual([]);
    });

    it('should handle an empty novedades array without iterating', () => {
      const subMoney = [];

      calcularEntraSaleManualPaymentV2(subMoney, [], []);

      expect(subMoney).toEqual([]);
    });
  });

  describe('innerSaveAddRemove', () => {
    it('should insert added money and delete subtracted money for both coins and bills', async () => {
      const insertSpy = jest.spyOn(Wallet, 'insertMoneyToWallet').mockResolvedValue();
      const deleteSpy = jest.spyOn(Wallet, 'deleteMoneyWallet').mockResolvedValue();

      const initialCoins = [{ id: 10, quantity: 1 }];
      const coins = [{ id: 10, quantity: 3 }]; // increased -> add
      const initialBills = [{ id: 20, quantity: 5 }];
      const bills = [{ id: 20, quantity: 2 }]; // decreased -> sub

      await innerSaveAddRemove(1, initialCoins, coins, initialBills, bills);

      expect(insertSpy).toHaveBeenCalledWith(1, 10, 2);
      expect(deleteSpy).toHaveBeenCalledWith(1, 20, 3);

      insertSpy.mockRestore();
      deleteSpy.mockRestore();
    });

    it('should not call insert/delete when nothing changed', async () => {
      const insertSpy = jest.spyOn(Wallet, 'insertMoneyToWallet').mockResolvedValue();
      const deleteSpy = jest.spyOn(Wallet, 'deleteMoneyWallet').mockResolvedValue();

      const initialCoins = [{ id: 10, quantity: 1 }];
      const coins = [{ id: 10, quantity: 1 }];
      const initialBills = [{ id: 20, quantity: 5 }];
      const bills = [{ id: 20, quantity: 5 }];

      await innerSaveAddRemove(1, initialCoins, coins, initialBills, bills);

      expect(insertSpy).not.toHaveBeenCalled();
      expect(deleteSpy).not.toHaveBeenCalled();

      insertSpy.mockRestore();
      deleteSpy.mockRestore();
    });
  });

  describe('innerSaveAddRemoveSavings', () => {
    it('should insert added money and delete subtracted money for savings', async () => {
      const insertSpy = jest.spyOn(Savings, 'insertMoneyToSaving').mockResolvedValue();
      const deleteSpy = jest.spyOn(Savings, 'deleteMoneySaving').mockResolvedValue();

      const initialCoins = [{ id: 10, quantity: 1 }];
      const coins = [{ id: 10, quantity: 3 }];
      const initialBills = [{ id: 20, quantity: 5 }];
      const bills = [{ id: 20, quantity: 2 }];

      await innerSaveAddRemoveSavings(1, initialCoins, coins, initialBills, bills);

      expect(insertSpy).toHaveBeenCalledWith(1, 10, 2);
      expect(deleteSpy).toHaveBeenCalledWith(1, 20, 3);

      insertSpy.mockRestore();
      deleteSpy.mockRestore();
    });
  });

  describe('innerSaveManualPayment', () => {
    it('should only delete money for decreased quantities', async () => {
      const deleteSpy = jest.spyOn(Wallet, 'deleteMoneyWallet').mockResolvedValue();

      const initialCoins = [{ id: 10, quantity: 5 }];
      const coins = [{ id: 10, quantity: 2 }];
      const initialBills = [{ id: 20, quantity: 3 }];
      const bills = [{ id: 20, quantity: 3 }]; // unchanged

      await innerSaveManualPayment(1, initialCoins, coins, initialBills, bills);

      expect(deleteSpy).toHaveBeenCalledTimes(1);
      expect(deleteSpy).toHaveBeenCalledWith(1, 10, 3);

      deleteSpy.mockRestore();
    });

    it('should not call delete when subMoney is empty', async () => {
      const deleteSpy = jest.spyOn(Wallet, 'deleteMoneyWallet').mockResolvedValue();

      const initialCoins = [{ id: 10, quantity: 2 }];
      const coins = [{ id: 10, quantity: 2 }];
      const initialBills = [{ id: 20, quantity: 3 }];
      const bills = [{ id: 20, quantity: 3 }];

      await innerSaveManualPayment(1, initialCoins, coins, initialBills, bills);

      expect(deleteSpy).not.toHaveBeenCalled();

      deleteSpy.mockRestore();
    });
  });

  describe('innerSaveManualPaymentSavings', () => {
    it('should delete savings money for decreased quantities', async () => {
      const deleteSpy = jest.spyOn(Savings, 'deleteMoneySaving').mockResolvedValue();

      const initialCoins = [{ id: 10, quantity: 5 }];
      const coins = [{ id: 10, quantity: 1 }];
      const initialBills = [{ id: 20, quantity: 4 }];
      const bills = [{ id: 20, quantity: 4 }];

      await innerSaveManualPaymentSavings(1, initialCoins, coins, initialBills, bills);

      expect(deleteSpy).toHaveBeenCalledTimes(1);
      expect(deleteSpy).toHaveBeenCalledWith(1, 10, 4);

      deleteSpy.mockRestore();
    });
  });
});
