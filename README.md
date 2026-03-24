# ChargeHub - EV Charging Station Management System

## Project Overview
ChargeHub is a comprehensive web application for managing and booking electric vehicle (EV) charging stations. It provides features for users to find and reserve charging stations, and includes an admin panel for managing stations, reservations, users, and contact messages.

## Features

### User Features
- Browse available EV charging stations
- Search and filter stations by location, connector type, and status
- View detailed station information
- Reserve charging slots
- Contact the support team
- Real-time availability updates

### Admin Features
- Dashboard with key statistics
- Manage charging stations (add, edit, delete)
- View all reservations
- Manage user accounts
- Handle customer contact messages
- Monitor charging station status and availability

### Technical Features
- Responsive design for desktop and mobile devices
- Modern, clean UI with smooth animations
- RESTful API architecture
- Secure database operations with prepared statements
- Real-time data updates

## Technology Stack

### Frontend
- HTML5
- CSS3
- JavaScript (Vanilla)
- Responsive Design

### Backend
- PHP 7.0+
- MySQL/MariaDB
- RESTful API

### Database
- MySQL/MariaDB

## Project Structure

```
pro/
├── index.html              # Main website homepage
├── admin.html              # Admin dashboard
├── style.css               # Main styles
├── admin-style.css         # Admin panel styles
├── script.js               # Frontend JavaScript
├── admin-script.js         # Admin panel JavaScript
├── database.sql            # Database schema and sample data
├── api/
│   ├── config.php          # Database configuration
│   ├── get_stations.php    # Get all charging stations
│   ├── reserve_charger.php # Create a reservation
│   ├── send_contact.php    # Send contact message
│   ├── get_dashboard_stats.php
│   ├── get_reservation_count.php
│   ├── get_user_count.php
│   ├── get_reservations.php
│   ├── get_users.php
│   ├── get_messages.php
│   ├── get_message.php
│   ├── add_station.php     # Add new charging station
│   └── delete_station.php  # Delete charging station
└── img/                    # Images folder
```

## Installation & Setup

### Prerequisites
- PHP 7.0 or higher
- MySQL/MariaDB
- Apache (with mod_rewrite enabled)
- Browser with JavaScript enabled

### Step 1: Download and Extract
Clone or download the project to your local machine or web server.

### Step 2: Create Database

1. Open phpMyAdmin or MySQL command line
2. Create a new database:
```sql
CREATE DATABASE charging_hub;
```

3. Import the database schema:
```bash
mysql -u root -p charging_hub < database.sql
```

Or copy the entire content of `database.sql` and run it in phpMyAdmin.

### Step 3: Configure Database Connection

Edit `api/config.php` and update the database credentials:

```php
define('DB_HOST', 'localhost');      // Your database host
define('DB_USER', 'root');           // Your database username
define('DB_PASS', '');               // Your database password
define('DB_NAME', 'charging_hub');   // Your database name
```

### Step 4: Set File Permissions

Make sure the following directories are writable:
- `api/` directory (for API files)

### Step 5: Start Your Server

Using Apache (XAMPP/WAMP):
1. Place the project folder in `htdocs` (XAMPP) or `www` (WAMP)
2. Start Apache and MySQL services
3. Navigate to `http://localhost/pro/` in your browser

Or using PHP built-in server:
```bash
cd /path/to/pro
php -S localhost:8000
```

Then open `http://localhost:8000/` in your browser.

## Database Tables

### 1. users
- id (Primary Key)
- username (Unique)
- email (Unique)
- password (Hashed)
- full_name
- phone
- vehicle_type
- created_at
- updated_at

### 2. charging_stations
- id (Primary Key)
- name
- location
- address
- city, state, zip_code
- latitude, longitude
- connector_type (Type 1, Type 2, CCS, Tesla)
- power_kw
- total_chargers
- available_chargers
- status (Available, Occupied, Maintenance)
- price_per_hour
- operating_hours
- phone, email
- created_at, updated_at

### 3. reservations
- id (Primary Key)
- user_id (Foreign Key)
- station_id (Foreign Key)
- charger_id
- reservation_date
- start_time, end_time
- duration_hours
- status (Pending, Active, Completed, Cancelled)
- total_cost
- notes
- created_at, updated_at

