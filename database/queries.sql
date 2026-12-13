USE travel_budget;
-- 1. Усі країни за алфавітом
SELECT country_name, region FROM countries ORDER BY country_name;
-- 2. Міста з орієнтовними витратами до 100 EUR на день
SELECT city_name, daily_estimate FROM cities WHERE daily_estimate <= 100 ORDER BY daily_estimate;
-- 3. Пошук країни за частиною назви
SELECT country_name FROM countries WHERE country_name LIKE '%ія%';
-- 4. Країни трьох доступних регіонів
SELECT country_name, region FROM countries WHERE region IN ('Європа','Азія','Північна Америка');
-- 5. Подорожі за вказаний період
SELECT trip_name, start_date FROM trips WHERE start_date BETWEEN '2026-05-01' AND '2026-12-31';
-- 6. Подорожі з містом і країною (INNER JOIN)
SELECT t.trip_name, c.city_name, k.country_name
FROM trips t JOIN cities c ON c.city_id=t.city_id
JOIN countries k ON k.country_id=c.country_id;
-- 7. Усі користувачі та їхні подорожі (LEFT JOIN)
SELECT u.full_name, t.trip_name FROM users u LEFT JOIN trips t ON t.user_id=u.user_id;
-- 8. Витрати кожної подорожі в EUR
SELECT t.trip_name, ROUND(SUM(e.amount*r.rate_to_eur),2) AS spent_eur
FROM trips t JOIN expenses e ON e.trip_id=t.trip_id
JOIN exchange_rates r ON r.currency_code=e.currency_code AND r.rate_date=e.expense_date
GROUP BY t.trip_id,t.trip_name;
-- 9. Витрати за категоріями в EUR
SELECT k.category_name, ROUND(SUM(e.amount*r.rate_to_eur),2) AS total_eur
FROM expenses e JOIN expense_categories k ON k.category_id=e.category_id
JOIN exchange_rates r ON r.currency_code=e.currency_code AND r.rate_date=e.expense_date
GROUP BY k.category_id,k.category_name ORDER BY total_eur DESC;
-- 10. Подорожі з перевищенням бюджету (HAVING)
SELECT t.trip_name,t.planned_budget,ROUND(SUM(e.amount*r.rate_to_eur),2) AS spent_eur
FROM trips t JOIN expenses e ON e.trip_id=t.trip_id
JOIN exchange_rates r ON r.currency_code=e.currency_code AND r.rate_date=e.expense_date
GROUP BY t.trip_id,t.trip_name,t.planned_budget
HAVING spent_eur > t.planned_budget;
-- 11. Подорожі з бюджетом вище середнього (підзапит)
SELECT trip_name,planned_budget FROM trips
WHERE planned_budget > (SELECT AVG(planned_budget) FROM trips);
-- 12. Кількість країн у кожному регіоні
SELECT region,COUNT(*) AS countries_count FROM countries GROUP BY region ORDER BY region;
