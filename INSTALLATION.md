# 🚀 ChargeHub - Installation Instructions

## ⚡ Welcome to ChargeHub!

A complete EV Charging Station Management System is ready at:  
**`c:\xampp\htdocs\pro\`**

---

## 📋 INSTALLATION STEPS

### Step 1: Import the Database (Most Important!)

Open your terminal and run:

```bash
mysql -u root -p < database.sql
```

Or if MySQL is not in PATH, find mysql.exe in:
- Typically: `C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe`
- Or: `C:\xampp\mysql\bin\mysql.exe`

**Full command might be:**
```bash
"C:\xampp\mysql\bin\mysql.exe" -u root -p < database.sql
```

**What it does:**
- ✅ Creates database: `charging_hub`
- ✅ Creates 7 tables
- ✅ Adds 8 sample charging stations
- ✅ Creates admin user (admin/admin123)

### Step 2: Verify Database Connection (Optional)

Edit `c:\xampp\htdocs\pro\api\config.php`:

```php
define('DB_HOST', 'localhost');      // Keep as is (default)
define('DB_USER', 'root');           // Your MySQL username
define('DB_PASS', '');               // Your MySQL password
define('DB_NAME', 'charging_hub');   // Keep as is
```

**Note:** If you have a MySQL password, add it in `DB_PASS`

### Step 3: Start Your Server

#### Option A: Using XAMPP Control Panel
1. Open XAMPP Control Panel
2. Click **Start** next to Apache
3. Click **Start** next to MySQL
4. Both should show green "Running"

#### Option B: Using PHP Built-in Server
Open Command Prompt in the project folder and run:
```bash
php -S localhost:8000
```

### Step 4: Open in Browser

#### If using XAMPP:
```
http://localhost/pro/
```

#### If using PHP built-in:
```
http://localhost:8000/
```

---

## ✅ VERIFY INSTALLATION

### Check if everything is working:

1. **User Website** should show:
   - ✅ Green navigation bar with "⚡ ChargeHub"
   - ✅ Hero section with search bar
   - ✅ Charging stations displayed
   - ✅ Search and filter functions work
   - ✅ Responsive design on mobile

2. **Admin Panel** (http://localhost/pro/admin.html):
   - ✅ Login: admin / admin123
   - ✅ Shows 4 statistic cards
   - ✅ Stations table loads
   - ✅ Can add/edit/delete stations

3. **Database** (via phpMyAdmin):
   - ✅ Database: `charging_hub` exists
   - ✅ 7 tables created
   - ✅ 8 stations in table

---

## 🛠️ TROUBLESHOOTING

### Problem: "Connection failed" or "Access Denied"

**Solution 1:** Check MySQL is running
- XAMPP Control Panel should show MySQL as "Running" (green)
- If not running, click "Start" button

**Solution 2:** Verify credentials in `api/config.php`
```php
define('DB_USER', 'root');        // Change if different
define('DB_PASS', '');            // Add password if you have one
```

**Solution 3:** Check if database exists
```bash
mysql -u root -p -e "SHOW DATABASES;"
```
Should show `charging_hub` in the list

### Problem: "Stations not loading"

**Solution 1:** Check browser console for errors
- Press F12
- Click "Console" tab
- Look for red error messages

**Solution 2:** Verify API files exist
- Check `c:\xampp\htdocs\pro\api\get_stations.php` exists

**Solution 3:** Check PHP syntax
- Run: `php -l api/get_stations.php`
- Should say "No syntax errors"

### Problem: "404 File Not Found"

**Solution:** Check URL is correct
- For XAMPP: `http://localhost/pro/index.html`
- For PHP server: `http://localhost:8000/index.html`

---

## 📂 PROJECT STRUCTURE

