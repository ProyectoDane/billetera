-- name: insertMoney
INSERT INTO Money (image, amount, isCoins)
SELECT ?, ?, ?
WHERE NOT EXISTS (SELECT 1 FROM Money WHERE image = ?);

-- name: insertUser
INSERT INTO User (name, photo, surveyDone, tourDone)
SELECT '', '', 0, 0
WHERE NOT EXISTS (SELECT 1 FROM User WHERE id = ?);

-- name: insertPaymentSettings
INSERT INTO PaymentSimulationSettings
  (userId, merchantName, originAccountNumber, merchantCUIT, merchantAccountNumber,
   visaEnabled, visaLast3, masterEnabled, masterLast3, loanEnabled, accountBalance)
SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
WHERE NOT EXISTS (SELECT 1 FROM PaymentSimulationSettings WHERE userId = ?);
