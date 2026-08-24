CREATE DATABASE IF NOT EXISTS employee_db;

USE employee_db;

CREATE TABLE IF NOT EXISTS employees (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    department VARCHAR(100) NOT NULL,
    salary DOUBLE NOT NULL
);

INSERT INTO employees (name, email, department, salary)
VALUES
('Ravi Kumar', 'ravi@example.com', 'DevOps', 75000),
('Suresh Kumar', 'suresh@example.com', 'Development', 65000),
('Priya Sharma', 'priya@example.com', 'QA', 60000);
