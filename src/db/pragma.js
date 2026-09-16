export const TABLE_EXISTS = "SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ?";
export const tableInfo = (table) => `PRAGMA table_info(${table})`;
export const indexList = (table) => `PRAGMA index_list(${table})`;
export const countRows = (table) => `SELECT COUNT(*) AS total FROM ${table}`;
export const READ_USER_VERSION = 'PRAGMA user_version';
export const writeUserVersion = (version) => `PRAGMA user_version = ${version}`;
