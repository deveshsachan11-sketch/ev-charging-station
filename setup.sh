#!/bin/bash
# ChargeHub - Quick Setup Script
# This script helps set up the ChargeHub application

echo "======================================"
echo "ChargeHub - EV Charging Station System"
echo "Setup Script"
echo "======================================"
echo ""

# Check if MySQL is running
echo "Checking MySQL connection..."
mysql -u root -p -e "SELECT 1" >/dev/null 2>&1
if [ $? -ne 0 ]; then
    echo "ERROR: MySQL is not running or connection failed."
    echo "Please start MySQL/MariaDB service and try again."
    exit 1
fi

echo "✓ MySQL connection successful"
echo ""

# Create database
echo "Creating database and tables..."
mysql -u root -p < database.sql
if [ $? -eq 0 ]; then
    echo "✓ Database and tables created successfully"
else
    echo "ERROR: Failed to create database"
    exit 1
fi

echo ""
echo "======================================"
echo "Setup Completed Successfully!"
echo "======================================"
echo ""
echo "Next Steps:"
echo "1. Configure database credentials in api/config.php if needed"
echo "2. Start your web server (Apache or PHP built-in)"
echo "3. Open http://localhost/pro/ in your browser"
echo ""
echo "Admin Panel:"
echo "- Access at http://localhost/pro/admin.html"
echo "- Default credentials: admin / admin123"
echo ""
echo "Sample Stations:"
echo "- 8 sample charging stations have been added"
echo "- You can add more through the admin panel"
echo ""
echo "======================================"