All files are in: `C:\xampp\htdocs\pro\`

```
pro/
├── index.html                    ← User website (open this first!)
├── admin.html                    ← Admin panel (admin/admin123)
├── style.css                     ← Main styles
├── script.js                     ← Frontend code
├── admin-script.js               ← Admin code
├── database.sql                  ← Database file (import this!)
├── README.md                     ← Full documentation
├── SETUP_GUIDE.md                ← Setup help
├── api/                          ← Backend APIs
│   ├── config.php                ← Database config
│   ├── get_stations.php
│   ├── reserve_charger.php
│   └── ... (10 more files)
└── img/                          ← Images folder
```

---

## 🔐 FIRST TIME SETUP CHECKLIST

- [ ] Imported database.sql successfully
- [ ] MySQL is running
- [ ] Apache is running (or PHP server started)
- [ ] Can access http://localhost/pro/
- [ ] User website loads with stations
- [ ] Can access admin panel
- [ ] Admin dashboard shows statistics
- [ ] Can see 8 sample stations in table

---

## 🎮 FEATURES TO TEST

### User Features
1. **Search**
   - Type "Downtown" in search box
   - Click Search
   - Should show "Downtown Charging Hub"

2. **Filter**
   - Select "Type 2" from Connector Type dropdown
   - Should filter stations accordingly

3. **Reservation**
   - Click on any station
   - Click "Reserve Charger"
   - See reservation ID

4. **Contact Form**
   - Scroll to contact section
   - Fill and submit form
   - Should show success message

### Admin Features
1. **Add Station**
   - Click "Add Station" button
   - Fill form
   - Click submit
   - New station appears in table

2. **View Data**
   - Click "Reservations" tab
   - Click "Users" tab
   - Click "Messages" tab
   - All show data

---

## 💡 IMPORTANT NOTES

### Security
⚠️ **Before Production:**
1. Change admin password (currently: admin123)
2. Enable HTTPS/SSL
3. Configure proper backups
4. Review security settings

### Backup Your Data
```bash
# Backup database
mysqldump -u root -p charging_hub > backup.sql

# Restore from backup
mysql -u root -p charging_hub < backup.sql
```

### Database Password
If MySQL has a password:
1. Edit `api/config.php`
2. Add password to `DB_PASS`
```php
define('DB_PASS', 'your_password_here');
```

---

## 📚 DOCUMENTATION

Start with these files (in order):

1. **INDEX.md** - Quick overview
2. **README.md** - Full documentation  
3. **SETUP_GUIDE.md** - Detailed setup help
4. **ARCHITECTURE.md** - How it works
5. **FILES_CHECKLIST.md** - File reference

All in: `C:\xampp\htdocs\pro\`

---

## 🚀 NEXT STEPS

### Immediate (Now):
1. ✅ Import database
2. ✅ Start Apache/MySQL
3. ✅ Open http://localhost/pro/
4. ✅ Test features

### Soon (This Week):
1. Customize colors and branding
2. Add your own logo
3. Review and update content
4. Test on mobile devices

### Later (When Ready):
1. Deploy to production server
2. Set up domain name
3. Configure email notifications
4. Monitor and maintain

---

## 📞 QUICK HELP

### Can't access website?
✅ Check XAMPP Control Panel - Apache and MySQL running?
✅ Try different URL: http://localhost/pro/ or http://127.0.0.1/pro/

### Database connection fails?
✅ Check credentials in `api/config.php`
✅ Verify MySQL is running
✅ Confirm database was imported

### Features not working?
✅ Press F12 and check Console for errors
✅ Clear browser cache (Ctrl+Shift+Delete)
✅ Try in different browser

### Still stuck?
✅ Check README.md troubleshooting section
✅ Review error logs in XAMPP
✅ Check PHP error log

---

## 🎉 YOU'RE DONE!

Your EV Charging Station Management System is installed and ready!

### What you have:
✅ Complete user website
✅ Admin dashboard
✅ 13 API endpoints
✅ Sample data (8 stations)
✅ Full documentation
✅ Production-ready code

### What you can do:
✅ Browse and search stations
✅ Make reservations
✅ Contact support
✅ Manage everything as admin
✅ Deploy to production
✅ Customize for your needs

---

## 🎊 ENJOY CHARGEHUB!

**User Site:** http://localhost/pro/
**Admin Panel:** http://localhost/pro/admin.html
**Admin Login:** admin / admin123

Questions? Check the documentation files!

**Happy charging! ⚡🚗**

---

**Last Updated:** November 2025
**Version:** 1.0
**Status:** Ready to Use ✅
