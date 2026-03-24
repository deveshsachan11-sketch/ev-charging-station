-- ChargeHub EV Charging Station Database
-- Create database
CREATE DATABASE IF NOT EXISTS charging_hub;
USE charging_hub;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(100),
    phone VARCHAR(20),
    vehicle_type VARCHAR(50),
    last_login TIMESTAMP,
    reset_token VARCHAR(255),
    reset_token_expiry DATETIME,
    is_active TINYINT DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_username (username)
);

-- Charging Stations table
CREATE TABLE IF NOT EXISTS charging_stations (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(150) NOT NULL,
    location VARCHAR(100) NOT NULL,
    address VARCHAR(255) NOT NULL,
    city VARCHAR(100),
    state VARCHAR(50),
    zip_code VARCHAR(10),
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    connector_type VARCHAR(50) NOT NULL, -- Type 1, Type 2, CCS, Tesla, etc.
    power_kw INT,
    total_chargers INT DEFAULT 1,
    available_chargers INT DEFAULT 1,
    status ENUM('Available', 'Occupied', 'Maintenance') DEFAULT 'Available',
    price_per_hour DECIMAL(8, 2),
    operating_hours VARCHAR(100) DEFAULT '24/7',
    phone VARCHAR(20),
    email VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_location (location),
    INDEX idx_status (status),
    INDEX idx_connector (connector_type)
);

-- Reservations table
CREATE TABLE IF NOT EXISTS reservations (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    station_id INT NOT NULL,
    charger_id INT,
    reservation_date DATE,
    start_time TIME,
    end_time TIME,
    duration_hours INT,
    status ENUM('Pending', 'Active', 'Completed', 'Cancelled') DEFAULT 'Pending',
    total_cost DECIMAL(10, 2),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (station_id) REFERENCES charging_stations(id),
    INDEX idx_user (user_id),
    INDEX idx_station (station_id),
    INDEX idx_date (reservation_date)
);

-- Charger Units table
CREATE TABLE IF NOT EXISTS chargers (
    id INT PRIMARY KEY AUTO_INCREMENT,
    station_id INT NOT NULL,
    charger_number INT,
    connector_type VARCHAR(50),
    status ENUM('Available', 'In Use', 'Maintenance', 'Faulty') DEFAULT 'Available',
    last_maintenance DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (station_id) REFERENCES charging_stations(id),
    INDEX idx_station (station_id)
);

-- Pricing table
CREATE TABLE IF NOT EXISTS pricing (
    id INT PRIMARY KEY AUTO_INCREMENT,
    station_id INT NOT NULL,
    connector_type VARCHAR(50),
    peak_price DECIMAL(8, 2),
    off_peak_price DECIMAL(8, 2),
    minimum_charge_duration INT, -- in minutes
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (station_id) REFERENCES charging_stations(id)
);

-- Contact Messages table
CREATE TABLE IF NOT EXISTS contact_messages (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    email VARCHAR(100),
    message TEXT,
    status ENUM('New', 'Read', 'Replied') DEFAULT 'New',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Reviews table
CREATE TABLE IF NOT EXISTS reviews (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    station_id INT NOT NULL,
    rating INT CHECK(rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (station_id) REFERENCES charging_stations(id),
    INDEX idx_station (station_id)
);

-- Sample data
INSERT INTO charging_stations (name, location, address, city, connector_type, power_kw, total_chargers, available_chargers, status, price_per_hour, operating_hours, phone, email) VALUES
('Downtown Charging Hub', 'Downtown', '123 Main St', 'New York', 'Type 2', 50, 8, 5, 'Available', 3.50, '24/7', '555-0101', 'downtown@chargehub.com'),
('Airport Station Alpha', 'Airport', '456 Airport Blvd', 'Los Angeles', 'CCS', 150, 12, 8, 'Available', 5.00, '24/7', '555-0102', 'airport@chargehub.com'),
('Mall Charging Plaza', 'Shopping Center', '789 Shop Ave', 'Chicago', 'Type 1', 45, 6, 4, 'Available', 2.50, '08:00-22:00', '555-0103', 'mall@chargehub.com'),
('Highway Rest Stop', 'Interstate 90', '321 Highway St', 'Denver', 'CCS', 200, 10, 7, 'Available', 4.50, '24/7', '555-0104', 'highway@chargehub.com'),
('City Center Eco Hub', 'Downtown', '654 Eco Blvd', 'San Francisco', 'Type 2', 60, 5, 2, 'Occupied', 4.00, '24/7', '555-0105', 'citycenter@chargehub.com'),
('University Campus Chargers', 'University', '987 Campus Dr', 'Boston', 'Type 1', 35, 4, 3, 'Available', 1.50, '06:00-23:00', '555-0106', 'university@chargehub.com'),
('Tech Park Station', 'Business District', '147 Tech Way', 'Seattle', 'CCS', 100, 8, 6, 'Available', 3.75, '24/7', '555-0107', 'techpark@chargehub.com'),
('Beach Area Charging', 'Beachfront', '258 Beach Rd', 'Miami', 'Type 2', 40, 4, 3, 'Maintenance', 3.00, '07:00-20:00', '555-0108', 'beach@chargehub.com');

-- Create admin user (password: admin123 - hashed)
INSERT INTO users (username, email, password, full_name, phone) VALUES
('admin', 'admin@chargehub.com', '$2y$10$Y9iyqv2XeznWZc7PsB8H.OPST9/PgBkqquzi.Ss7KIUgO2t0jKMZm', 'Admin User', '555-0100');

-- Insert sample users for testing
INSERT INTO users (username, email, password, full_name, phone, vehicle_type) VALUES
('john_doe', 'john@example.com', '$2y$10$Y9iyqv2XeznWZc7PsB8H.OPST9/PgBkqquzi.Ss7KIUgO2t0jKMZm', 'John Doe', '555-1001', 'Tesla'),
('jane_smith', 'jane@example.com', '$2y$10$Y9iyqv2XeznWZc7PsB8H.OPST9/PgBkqquzi.Ss7KIUgO2t0jKMZm', 'Jane Smith', '555-1002', 'Nissan Leaf');
