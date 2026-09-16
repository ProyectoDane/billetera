import { TABLES } from './schema';
import { statementsOf } from './sqlFile';
import seedsSql from './sql/seeds.sql';

const sql = statementsOf(seedsSql);

const BILLS = [
  { image: '10BelgranoNuevo.png', amount: 10 },
  { image: '10BelgranoViejo.png', amount: 10 },
  { image: '20Guanaco.png', amount: 20 },
  { image: '20Rosas.png', amount: 20 },
  { image: '50Condor.png', amount: 50 },
  { image: '50Malvinas.png', amount: 50 },
  { image: '50Sarmiento.png', amount: 50 },
  { image: '100Eva.png', amount: 100 },
  { image: '100RocaV1.png', amount: 100 },
  { image: '100Taruca.png', amount: 100 },
  { image: '200.png', amount: 200 },
  { image: '500Yaguarete.png', amount: 500 },
  { image: '1000SanMartin.png', amount: 1000 },
  { image: '1000Hornero.png', amount: 1000 },
  { image: '2000GRIERSOM-CARRILLO.png', amount: 2000 },
  { image: '10000RemediosBelgrano.png', amount: 10000 },
  { image: '20000alberdi.png', amount: 20000 },
];

const COINS = [
  { image: '1Jacaranda.png', amount: 1 },
  { image: '1Sol.png', amount: 1 },
  { image: '2Independencia.png', amount: 2 },
  { image: '2PaloBorracho.png', amount: 2 },
  { image: '2Sol.png', amount: 2 },
  { image: '5Arrayan.png', amount: 5 },
  { image: '5CentavosBronce.png', amount: 0.05 },
  { image: '5CentavosPlata.png', amount: 0.05 },
  { image: '10Calden.png', amount: 10 },
  { image: '10Centavos.png', amount: 0.1 },
  { image: '25CentavosDorada.png', amount: 0.25 },
  { image: '25CentavosPlateada.png', amount: 0.25 },
  { image: '50Centavos.png', amount: 0.5 },
];

const SEEDED_USER_IDS = Array.from({ length: 10 }, (_, index) => index + 1);

const DEFAULT_PAYMENT_SETTINGS = {
  merchantName: 'Supermercado Ramón',
  originAccountNumber: '2643000900010358135019',
  merchantCUIT: '20-27826151-5',
  merchantAccountNumber: '2850590940090418135201',
  visaEnabled: 0,
  visaLast3: '',
  masterEnabled: 0,
  masterLast3: '',
  loanEnabled: 0,
  accountBalance: 100000,
};

export const SEEDED_ROW_COUNTS = {
  [TABLES.MONEY]: BILLS.length + COINS.length,
  [TABLES.USER]: SEEDED_USER_IDS.length,
  [TABLES.PAYMENT_SETTINGS]: SEEDED_USER_IDS.length,
};

const paymentSettingsParams = (userId) => {
  const s = DEFAULT_PAYMENT_SETTINGS;
  return [
    userId, s.merchantName, s.originAccountNumber, s.merchantCUIT, s.merchantAccountNumber,
    s.visaEnabled, s.visaLast3, s.masterEnabled, s.masterLast3, s.loanEnabled, s.accountBalance,
    userId,
  ];
};

export const seedReferenceData = async (db) => {
  for (const { image, amount } of BILLS) {
    await db.runAsync(sql.insertMoney, [image, amount, 0, image]);
  }
  for (const { image, amount } of COINS) {
    await db.runAsync(sql.insertMoney, [image, amount, 1, image]);
  }
  for (const userId of SEEDED_USER_IDS) {
    await db.runAsync(sql.insertUser, [userId]);
  }
  for (const userId of SEEDED_USER_IDS) {
    await db.runAsync(sql.insertPaymentSettings, paymentSettingsParams(userId));
  }
};