### 4. chargers
- id (Primary Key)
- station_id (Foreign Key)
- charger_number
- connector_type
- status
- last_maintenance
- created_at, updated_at

### 5. contact_messages
- id (Primary Key)
- name
- email
- message
- status (New, Read, Replied)
- created_at

### 6. reviews
- id (Primary Key)
- user_id
- station_id (Foreign Key)
- rating (1-5)
- comment
- created_at

### 7. pricing
- id (Primary Key)
- station_id (Foreign Key)
- connector_type
- peak_price
- off_peak_price
- minimum_charge_duration

## Usage

### For Users

1. **Home Page**: Browse featured charging stations and search for stations
2. **Search & Filter**: Use the search bar to find stations by location, or filter by connector type and status
3. **View Details**: Click on a station card to view detailed information
4. **Reserve**: Click "Reserve Charger" button to book a charging slot
5. **Contact**: Use the contact form to send messages to support

### For Admins

1. **Admin Login**: Access the admin panel via `admin.html`
2. **Dashboard**: View key statistics (total stations, available chargers, reservations, users)
3. **Manage Stations**: 
   - View all charging stations
   - Add new stations using the form
   - Edit station information
   - Delete stations
4. **View Reservations**: Monitor all customer reservations
5. **Manage Users**: View registered user information
6. **Handle Messages**: Read and respond to customer contact messages

## API Endpoints

### GET Endpoints
- `/api/get_stations.php` - Get all charging stations
- `/api/get_reservations.php` - Get all reservations
- `/api/get_users.php` - Get all users
- `/api/get_messages.php` - Get all contact messages
- `/api/get_dashboard_stats.php` - Get dashboard statistics
- `/api/get_user_count.php` - Get total user count
- `/api/get_reservation_count.php` - Get total reservation count

### POST Endpoints
- `/api/reserve_charger.php` - Create a new reservation
- `/api/send_contact.php` - Send a contact message
- `/api/add_station.php` - Add a new charging station
- `/api/delete_station.php` - Delete a charging station

## Sample Admin Credentials

After database setup, you can login with:
- **Username**: admin
- **Password**: admin123

**Important**: Change these credentials in production!

## Features in Detail

### Search & Filter
- Search stations by name, location, or address
- Filter by connector type (Type 1, Type 2, CCS, Tesla)
- Filter by status (Available, Occupied, Maintenance)

### Station Management
- Real-time availability updates
- Multiple charger management
- Pricing management per station
- Operating hours configuration
- Contact information

### Reservations
- Automatic charger availability update
- Total cost calculation
- Reservation status tracking
- Duration-based pricing

### Communication
- Contact form for customer inquiries
- Message status tracking (New, Read, Replied)
- Admin notification system

## Security Features

- Prepared SQL statements to prevent SQL injection
- Input sanitization
- Password hashing (ready for implementation)
- CORS headers support
- Error handling without exposing sensitive information

## Future Enhancements

- User authentication and login system
- Payment integration
- Real-time notifications
- Map integration for location-based search
- Mobile app development
- Energy consumption tracking
- Carbon footprint calculation
- Loyalty/rewards program
- Vehicle compatibility checker
- Charging session tracking
- Performance analytics

## Troubleshooting

### Database Connection Error
- Check database credentials in `api/config.php`
- Ensure MySQL/MariaDB service is running
- Verify database user has proper permissions

### Stations Not Loading
- Check browser console for JavaScript errors (F12)
- Verify API files have proper PHP syntax
- Check database connection

### Admin Panel Not Working
- Ensure all admin API files exist
- Check file permissions on the server
- Clear browser cache (Ctrl+Shift+Del)

### Reservation Failed
- Check if chargers are available
- Verify database connection
- Check browser console for errors

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review browser console for errors (F12 → Console tab)
3. Check server error logs

## License

This project is provided as-is for educational and commercial use.

## Contributing

Feel free to fork, modify, and enhance this project for your needs.

## Notes

- Remember to change the admin credentials in production
- Configure email notifications for contact messages
- Implement proper user authentication
- Add SSL/TLS encryption for production
- Implement proper logging and monitoring

---

**Version**: 1.0
**Last Updated**: November 2025
**Author**: Development Team
