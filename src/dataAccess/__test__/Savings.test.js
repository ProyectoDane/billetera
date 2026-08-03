jest.mock('../dineroBase');

import { getDinero, insertDinero, deleteDinero } from '../dineroBase';
import { getDineroSaving, insertMoneyToSaving, deleteMoneySaving } from '../Savings';

afterEach(() => {
  jest.clearAllMocks();
});

describe('Savings dataAccess', () => {
  it('getDineroSaving delegates to getDinero with Saving table', async () => {
    getDinero.mockResolvedValueOnce([{ id: 1 }]);

    const result = await getDineroSaving(1);

    expect(getDinero).toHaveBeenCalledWith('Saving', 1);
    expect(result).toEqual([{ id: 1 }]);
  });

  it('getDineroSaving uses default money_id when not provided', async () => {
    getDinero.mockResolvedValueOnce([]);

    await getDineroSaving();

    expect(getDinero).toHaveBeenCalledWith('Saving', 1);
  });

  it('insertMoneyToSaving delegates to insertDinero with Saving table', async () => {
    insertDinero.mockResolvedValueOnce(undefined);

    await insertMoneyToSaving(1, 2, 3);

    expect(insertDinero).toHaveBeenCalledWith('Saving', 1, 2, 3);
  });

  it('insertMoneyToSaving uses defaults when not provided', async () => {
    insertDinero.mockResolvedValueOnce(undefined);

    await insertMoneyToSaving();

    expect(insertDinero).toHaveBeenCalledWith('Saving', 1, 2, 1);
  });

  it('deleteMoneySaving delegates to deleteDinero with Saving table', async () => {
    deleteDinero.mockResolvedValueOnce(undefined);

    await deleteMoneySaving(1, 2, 3);

    expect(deleteDinero).toHaveBeenCalledWith('Saving', 1, 2, 3);
  });

  it('deleteMoneySaving uses defaults when not provided', async () => {
    deleteDinero.mockResolvedValueOnce(undefined);

    await deleteMoneySaving();

    expect(deleteDinero).toHaveBeenCalledWith('Saving', 1, 2, 1);
  });
});
