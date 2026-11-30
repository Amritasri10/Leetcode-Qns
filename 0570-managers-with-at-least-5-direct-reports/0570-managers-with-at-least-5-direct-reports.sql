# Write your MySQL query statement below

select e.name
from Employee e
join Employee m
on e.id =m.managerID
group by m.managerID
having count(m.managerID) >=5