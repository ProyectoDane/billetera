jest.mock('../../db/queries');

afterEach(() => {
  jest.clearAllMocks();
  jest.resetModules();
});

describe('Money dataAccess', () => {
  it('getBills maps rows and populates cache on first call', async () => {
    jest.resetModules();
    const { executeSelect } = require('../../db/queries');
    executeSelect.mockResolvedValueOnce([
      { id: 1, amount: 100, image: 'img100', isCoins: 0 },
      { id: 2, amount: 50, image: 'img50', isCoins: 0 },
    ]);
    const { getBills } = require('../Money');

    const result = await getBills();

    expect(result).toEqual([
      { id: 1, amount: 100, image: 'img100', isCoins: false, quantity: 0 },
      { id: 2, amount: 50, image: 'img50', isCoins: false, quantity: 0 },
    ]);
    expect(executeSelect).toHaveBeenCalledWith(
      expect.stringContaining('WHERE isCoins = ?'),
      [0]
    );
    expect(executeSelect).toHaveBeenCalledTimes(1);
  });

  it('getBills reuses cache on subsequent calls (does not re-query)', async () => {
    jest.resetModules();
    const { executeSelect } = require('../../db/queries');
    executeSelect.mockResolvedValueOnce([{ id: 1, amount: 100, image: 'img100', isCoins: 0 }]);
    const { getBills } = require('../Money');

    await getBills();
    await getBills();

    expect(executeSelect).toHaveBeenCalledTimes(1);
  });

  it('getCoins maps rows and populates cache on first call', async () => {
    jest.resetModules();
    const { executeSelect } = require('../../db/queries');
    executeSelect.mockResolvedValueOnce([
      { id: 3, amount: 10, image: 'img10', isCoins: 1 },
    ]);
    const { getCoins } = require('../Money');

    const result = await getCoins();

    expect(result).toEqual([
      { id: 3, amount: 10, image: 'img10', isCoins: true, quantity: 0 },
    ]);
    expect(executeSelect).toHaveBeenCalledWith(
      expect.stringContaining('WHERE isCoins = ?'),
      [1]
    );
  });

  it('getCoins reuses cache on subsequent calls (does not re-query)', async () => {
    jest.resetModules();
    const { executeSelect } = require('../../db/queries');
    executeSelect.mockResolvedValueOnce([{ id: 3, amount: 10, image: 'img10', isCoins: 1 }]);
    const { getCoins } = require('../Money');

    await getCoins();
    await getCoins();

    expect(executeSelect).toHaveBeenCalledTimes(1);
  });

  it('returns empty array and logs error when query rejects', async () => {
    jest.resetModules();
    const { executeSelect } = require('../../db/queries');
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    executeSelect.mockRejectedValueOnce(new Error('boom'));
    const { getBills } = require('../Money');

    const result = await getBills();

    expect(result).toEqual([]);
    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });

  it('does not cache empty results, re-queries on next call', async () => {
    jest.resetModules();
    const { executeSelect } = require('../../db/queries');
    executeSelect.mockResolvedValueOnce([]);
    executeSelect.mockResolvedValueOnce([{ id: 5, amount: 20, image: 'img20', isCoins: 0 }]);
    const { getBills } = require('../Money');

    const first = await getBills();
    const second = await getBills();

    expect(first).toEqual([]);
    expect(second).toEqual([
      { id: 5, amount: 20, image: 'img20', isCoins: false, quantity: 0 },
    ]);
    expect(executeSelect).toHaveBeenCalledTimes(2);
  });
});
