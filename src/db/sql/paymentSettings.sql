-- name: selectByUser
SELECT * FROM PaymentSimulationSettings WHERE userId = ?;

-- name: selectIdByUser
SELECT id FROM PaymentSimulationSettings WHERE userId = ?;

-- name: insert
INSERT INTO PaymentSimulationSettings
  (userId, merchantName, originAccountNumber, merchantCUIT, merchantAccountNumber,
   visaEnabled, visaLast3, masterEnabled, masterLast3, loanEnabled, accountBalance)
VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);

-- name: updateByUser
UPDATE PaymentSimulationSettings
SET merchantName = ?, originAccountNumber = ?, merchantCUIT = ?, merchantAccountNumber = ?,
    visaEnabled = ?, visaLast3 = ?, masterEnabled = ?, masterLast3 = ?, loanEnabled = ?,
    accountBalance = ?
WHERE userId = ?;
