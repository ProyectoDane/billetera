-- name: selectById
SELECT * FROM User WHERE id = ?;

-- name: selectAll
SELECT * FROM User ORDER BY id;

-- name: selectProgress
SELECT surveyDone, tourDone FROM User WHERE id = ?;

-- name: updateSurveyDone
UPDATE User SET surveyDone = ? WHERE id = ?;

-- name: updateTourDone
UPDATE User SET tourDone = ? WHERE id = ?;

-- name: updatePhoto
UPDATE User SET photo = ? WHERE id = ?;

-- name: updateName
UPDATE User SET name = ? WHERE id = ?;
