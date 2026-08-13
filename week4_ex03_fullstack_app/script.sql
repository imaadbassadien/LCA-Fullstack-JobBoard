CREATE DATABASE IF NOT EXISTS jobboard_za;
USE jobboard_za;

CREATE TABLE IF NOT EXISTS jobs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  company VARCHAR(255) NOT NULL,
  location VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Optional seed data
INSERT INTO jobs (title, company, location, description) VALUES
('Junior Web Developer', 'TechCorp', 'Cape Town', 'Build modern web apps with JavaScript and PHP.'),
('Data Analyst Intern', 'DataWorks', 'Remote', 'Analyze datasets and create dashboards.');