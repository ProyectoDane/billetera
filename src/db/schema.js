export const TABLES = {
  USER: 'User',
  MONEY: 'Money',
  WISH: 'Wish',
  MONEY_HOLDING: 'MoneyHolding',
  PAYMENT_SETTINGS: 'PaymentSimulationSettings',
};

export const HOLDING_KIND = {
  WALLET: 'wallet',
  SAVING: 'saving',
};

export const INDEXES = {
  WALLET_USER_MONEY: 'idx_wallet_user_money_unique',
  MONEY_HOLDING_UNIQUE: 'idx_money_holding_unique',
  WISH_USER_DONE: 'idx_wish_user_done',
  MONEY_IS_COINS: 'idx_money_iscoins',
  PAYMENT_SETTINGS_USER: 'idx_payment_settings_user',
};

export const LEGACY_TABLES = {
  WALLET: 'Wallet',
  SAVING: 'Saving',
};

export const PAYMENT_SETTINGS_BALANCE_COLUMN = 'accountBalance';
