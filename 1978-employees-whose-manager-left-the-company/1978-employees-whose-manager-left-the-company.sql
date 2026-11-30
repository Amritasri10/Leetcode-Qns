# Write your MySQL query statement below
SELECT a.employee_id FROM employees a
left join employees b
ON a.manager_id = b.employee_id
WHERE a.manager_id is not null
AND b.employee_id is null
AND a.salary < 30000
ORDER BY a.employee_id
