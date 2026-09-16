-- name: selectByUserAndStatus
SELECT * FROM Wish WHERE userId = ? AND done = ?;

-- name: selectById
SELECT * FROM Wish WHERE id = ?;

-- name: insert
INSERT INTO Wish (name, value, icon, done, userId) VALUES (?, ?, ?, ?, ?);

-- name: markDone
UPDATE Wish SET done = 1 WHERE id = ?;

-- name: update
UPDATE Wish SET name = ?, value = ?, icon = ? WHERE id = ?;

-- name: remove
DELETE FROM Wish WHERE id = ?;
