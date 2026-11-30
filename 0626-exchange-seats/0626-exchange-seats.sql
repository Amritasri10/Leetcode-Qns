# Write your MySQL query statement below

SELECT s1.id, s2.student
FROM Seat s1
JOIN Seat s2
    ON s1.id = s2.id + 1
WHERE s1.id % 2 = 0

UNION

SELECT s1.id, s2.student
FROM Seat s1
JOIN Seat s2
    ON s1.id = s2.id - 1
WHERE s1.id % 2 = 1

UNION

SELECT id, student
FROM Seat
WHERE id % 2 = 1
  AND id = (SELECT MAX(id) FROM Seat)

ORDER BY id;