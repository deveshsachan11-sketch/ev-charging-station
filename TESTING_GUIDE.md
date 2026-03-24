# Quick Setup & Testing Guide

## Database Setup

1. **Create Database:**
   ```bash
   mysql -u root -p < database.sql
   ```

2. **Verify Tables Created:**
   ```sql
   USE charging_hub;
   SHOW TABLES;
   ```

---

## File Structure Overview

```
PROJECT/
├── index.html (Home page with stations)
├── login.html (Login page - FIXED)
├── register.html (Registration page)
├── admin.html (Admin panel - ENHANCED)
├── script.js (Frontend - ENHANCED with booking)
├── admin-script.js (Admin functionality)
├── auth-script.js (Auth functions)
├── style.css (Main styles)
├── auth-style.css (Auth page styles)
├── admin-style.css (Admin panel styles)
├── api/
│   ├── config.php (Database config)
│   ├── login.php (FIXED - now returns token)
│   ├── register.php (FIXED - better connection)
│   ├── get_stations.php (FIXED - now displays stations)
│   ├── add_station.php (ENHANCED - admin add)
│   ├── delete_station.php (ENHANCED - admin delete)
│   ├── reserve_charger.php (ENHANCED - slot booking)
│   ├── get_reservations.php (FIXED)
│   ├── get_users.php (FIXED)
│   ├── get_messages.php (FIXED)
│   ├── get_message.php (FIXED)
│   ├── send_contact.php (FIXED)
│   └── [other APIs - FIXED]
└── database.sql (Database schema)
```

---

## Testing Steps

### Step 1: Register a New User
1. Go to `register.html`
2. Fill in the form:
   - Full Name: `John Doe`
   - Username: `johndoe`
   - Email: `john@example.com`
   - Phone: `9876543210`
   - Vehicle Type: `Tesla Model 3`
   - Password: `password123`
3. Click Register
4. ✅ Should show "Registration successful"

### Step 2: Login
1. Go to `login.html`
2. Enter credentials:
   - Email/Username: `john@example.com` or `johndoe`
   - Password: `password123`
3. Click Login
4. ✅ Should redirect to home page
5. ✅ Should show username in top-right corner

### Step 3: View Charging Stations
1. After login, you're on home page
2. ✅ Should see charging stations displayed
3. ✅ Each station shows:
   - Name, Location, Address
   - Connector Type, Power
   - Available Chargers
   - Price per Hour
   - Status

### Step 4: Book a Charging Slot
1. Click on any station card
2. A modal opens with station details
3. Fill the booking form:
   - **Date:** Select today or future date
   - **Start Time:** Select time (e.g., 14:00)
   - **Duration:** Select hours (e.g., 2)
4. See cost estimation update
5. Click **Book Now**
6. ✅ Should show confirmation with:
   - Reservation ID
   - Total Cost
   - Start & End Time

### Step 5: Access Admin Panel
1. Go to `admin.html`
2. ✅ See Dashboard with:
   - Total Stations
   - Available Chargers
   - Total Reservations
   - Active Users

### Step 6: Add a New Charging Station (Admin)
1. In Admin Panel, click **Stations** in sidebar
2. Click **+ Add Station** button
3. Fill the form:
   ```
   Station Name: Downtown Charger
   Location: Downtown
   City: Bangalore
   Address: MG Road, Bangalore
   Connector Type: Type 2
   Power (kW): 50
   Total Chargers: 4
   Price per Hour: $15.00
   Phone: 080-1234567
   Email: downtown@chargehub.com
   ```
4. Click **Add Station**
5. ✅ Station appears in table immediately
6. ✅ Appears on home page after refresh

### Step 7: Delete a Charging Station (Admin)
1. In Stations section, click **Delete** for any station
2. Confirm deletion
3. ✅ Station removed from list
4. ✅ All related reservations deleted

### Step 8: View Reservations (Admin)
1. Click **Reservations** in sidebar
2. ✅ See all user bookings with:
   - Reservation ID
   - User ID
   - Station ID
   - Date & Duration
   - Total Cost
   - Status

### Step 9: View Users (Admin)
1. Click **Users** in sidebar
2. ✅ See all registered users with:
   - Username, Email
   - Full Name, Phone
   - Vehicle Type
   - Join Date

### Step 10: View Messages (Admin)
1. Click **Messages** in sidebar
2. ✅ See contact form submissions
3. Click **View** to see full message

---

## Key Fixes Summary

| Issue | Status | Solution |
|-------|--------|----------|
| Login not working | ✅ FIXED | Added missing fields in response |
| Stations not showing | ✅ FIXED | Fixed database connection in API |
| No admin features | ✅ ADDED | Add/Delete station functionality |
| No slot booking | ✅ ADDED | Complete booking system |
| API errors | ✅ FIXED | Fixed all API connections |

---

## Troubleshooting

### Login still showing errors?
- Check browser console (F12) for specific error
- Verify database is running
- Check if `login.php` has all required response fields

### Stations not appearing?
- Check if database has stations
- Verify `api/get_stations.php` returns data
- Open browser DevTools and check Network tab

### Booking not working?
- Ensure you're logged in (check localStorage)
- Verify user_id is set in localStorage
- Check if station has available chargers

### Admin panel not loading?
- Verify database queries work
- Check if API files are properly fixed
- Clear browser cache and reload

---

## Important Notes

1. **Database:** Make sure MySQL is running and credentials are correct in API files
2. **Users:** Users must login before making reservations
3. **Admin:** Add more test stations before testing other features
4. **Local Testing:** Use XAMPP/WAMP/LAMP for local testing
5. **Password:** Passwords are hashed using bcrypt for security

---

## Next Steps (Optional Enhancements)

- [ ] Add email notifications for bookings
- [ ] Add payment integration
- [ ] Add user profile page
- [ ] Add reservation cancellation
- [ ] Add reservation extension
- [ ] Add user ratings & reviews
- [ ] Add real map integration
- [ ] Add mobile app

---

## Contact Support
If you face any issues, check:
1. Browser Console (F12) for JavaScript errors
2. Network tab in DevTools for API errors
3. MySQL error logs
4. Check FIXES_IMPLEMENTED.md for detailed changes

