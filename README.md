# PropZone - Real Estate Website

## Technologies Used
- HTML
- CSS
- JavaScript
- PHP
- MySQL

## How to Run the Project

1. Install XAMPP
2. Start Apache and MySQL
3. Place project folder inside htdocs
4. Create database: propzone_db
5. Create table:

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100),
  message TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

6. Open browser:
http://localhost/propzone/