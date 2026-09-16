-- Collapse duplicated (userId, moneyId) rows before the UNIQUE index can exist.

UPDATE Wallet
SET quantity = (SELECT SUM(dup.quantity) FROM Wallet AS dup
                WHERE dup.userId = Wallet.userId AND dup.moneyId = Wallet.moneyId)
WHERE id IN (SELECT MIN(id) FROM Wallet GROUP BY userId, moneyId);

DELETE FROM Wallet
WHERE id NOT IN (SELECT MIN(id) FROM Wallet GROUP BY userId, moneyId);

UPDATE Saving
SET quantity = (SELECT SUM(dup.quantity) FROM Saving AS dup
                WHERE dup.userId = Saving.userId AND dup.moneyId = Saving.moneyId)
WHERE id IN (SELECT MIN(id) FROM Saving GROUP BY userId, moneyId);

DELETE FROM Saving
WHERE id NOT IN (SELECT MIN(id) FROM Saving GROUP BY userId, moneyId);

DROP INDEX IF EXISTS idx_wallet_user_money;
DROP INDEX IF EXISTS idx_saving_user_money;

CREATE UNIQUE INDEX IF NOT EXISTS idx_wallet_user_money_unique ON Wallet (userId, moneyId);
CREATE UNIQUE INDEX IF NOT EXISTS idx_saving_user_money_unique ON Saving (userId, moneyId);

CREATE INDEX IF NOT EXISTS idx_wish_user_done ON Wish (userId, done);
CREATE INDEX IF NOT EXISTS idx_money_iscoins ON Money (isCoins);
CREATE INDEX IF NOT EXISTS idx_payment_settings_user ON PaymentSimulationSettings (userId);
