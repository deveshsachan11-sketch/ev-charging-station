# ChargeHub - EV Charging Station Management System

## 🚗⚡ Complete Project Overview

Welcome to ChargeHub! A comprehensive EV charging station booking and management system built with HTML, CSS, JavaScript, PHP, and MySQL.

---

## 📋 DOCUMENTATION INDEX

Start here to understand the project:

1. **[README.md](README.md)** - Full project documentation
   - Features overview
   - Technology stack
   - Installation guide
   - API documentation
   - Troubleshooting

2. **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Quick setup and configuration
   - Step-by-step installation
   - Database setup
   - Quick start guide
   - Common issues

3. **[FILES_CHECKLIST.md](FILES_CHECKLIST.md)** - Complete file inventory
   - All files included
   - Features by file
   - Database tables
   - Feature checklist

---

## 🚀 QUICK START (3 STEPS)

### Step 1: Import Database
```bash
mysql -u root -p charging_hub < database.sql
```

### Step 2: Configure (if needed)
Edit `api/config.php` with your database credentials

### Step 3: Access
- **User Site**: http://localhost/pro/
- **Admin**: http://localhost/pro/admin.html
- **Admin Login**: admin / admin123

---

## 📁 PROJECT STRUCTURE

```
pro/
├── Frontend Files
│   ├── index.html              # User website
│   ├── style.css               # Main styles
│   └── script.js               # Frontend logic
│
├── Admin Files
│   ├── admin.html              # Admin dashboard
│   ├── admin-style.css         # Admin styles
│   └── admin-script.js         # Admin logic
│
├── Backend API (api/ folder)
│   ├── config.php              # Database config
│   ├── get_stations.php        # Get stations
│   ├── reserve_charger.php     # Make reservation
│   ├── send_contact.php        # Contact form
│   ├── add_station.php         # Add station
│   ├── delete_station.php      # Delete station
│   └── [8 more API files]      # Admin functions
│
├── Database
│   └── database.sql            # MySQL schema
│
├── Documentation
│   ├── README.md               # Full docs
│   ├── SETUP_GUIDE.md          # Setup help
│   ├── FILES_CHECKLIST.md      # File inventory
│   └── INDEX.md                # This file
│
└── Setup Scripts
    ├── setup.sh                # Linux/Mac setup
    └── setup.bat               # Windows setup
```

---

## 🎯 MAIN FEATURES

### For Users ✅
- 🔍 Search and filter charging stations
- 📍 View detailed station information
- 🔌 See real-time availability
- 📅 Reserve charging slots
- 💬 Contact support team
- 📱 Works on all devices

### For Admins ✅
- 📊 Dashboard with statistics
- ➕ Add/edit/delete stations
- 📋 Manage reservations
- 👥 View user information
- 💌 Handle customer messages
- 🔧 System configuration

---

## 💻 TECHNOLOGY USED

```
Frontend:     HTML5, CSS3, JavaScript (Vanilla)
Backend:      PHP 7.0+
Database:     MySQL/MariaDB
Server:       Apache (XAMPP/WAMP)
API:          RESTful architecture
```

---

## 📊 DATABASE INCLUDED

7 well-structured tables:
- **users** - User accounts
- **charging_stations** - Station information
- **reservations** - Booking records
- **chargers** - Individual charger units
- **contact_messages** - Customer messages
- **reviews** - User ratings
- **pricing** - Dynamic pricing

Plus 8 sample charging stations pre-loaded!

---

## 🔐 SECURITY FEATURES

✅ SQL Injection Prevention (Prepared Statements)
✅ Input Sanitization
✅ Error Handling
✅ CORS Support
✅ Password Hashing Ready
✅ Database User Permissions

---

## 📦 WHAT'S INCLUDED

- ✅ 2 Complete Websites (user + admin)
- ✅ 13 PHP API Endpoints
- ✅ Full MySQL Database with Sample Data
- ✅ Responsive Mobile Design
- ✅ Complete Documentation
- ✅ Setup Scripts (Windows & Linux)
- ✅ Admin Dashboard
- ✅ User Reservation System
- ✅ Contact Management
- ✅ Station Management

---

## 🛠️ INSTALLATION REQUIREMENTS

- Apache (or PHP server)
- PHP 7.0 or higher
- MySQL 5.7+ or MariaDB 10.1+
- Modern web browser
- XAMPP, WAMP, or similar

---

## 📲 ACCESS POINTS

### User Website
```
http://localhost/pro/
```
- Home page with hero section
- Search and filter stations
- Station details view
- Reservation system
- Contact form

### Admin Dashboard
```
http://localhost/pro/admin.html
```
- Username: `admin`
- Password: `admin123`

Dashboard sections:
- Dashboard (statistics)
- Stations (manage stations)
- Reservations (view bookings)
- Users (manage accounts)
- Messages (customer inquiries)

---

## 🔑 DEFAULT ADMIN CREDENTIALS

