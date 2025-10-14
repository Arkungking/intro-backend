select * from customer;

select * from address;

select * from city;

select * from country;

select c.first_name, c.last_name, a.address, ct.city, cy.country
from
    customer c
    join address a on c.address_id = a.address_id
    join city ct on a.city_id = ct.city_id
    join country cy on ct.country_id = cy.country_id;

-- inner join
select *
from country cy
    inner join city ct on cy.country_id = ct.country_id;

-- left & right join
select *
from customer c
    left join actor a on c.last_name = a.last_name;

select *
from customer c
    right join actor a on c.last_name = a.last_name;

-- cross join
select * from customer cross join actor;

-- one to one (1:1)
select * from customer where address_id = 5;

select * from address where address_id = 5;

-- one to many (1:M)
select * from customer where customer_id = 1;

select * from rental where customer_id = 1;

-- many to many (M:M)
select * from actor

-- aggregate function

-- count
select count(*) as total_film from film;

-- avg
select avg(rental_rate) as avg_rental_rate from film;

-- sum
select sum(rental_rate) as sum_rental_rate from film;

-- max
select max(rental_rate) as max_rental_rate from film;

-- min
select min(rental_rate) as min_rental_rate from film;

-- subquery
select *
from film
where
    rental_duration > (
        select avg(rental_duration)
        from film
    );