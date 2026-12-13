-- Платформа обліку фінансів: бюджет подорожей (варіант 17)
-- Сумісно з MySQL 8.0+
DROP DATABASE IF EXISTS travel_budget;
CREATE DATABASE travel_budget CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE travel_budget;

CREATE TABLE currencies (
  currency_code CHAR(3) PRIMARY KEY,
  currency_name VARCHAR(60) NOT NULL
);
CREATE TABLE countries (
  country_id INT AUTO_INCREMENT PRIMARY KEY,
  country_name VARCHAR(100) NOT NULL UNIQUE,
  region VARCHAR(60) NOT NULL,
  currency_code CHAR(3) NOT NULL,
  FOREIGN KEY (currency_code) REFERENCES currencies(currency_code)
);
CREATE TABLE cities (
  city_id INT AUTO_INCREMENT PRIMARY KEY,
  country_id INT NOT NULL,
  city_name VARCHAR(100) NOT NULL,
  daily_estimate DECIMAL(10,2) NOT NULL CHECK (daily_estimate >= 0),
  FOREIGN KEY (country_id) REFERENCES countries(country_id)
);
CREATE TABLE users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE
);
CREATE TABLE trips (
  trip_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  city_id INT NOT NULL,
  trip_name VARCHAR(120) NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  planned_budget DECIMAL(10,2) NOT NULL CHECK (planned_budget >= 0),
  CHECK (end_date >= start_date),
  FOREIGN KEY (user_id) REFERENCES users(user_id),
  FOREIGN KEY (city_id) REFERENCES cities(city_id)
);
CREATE TABLE expense_categories (
  category_id INT AUTO_INCREMENT PRIMARY KEY,
  category_name VARCHAR(70) NOT NULL UNIQUE
);
CREATE TABLE exchange_rates (
  currency_code CHAR(3) NOT NULL,
  rate_date DATE NOT NULL,
  rate_to_eur DECIMAL(12,6) NOT NULL CHECK (rate_to_eur > 0),
  PRIMARY KEY (currency_code, rate_date),
  FOREIGN KEY (currency_code) REFERENCES currencies(currency_code)
);
CREATE TABLE expenses (
  expense_id INT AUTO_INCREMENT PRIMARY KEY,
  trip_id INT NOT NULL,
  category_id INT NOT NULL,
  currency_code CHAR(3) NOT NULL,
  expense_date DATE NOT NULL,
  amount DECIMAL(10,2) NOT NULL CHECK (amount > 0),
  FOREIGN KEY (trip_id) REFERENCES trips(trip_id) ON DELETE CASCADE,
  FOREIGN KEY (category_id) REFERENCES expense_categories(category_id),
  FOREIGN KEY (currency_code, expense_date) REFERENCES exchange_rates(currency_code, rate_date)
);

INSERT INTO currencies VALUES
('CAD','Канадський долар'),
('CNY','Китайський юань'),
('CZK','Чеська крона'),
('EUR','Євро'),
('HUF','Угорський форинт'),
('HKD','Гонконгський долар'),
('JPY','Японська єна'),
('KGS','Киргизький сом'),
('KRW','Південнокорейська вона'),
('KZT','Казахстанський тенге'),
('MNT','Монгольський тугрик'),
('NOK','Норвезька крона'),
('SEK','Шведська крона'),
('THB','Таїландський бат'),
('TRY','Турецька ліра'),
('TWD','Новий тайванський долар'),
('UZS','Узбецький сум');

INSERT INTO countries (country_name,region,currency_code) VALUES
('Чехія','Європа','CZK'),
('Словаччина','Європа','EUR'),
('Угорщина','Європа','HUF'),
('Німеччина','Європа','EUR'),
('Нідерланди','Європа','EUR'),
('Австрія','Європа','EUR'),
('Естонія','Європа','EUR'),
('Латвія','Європа','EUR'),
('Литва','Європа','EUR'),
('Фінляндія','Європа','EUR'),
('Швеція','Європа','SEK'),
('Норвегія','Європа','NOK'),
('Японія','Азія','JPY'),
('Південна Корея','Азія','KRW'),
('Тайвань','Азія','TWD'),
('Гонконг','Азія','HKD'),
('Китай','Азія','CNY'),
('Монголія','Азія','MNT'),
('Казахстан','Азія','KZT'),
('Узбекистан','Азія','UZS'),
('Киргизстан','Азія','KGS'),
('Туреччина','Азія','TRY'),
('Таїланд','Азія','THB'),
('Канада','Північна Америка','CAD');

INSERT INTO cities (country_id,city_name,daily_estimate) VALUES
(1,'Прага',75),
(2,'Братислава',75),
(3,'Будапешт',80),
(4,'Берлін',110),
(5,'Амстердам',120),
(6,'Відень',115),
(7,'Таллінн',85),
(8,'Рига',80),
(9,'Вільнюс',78),
(10,'Гельсінкі',125),
(11,'Стокгольм',120),
(12,'Осло',145),
(13,'Токіо',110),
(14,'Сеул',95),
(15,'Тайбей',90),
(16,'Гонконг',140),
(17,'Пекін',85),
(18,'Улан-Батор',65),
(19,'Астана',60),
(20,'Ташкент',50),
(21,'Бішкек',55),
(22,'Анкара',75),
(23,'Бангкок',65),
(24,'Оттава',125);

INSERT INTO users (full_name,email) VALUES
('Демо Користувач','demo@example.com'),
('Олена Приклад','olena@example.com'),
('Іван Тестовий','ivan@example.com');

INSERT INTO trips (user_id,city_id,trip_name,start_date,end_date,planned_budget) VALUES
(1,1,'Вихідні у Празі','2026-05-10','2026-05-17',900),
(1,23,'Подорож до Бангкока','2026-04-01','2026-04-08',1200),
(2,2,'Подорож до Братислави','2026-08-01','2026-08-10',300);

INSERT INTO expense_categories (category_name) VALUES
('Проживання'),('Харчування'),('Транспорт'),('Розваги');

INSERT INTO exchange_rates (currency_code,rate_date,rate_to_eur) VALUES
('EUR','2026-05-10',1.000000),('EUR','2026-05-11',1.000000),
('THB','2026-04-01',0.026000),('THB','2026-04-02',0.026000),
('EUR','2026-08-02',1.000000);

INSERT INTO expenses (trip_id,category_id,currency_code,expense_date,amount) VALUES
(1,1,'EUR','2026-05-10',280),(1,2,'EUR','2026-05-11',45),
(2,1,'THB','2026-04-01',60000),(2,3,'THB','2026-04-02',3000),
(3,1,'EUR','2026-08-02',350);
