CREATE TABLE IF NOT EXISTS User (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  photo TEXT,
  surveyDone INTEGER,
  tourDone INTEGER
);

CREATE TABLE IF NOT EXISTS Money (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  image TEXT,
  amount REAL,
  isCoins INTEGER
);

CREATE TABLE IF NOT EXISTS Wish (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  value INTEGER,
  icon TEXT,
  done INTEGER,
  userId INTEGER REFERENCES User (id)
);

CREATE TABLE IF NOT EXISTS Wallet (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  quantity INTEGER,
  moneyId INTEGER REFERENCES Money (id),
  userId INTEGER REFERENCES User (id)
);

CREATE TABLE IF NOT EXISTS Saving (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  quantity INTEGER,
  moneyId INTEGER REFERENCES Money (id),
  userId INTEGER REFERENCES User (id)
);

CREATE TABLE IF NOT EXISTS PaymentSimulationSettings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  userId INTEGER REFERENCES User (id),
  merchantName TEXT,
  originAccountNumber TEXT,
  merchantCUIT TEXT,
  merchantAccountNumber TEXT,
  visaEnabled INTEGER,
  visaLast3 TEXT,
  masterEnabled INTEGER,
  masterLast3 TEXT,
  loanEnabled INTEGER
);