```
Username: admin
Password: admin123
```

⚠️ **IMPORTANT**: Change these in production!

---

## 🌐 API ENDPOINTS

### Public APIs
```
GET  /api/get_stations.php           - List all stations
POST /api/reserve_charger.php        - Create reservation
POST /api/send_contact.php           - Send message
```

### Admin APIs
```
GET  /api/get_reservations.php       - All reservations
GET  /api/get_users.php              - All users
GET  /api/get_messages.php           - All messages
POST /api/add_station.php            - Add station
POST /api/delete_station.php         - Delete station
```

---

## ⚡ KEY HIGHLIGHTS

### For Developers
- Clean, organized code structure
- Well-commented PHP files
- Reusable API architecture
- Easy to extend and modify
- No external framework dependencies

### For Users
- Intuitive interface
- Fast and responsive
- Works on mobile devices
- Easy to use
- Beautiful design

### For Admins
- Comprehensive dashboard
- Easy station management
- User and reservation tracking
- Message management
- Real-time statistics

---

## 📝 GETTING STARTED CHECKLIST

- [ ] Download/extract the project
- [ ] Configure database credentials (if needed)
- [ ] Import database.sql to MySQL
- [ ] Start Apache and MySQL
- [ ] Open http://localhost/pro/ in browser
- [ ] Test search and filter features
- [ ] Try making a reservation
- [ ] Access admin panel
- [ ] Add a new station
- [ ] Test contact form

---

## 🚨 COMMON ISSUES

**Can't connect to database?**
- Check credentials in api/config.php
- Verify MySQL is running
- Ensure database exists

**Stations not loading?**
- Check browser console (F12)
- Verify API files exist
- Check PHP syntax errors

**Admin features not working?**
- Clear browser cache
- Check file permissions
- Verify API endpoints

See README.md for detailed troubleshooting.

---

## 📚 DOCUMENTATION FILES

1. **README.md** (Comprehensive)
   - Full feature list
   - Installation steps
   - API reference
   - Troubleshooting guide

2. **SETUP_GUIDE.md** (Quick Start)
   - Step-by-step setup
   - Database configuration
   - Common solutions

3. **FILES_CHECKLIST.md** (Inventory)
   - All files listed
   - Features by file
   - Database overview

4. **INDEX.md** (This file)
   - Project overview
   - Quick links
   - Key information

---

## 🎓 LEARNING RESOURCES

### For Understanding the Project
1. Read README.md for overview
2. Check SETUP_GUIDE.md for setup
3. Review FILES_CHECKLIST.md for file structure
4. Examine api/config.php for database setup
5. Look at index.html for frontend structure
6. Study script.js for JavaScript logic
7. Review admin.html for admin interface

### For Extending the Project
- Check existing API files for patterns
- Review database.sql for schema
- Study script.js for API communication
- Reference admin-script.js for admin patterns

---

## 🔄 PROJECT WORKFLOW

1. **User visits site** → index.html loads
2. **User searches** → script.js fetches from api/get_stations.php
3. **User filters** → Client-side filtering happens
4. **User reserves** → api/reserve_charger.php updates database
5. **Admin logs in** → admin.html loads
6. **Admin adds station** → api/add_station.php saves to database
7. **Admin views messages** → api/get_messages.php retrieves data

---

## 💡 TIPS FOR SUCCESS

- Start with README.md to understand the project
- Follow SETUP_GUIDE.md for installation
- Use setup.bat (Windows) or setup.sh (Linux/Mac)
- Test each feature individually
- Check browser console for errors
- Verify database connectivity
- Review sample stations for reference

---

## 🎉 YOU'RE ALL SET!

The complete EV Charging Station Management System is ready to use.

**Next Step**: Follow the Quick Start instructions above to get started!

For questions or issues, refer to the documentation files or check the README.md troubleshooting section.

---

## 📞 SUPPORT RESOURCES

1. **README.md** - Comprehensive documentation
2. **SETUP_GUIDE.md** - Installation help
3. **FILES_CHECKLIST.md** - File reference
4. **Browser Console** - Error messages (F12)
5. **Server Logs** - PHP errors
6. **Database Logs** - MySQL issues

---

## 🌟 FEATURES SUMMARY

| Feature | Status | Location |
|---------|--------|----------|
| Station Search | ✅ | script.js |
| Station Filtering | ✅ | script.js |
| Reservations | ✅ | script.js + PHP API |
| Admin Dashboard | ✅ | admin.html |
| Admin Station Management | ✅ | admin.html |
| Contact Form | ✅ | index.html |
| Responsive Design | ✅ | style.css |
| Database | ✅ | database.sql |

---

**Created**: November 2025  
**Version**: 1.0  
**Status**: Production Ready  
**License**: Educational & Commercial Use

---

**Last Updated**: November 2025

Start exploring and enjoy using ChargeHub! 🚗⚡
