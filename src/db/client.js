import * as SQLite from 'expo-sqlite';
import { detectLegacyVersion, migrations } from './migrations';
import { READ_USER_VERSION, writeUserVersion } from './pragma';

const DATABASE_NAME = 'db.DaneWallet';

let connection = null;

const stampVersion = (db, version) => db.execAsync(writeUserVersion(version));

const installedVersion = async (db) => {
  const row = await db.getFirstAsync(READ_USER_VERSION);
  const stamped = row?.user_version ?? 0;
  if (stamped > 0) return stamped;

  const detected = await detectLegacyVersion(db);
  if (detected > 0) await stampVersion(db, detected);
  return detected;
};

const migrate = async (db) => {
  const from = await installedVersion(db);

  for (const migration of migrations.filter(({ version }) => version > from)) {
    try {
      await db.withTransactionAsync(async () => {
        await migration.up(db);
        await stampVersion(db, migration.version);
      });
    } catch (err) {
      console.log(`Migration ${migration.version} (${migration.name}) failed: `, err?.message);
      return;
    }
  }
};

const connect = async () => {
  const db = await SQLite.openDatabaseAsync(DATABASE_NAME);
  global.db = db;
  try {
    await migrate(db);
  } catch (err) {
    console.log('Database initialization failed: ', err?.message);
  }
  return db;
};

const ready = () => {
  connection ??= connect().catch((err) => {
    connection = null;
    throw err;
  });
  return connection;
};

export const executeWrite = async (sql, params) => (await ready()).runAsync(sql, params);

export const executeSelect = async (sql, params) => (await ready()).getAllAsync(sql, params);

export const executeSelectOne = async (sql, params) => (await ready()).getFirstAsync(sql, params);

export const executeTransaction = async (work) => (await ready()).withTransactionAsync(work);

export const initialization = ready;
