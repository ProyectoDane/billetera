-- name: selectByKind
SELECT id, amount, image, isCoins
FROM Money
WHERE isCoins = ?
ORDER BY amount DESC, id DESC;
