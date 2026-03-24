@echo off
REM ChargeHub - Quick Setup Script for Windows
REM This script helps set up the ChargeHub application

echo.
echo ======================================
echo ChargeHub - EV Charging Station System
echo Setup Script for Windows
echo ======================================
echo.

REM Note: You need to have MySQL/MariaDB installed and added to PATH
REM Or replace 'mysql' with the full path to mysql.exe

echo Checking MySQL connection...
mysql -u root -p -e "SELECT 1" >nul 2>&1
if errorlevel 1 (
    echo ERROR: MySQL is not running or connection failed.
    echo Please start MySQL/MariaDB service and try again.
    echo.
    echo If MySQL is installed but not in PATH, edit this file and replace 'mysql'
    echo with the full path to mysql.exe (usually in Program Files\MySQL\MySQL Server)
    pause
    exit /b 1
)

echo OK - MySQL connection successful
echo.

REM Create database
echo Creating database and tables...
mysql -u root -p < database.sql
if errorlevel 1 (
    echo ERROR: Failed to create database
    pause
    exit /b 1
)

echo OK - Database and tables created successfully
echo.

echo ======================================
echo Setup Completed Successfully!
echo ======================================
echo.
echo Next Steps:
echo 1. Configure database credentials in api\config.php if needed
echo 2. Start your web server (Apache or PHP built-in)
echo 3. Open http://localhost/pro/ in your browser
echo.
echo Admin Panel:
echo - Access at http://localhost/pro/admin.html
echo - Default credentials: admin / admin123
echo.
echo Sample Stations:
echo - 8 sample charging stations have been added
echo - You can add more through the admin panel
echo.
echo ======================================
pause
