import { detectLegacyVersion, LATEST_VERSION, LEGACY_CEILING, migrations } from '../migrations';

const FULL_COUNTS = { Money: 30, User: 10, PaymentSimulationSettings: 10 };

const fakeDb = ({
  hasUserTable = true,
  hasAccountBalance = true,
  hasUniqueIndex = true,
  counts = FULL_COUNTS,
} = {}) => ({
  getFirstAsync: jest.fn(async (query, params) => {
    if (query.includes('sqlite_master')) return hasUserTable && params[0] === 'User' ? { 1: 1 } : null;
    const [, table] = /FROM (\w+)$/.exec(query);
    return { total: counts[table] ?? 0 };
  }),
  getAllAsync: jest.fn(async (query) => {
    if (query.startsWith('PRAGMA table_info')) {
      return hasAccountBalance ? [{ name: 'id' }, { name: 'accountBalance' }] : [{ name: 'id' }];
    }
    return hasUniqueIndex ? [{ name: 'idx_wallet_user_money_unique' }] : [{ name: 'sqlite_autoindex_1' }];
  }),
});

describe('db/migrations.js', () => {
  it('exposes migrations with strictly increasing versions starting at 1', () => {
    expect(migrations.map((m) => m.version)).toEqual([1, 2, 3, 4, 5]);
    expect(LATEST_VERSION).toBe(5);
  });

  it('caps legacy detection below the versions that only stamped migrations reach', () => {
    expect(LEGACY_CEILING).toBeLessThan(LATEST_VERSION);
  });

  describe('detectLegacyVersion', () => {
    it('returns 0 when the database has no tables yet', async () => {
      expect(await detectLegacyVersion(fakeDb({ hasUserTable: false }))).toBe(0);
    });

    it('returns 1 when the accountBalance column is still missing', async () => {
      expect(await detectLegacyVersion(fakeDb({ hasAccountBalance: false }))).toBe(1);
    });

    it('returns 2 when the unique money index has not been created', async () => {
      expect(await detectLegacyVersion(fakeDb({ hasUniqueIndex: false }))).toBe(2);
    });

    it('returns 3 when reference data is incomplete', async () => {
      const counts = { ...FULL_COUNTS, Money: 12 };
      expect(await detectLegacyVersion(fakeDb({ counts }))).toBe(3);
    });

    it('stops at the legacy ceiling so later migrations still run', async () => {
      expect(await detectLegacyVersion(fakeDb())).toBe(LEGACY_CEILING);
    });
  });
});
