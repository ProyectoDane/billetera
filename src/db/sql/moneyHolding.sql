-- Every statement takes `kind` ('wallet' or 'saving') as its first bound value.

-- name: selectWithMoney
SELECT *
FROM MoneyHolding AS h
INNER JOIN Money AS m ON m.id = h.moneyId
WHERE h.kind = ? AND h.userId = ?;

-- name: addQuantity
INSERT INTO MoneyHolding (kind, userId, moneyId, quantity)
VALUES (?, ?, ?, ?)
ON CONFLICT (kind, userId, moneyId)
DO UPDATE SET quantity = quantity + excluded.quantity;

-- name: subtractQuantity
UPDATE MoneyHolding SET quantity = quantity - ?
WHERE kind = ? AND userId = ? AND moneyId = ?;

-- name: deleteDepletedForUser
DELETE FROM MoneyHolding
WHERE kind = ? AND userId = ? AND quantity <= 0;
