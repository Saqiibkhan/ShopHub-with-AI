CREATE DATABASE project2025;
GO
USE project2025;
GO
CREATE TABLE Customers (
    customer_id INT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    city VARCHAR(100),
    region VARCHAR(100),
    signup_date DATE NOT NULL,
    gender CHAR(1) CHECK (gender IN ('M','F')),
    age INT CHECK (age >= 18),
    customer_segment VARCHAR(50),
    lifetime_value INT CHECK (lifetime_value >= 0)
);
INSERT INTO Customers
(customer_id, first_name, last_name, email, city, region, signup_date, gender, age, customer_segment, lifetime_value)
VALUES
(1,'Ayesha','Khan','ayesha.khan@example.com','Lahore','Punjab','2023-11-05','F',28,'Gold',1200),
(2,'Ali','Raza','ali.raza@example.com','Karachi','Sindh','2024-02-12','M',35,'Silver',760),
(3,'Fatima','Saeed','fatima.saeed@example.com','Islamabad','ICT','2022-07-20','F',31,'Platinum',2450),
(4,'Hassan','Iqbal','hassan.iqbal@example.com','Rawalpindi','Punjab','2024-01-10','M',29,'Bronze',320),
(5,'Zainab','Mir','zainab.mir@example.com','Multan','Punjab','2023-03-01','F',40,'Silver',980),
(6,'Omar','Ali','omar.ali@example.com','Karachi','Sindh','2023-09-13','M',32,'Gold',1500),
(7,'Maya','Shahid','maya.shahid@example.com','Lahore','Punjab','2024-01-28','F',26,'Bronze',450),
(8,'Bilal','Hashmi','bilal.hashmi@example.com','Quetta','Balochistan','2023-05-11','M',38,'Silver',890),
(9,'Hira','Malik','hira.malik@example.com','Sialkot','Punjab','2024-03-21','F',23,'Bronze',300),
(10,'Usman','Zafar','usman.zafar@example.com','Peshawar','KP','2022-11-08','M',41,'Platinum',2700),
(11,'Areeba','Jamil','areeba.jamil@example.com','Lahore','Punjab','2023-04-17','F',36,'Gold',1800),
(12,'Daniyal','Asad','daniyal.asad@example.com','Karachi','Sindh','2024-06-04','M',27,'Silver',720),
(13,'Noor','Ahmed','noor.ahmed@example.com','Islamabad','ICT','2023-08-19','F',30,'Gold',1440),
(14,'Rehan','Khalid','rehan.khalid@example.com','Multan','Punjab','2024-02-10','M',33,'Bronze',350),
(15,'Amina','Faisal','amina.faisal@example.com','Rawalpindi','Punjab','2023-10-05','F',37,'Platinum',2600);
-- Retrieve all customers
SELECT * FROM Customers;

-- Unique cities
SELECT DISTINCT city FROM Customers;

-- Total number of customers
SELECT COUNT(*) AS Total_Customers FROM Customers;

-- Average customer age
SELECT AVG(age) AS Average_Age FROM Customers;

-- Minimum lifetime value
SELECT MIN(lifetime_value) AS Minimum_Lifetime_Value FROM Customers;

-- Oldest customer age
SELECT MAX(age) AS Oldest_Customer FROM Customers;

-- Female customers
SELECT * FROM Customers WHERE gender = 'F';

-- Customers whose city contains letter 'a'
SELECT * FROM Customers WHERE city LIKE '%a%';

-- Customers sorted by lifetime value
SELECT * FROM Customers ORDER BY lifetime_value DESC;

-- Punjab customers aged 30 or above
SELECT * FROM Customers
WHERE region = 'Punjab' AND age >= 30;

-- Projection with alias
SELECT first_name AS Name, customer_segment AS Category
FROM Customers;
CREATE TABLE Orders (
    order_id INT PRIMARY KEY,
    customer_id INT NOT NULL,
    product_name VARCHAR(150) NOT NULL,
    quantity INT CHECK (quantity > 0),
    price DECIMAL(10,2) CHECK (price >= 0),
    order_date DATE NOT NULL,
    CONSTRAINT fk_customer
        FOREIGN KEY (customer_id)
        REFERENCES Customers(customer_id)
);
INSERT INTO Orders
(order_id, customer_id, product_name, quantity, price, order_date)
VALUES
(201, 1, 'Laptop', 1, 1200, '2024-01-05'),
(202, 3, 'Smartphone', 1, 800, '2024-01-12'),
(203, 2, 'Smartwatch', 2, 200, '2024-02-10'),
(204, 5, 'Keyboard', 1, 40, '2024-02-18'),
(205, 4, 'Mouse', 3, 20, '2024-03-01'),
(206, 7, 'Headphones', 2, 150, '2024-03-20'),
(207, 6, 'Laptop', 1, 1200, '2024-04-05'),
(208, 8, 'Phone Case', 4, 10, '2024-04-10'),
(209, 9, 'Charger', 2, 25, '2024-05-01'),
(210, 10, 'Tablet', 1, 500, '2024-05-15'),
(211, 11, 'Bluetooth Speaker', 1, 180, '2024-06-02'),
(212, 12, 'Monitor', 1, 300, '2024-06-22'),
(213, 13, 'USB Cable', 3, 8, '2024-07-01'),
(214, 14, 'Power Bank', 2, 35, '2024-07-11'),
(215, 15, 'Gaming Mouse', 1, 45, '2024-07-22');
-- Retrieve all orders
SELECT * FROM Orders;

-- Unique products
SELECT DISTINCT product_name FROM Orders;

-- Total revenue
SELECT SUM(price * quantity) AS Total_Revenue FROM Orders;

-- Average product price
SELECT AVG(price) AS Average_Price FROM Orders;

-- Lowest product price
SELECT MIN(price) AS Lowest_Price FROM Orders;

-- Maximum quantity ordered
SELECT MAX(quantity) AS Maximum_Quantity FROM Orders;

-- Orders sorted by price
SELECT * FROM Orders ORDER BY price DESC;

-- Products starting with 'S'
SELECT * FROM Orders WHERE product_name LIKE 'S%';

-- Total orders count
SELECT COUNT(*) AS Total_Orders FROM Orders;

-- High-value bulk orders
SELECT * FROM Orders
WHERE price > 200 AND quantity >= 2;

-- Top 5 recent orders (SQL Server)
SELECT TOP 5 * FROM Orders ORDER BY order_date DESC;
