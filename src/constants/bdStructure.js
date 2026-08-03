export const queryCreateTables = [
  'CREATE TABLE IF NOT EXISTS User (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, photo TEXT, surveyDone INTEGER, tourDone INTEGER)',
  'CREATE TABLE IF NOT EXISTS Money (id INTEGER PRIMARY KEY AUTOINCREMENT, image TEXT, amount REAL, isCoins INTEGER)',
  'CREATE TABLE IF NOT EXISTS Wish (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, value INTEGER, icon TEXT, done INTEGER, userId INTEGER REFERENCES User(id))',
  'CREATE TABLE IF NOT EXISTS Wallet (id INTEGER PRIMARY KEY AUTOINCREMENT, quantity INTEGER, moneyId INTEGER REFERENCES Money(id), userId INTEGER REFERENCES User(id))',
  'CREATE TABLE IF NOT EXISTS Saving (id INTEGER PRIMARY KEY AUTOINCREMENT, quantity INTEGER, moneyId INTEGER REFERENCES Money(id), userId INTEGER REFERENCES User(id))',
  'CREATE TABLE IF NOT EXISTS PaymentSimulationSettings (id INTEGER PRIMARY KEY AUTOINCREMENT, userId INTEGER REFERENCES User(id), merchantName TEXT, originAccountNumber TEXT, merchantCUIT TEXT, merchantAccountNumber TEXT, visaEnabled INTEGER, visaLast3 TEXT, masterEnabled INTEGER, masterLast3 TEXT, loanEnabled INTEGER, accountBalance REAL)',
];

/**
 * Migraciones para bases de datos ya existentes (creadas antes de agregar
 * una columna nueva a una tabla ya existente). `ALTER TABLE ... ADD COLUMN`
 * falla si la columna ya existe, por lo que cada sentencia se ejecuta de
 * forma individual y tolerante a errores (ver `executeMigrationQuery` en
 * `src/db/queries.js`).
 */
export const queryMigrations = [
  'ALTER TABLE PaymentSimulationSettings ADD COLUMN accountBalance REAL',
];

export const queryInsertMoney = [
  'INSERT INTO Money (image, amount, isCoins) SELECT "10BelgranoNuevo.png", 10, 0 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "10BelgranoNuevo.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "10BelgranoViejo.png", 10, 0 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "10BelgranoViejo.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "20Guanaco.png", 20, 0 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "20Guanaco.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "20Rosas.png", 20, 0 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "20Rosas.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "50Condor.png", 50, 0 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "50Condor.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "50Malvinas.png", 50, 0 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "50Malvinas.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "50Sarmiento.png", 50, 0 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "50Sarmiento.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "100Eva.png", 100, 0 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "100Eva.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "100RocaV1.png", 100, 0 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "100RocaV1.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "100Taruca.png", 100, 0 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "100Taruca.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "200.png", 200, 0 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "200.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "500Yaguarete.png", 500, 0 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "500Yaguarete.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "1000SanMartin.png", 1000, 0 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "1000SanMartin.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "1000Hornero.png", 1000, 0 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "1000Hornero.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "2000GRIERSOM-CARRILLO.png", 2000, 0 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "2000GRIERSOM-CARRILLO.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "10000RemediosBelgrano.png", 10000, 0 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "10000RemediosBelgrano.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "20000alberdi.png", 20000, 0 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "20000alberdi.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "1Jacaranda.png", 1, 1 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "1Jacaranda.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "1Sol.png", 1, 1 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "1Sol.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "2Independencia.png", 2, 1 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "2Independencia.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "2PaloBorracho.png", 2, 1 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "2PaloBorracho.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "2Sol.png", 2, 1 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "2Sol.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "5Arrayan.png", 5, 1 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "5Arrayan.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "5CentavosBronce.png", 0.05, 1 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "5CentavosBronce.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "5CentavosPlata.png", 0.05, 1 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "5CentavosPlata.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "10Calden.png", 10, 1 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "10Calden.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "10Centavos.png", 0.10, 1 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "10Centavos.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "25CentavosDorada.png", 0.25, 1 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "25CentavosDorada.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "25CentavosPlateada.png", 0.25, 1 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "25CentavosPlateada.png");',
  'INSERT INTO Money (image, amount, isCoins) SELECT "50Centavos.png", 0.5, 1 WHERE NOT EXISTS(SELECT 1 FROM Money WHERE image = "50Centavos.png");',
];

export const queryInsertPaymentSettings = Array.from({ length: 10 }, (_, i) => i + 1).map(
  (userId) => `INSERT INTO PaymentSimulationSettings
      (userId, merchantName, originAccountNumber, merchantCUIT, merchantAccountNumber,
       visaEnabled, visaLast3, masterEnabled, masterLast3, loanEnabled, accountBalance)
    SELECT ${userId}, "Supermercado Ramón", "2643000900010358135019", "20-27826151-5",
      "2850590940090418135201", 0, "", 0, "", 0, 100000
    WHERE NOT EXISTS(SELECT 1 FROM PaymentSimulationSettings WHERE userId = ${userId});`
);

export const queryInsertUser = [
  'INSERT INTO User (name, photo, surveyDone, tourDone) SELECT "", "", 0, 0 WHERE NOT EXISTS(SELECT 1 FROM User WHERE id = 1);',
  'INSERT INTO User (name, photo, surveyDone, tourDone) SELECT "", "", 0, 0 WHERE NOT EXISTS(SELECT 1 FROM User WHERE id = 2);',
  'INSERT INTO User (name, photo, surveyDone, tourDone) SELECT "", "", 0, 0 WHERE NOT EXISTS(SELECT 1 FROM User WHERE id = 3);',
  'INSERT INTO User (name, photo, surveyDone, tourDone) SELECT "", "", 0, 0 WHERE NOT EXISTS(SELECT 1 FROM User WHERE id = 4);',
  'INSERT INTO User (name, photo, surveyDone, tourDone) SELECT "", "", 0, 0 WHERE NOT EXISTS(SELECT 1 FROM User WHERE id = 5);',
  'INSERT INTO User (name, photo, surveyDone, tourDone) SELECT "", "", 0, 0 WHERE NOT EXISTS(SELECT 1 FROM User WHERE id = 6);',
  'INSERT INTO User (name, photo, surveyDone, tourDone) SELECT "", "", 0, 0 WHERE NOT EXISTS(SELECT 1 FROM User WHERE id = 7);',
  'INSERT INTO User (name, photo, surveyDone, tourDone) SELECT "", "", 0, 0 WHERE NOT EXISTS(SELECT 1 FROM User WHERE id = 8);',
  'INSERT INTO User (name, photo, surveyDone, tourDone) SELECT "", "", 0, 0 WHERE NOT EXISTS(SELECT 1 FROM User WHERE id = 9);',
  'INSERT INTO User (name, photo, surveyDone, tourDone) SELECT "", "", 0, 0 WHERE NOT EXISTS(SELECT 1 FROM User WHERE id = 10);',
];
