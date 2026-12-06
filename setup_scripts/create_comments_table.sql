-- Create the database if it does not already exist
CREATE DATABASE IF NOT EXISTS cs208demo;

-- Select the database
USE cs208demo;

-- Create the customer comments table
CREATE TABLE IF NOT EXISTS comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    comment VARCHAR(1000) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);