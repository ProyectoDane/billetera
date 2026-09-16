-- Wallet and Saving were the same table under two names. Merge them into
-- MoneyHolding, told apart by `kind`.

CREATE TABLE IF NOT EXISTS MoneyHolding (
  id       INTEGER PRIMARY KEY AUTOINCREMENT,
  kind     TEXT NOT NULL CHECK (kind IN ('wallet', 'saving')),
  userId   INTEGER REFERENCES User (id),
  moneyId  INTEGER REFERENCES Money (id),
  quantity INTEGER NOT NULL DEFAULT 0
);

INSERT INTO MoneyHolding (kind, userId, moneyId, quantity)
SELECT 'wallet', userId, moneyId, quantity FROM Wallet
WHERE userId IS NOT NULL AND moneyId IS NOT NULL;

INSERT INTO MoneyHolding (kind, userId, moneyId, quantity)
SELECT 'saving', userId, moneyId, quantity FROM Saving
WHERE userId IS NOT NULL AND moneyId IS NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS idx_money_holding_unique
  ON MoneyHolding (kind, userId, moneyId);

DROP TABLE Wallet;
DROP TABLE Saving;
