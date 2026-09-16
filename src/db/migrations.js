import { countRows, indexList, TABLE_EXISTS, tableInfo } from './pragma';
import { INDEXES, LEGACY_TABLES, PAYMENT_SETTINGS_BALANCE_COLUMN, TABLES } from './schema';
import { SEEDED_ROW_COUNTS, seedReferenceData } from './seeds';
import createTables from './sql/migrations/001_create_tables.sql';
import addAccountBalance from './sql/migrations/002_add_account_balance.sql';
import uniqueMoneyIndexes from './sql/migrations/003_unique_money_indexes.sql';
import mergeMoneyHoldings from './sql/migrations/005_merge_money_holdings.sql';

const script = (sql) => (db) => db.execAsync(sql);

export const migrations = [
  { version: 1, name: 'create-tables', up: script(createTables) },
  { version: 2, name: 'add-account-balance', up: script(addAccountBalance) },
  { version: 3, name: 'unique-money-indexes', up: script(uniqueMoneyIndexes) },
  { version: 4, name: 'seed-reference-data', up: seedReferenceData },
  { version: 5, name: 'merge-money-holdings', up: script(mergeMoneyHoldings) },
];

export const LATEST_VERSION = migrations[migrations.length - 1].version;

// Highest version a database created before `user_version` stamping can be at.
// Everything past it was only ever reached through a stamped migration.
export const LEGACY_CEILING = 4;

const tableExists = async (db, table) => (await db.getFirstAsync(TABLE_EXISTS, [table])) !== null;

const columnExists = async (db, table, column) => {
  const columns = await db.getAllAsync(tableInfo(table));
  return columns.some((c) => c.name === column);
};

const indexExists = async (db, table, index) => {
  const indexes = await db.getAllAsync(indexList(table));
  return indexes.some((i) => i.name === index);
};

const isFullySeeded = async (db) => {
  for (const [table, expected] of Object.entries(SEEDED_ROW_COUNTS)) {
    const { total } = await db.getFirstAsync(countRows(table));
    if (total < expected) return false;
  }
  return true;
};

export const detectLegacyVersion = async (db) => {
  if (!(await tableExists(db, TABLES.USER))) return 0;
  if (!(await columnExists(db, TABLES.PAYMENT_SETTINGS, PAYMENT_SETTINGS_BALANCE_COLUMN))) return 1;
  if (!(await indexExists(db, LEGACY_TABLES.WALLET, INDEXES.WALLET_USER_MONEY))) return 2;
  if (!(await isFullySeeded(db))) return 3;
  return LEGACY_CEILING;
};
