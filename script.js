// Global variables
let allStations = [];
let selectedStationId = null;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    checkUserAuth();
    loadStations();
});

// Check user authentication
function checkUserAuth() {
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username');
    
    if (token && username) {
        // User is logged in
        document.getElementById('authLinks').style.display = 'none';
        document.getElementById('userProfile').style.display = 'block';
        document.getElementById('username').textContent = username;
    } else {
        // User is not logged in
        document.getElementById('authLinks').style.display = 'block';
        document.getElementById('userProfile').style.display = 'none';
    }
}

// Toggle user menu
function toggleUserMenu() {
    const userMenu = document.getElementById('userMenu');
    userMenu.style.display = userMenu.style.display === 'none' ? 'block' : 'none';
}

// Go to profile
function goToProfile() {
    alert('Profile page coming soon!');
}

// My reservations
function myReservations() {
    alert('My reservations page coming soon!');
}

// Logout
function logout() {
    localStorage.removeItem('user_id');
    localStorage.removeItem('username');
    localStorage.removeItem('email');
    localStorage.removeItem('token');
    checkUserAuth();
    alert('Logged out successfully!');
}

// Load stations from server
function loadStations() {
    fetch('api/get_stations.php')
        .then(response => response.json())
        .then(data => {
            allStations = data;
            displayStations(data);
        })
        .catch(error => console.error('Error loading stations:', error));
}

// Display stations
function displayStations(stations) {
    const stationsList = document.getElementById('stationsList');
    stationsList.innerHTML = '';

    if (stations.length === 0) {
        stationsList.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">No stations found</p>';
        return;
    }

    stations.forEach(station => {
        const card = document.createElement('div');
        card.className = 'station-card';
        card.onclick = () => openModal(station);

        const statusClass = `status-${station.status.toLowerCase()}`;
        card.innerHTML = `
            <div class="station-header">
                <h3>${station.name}</h3>
                <p><i class="fas fa-map-marker-alt"></i> ${station.location}</p>
            </div>
            <div class="station-body">
                <div class="station-info">
                    <strong>Address:</strong><br>${station.address}
                </div>
                <div class="station-info">
                    <strong>Connector Type:</strong> ${station.connector_type}
                </div>
                <div class="station-info">
                    <strong>Power (kW):</strong> ${station.power_kw}
                </div>
                <div class="station-info">
                    <strong>Available Chargers:</strong> ${station.available_chargers}/${station.total_chargers}
                </div>
                <div class="station-info">
                    <strong>Price per Hour:</strong> ₹${parseFloat(station.price_per_hour).toFixed(2)}
                </div>
                <span class="status-badge ${statusClass}">${station.status}</span>
            </div>
        `;
        stationsList.appendChild(card);
    });
}

// Search stations
function searchStations() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const filtered = allStations.filter(station => 
        station.name.toLowerCase().includes(searchInput) ||
        station.location.toLowerCase().includes(searchInput) ||
        station.address.toLowerCase().includes(searchInput)
    );
    displayStations(filtered);
}

// Filter stations
function filterStations() {
    const connectorFilter = document.getElementById('connectorFilter').value;
    const statusFilter = document.getElementById('statusFilter').value;

    let filtered = allStations;

    if (connectorFilter) {
        filtered = filtered.filter(s => s.connector_type === connectorFilter);
    }

    if (statusFilter) {
        filtered = filtered.filter(s => s.status === statusFilter);
    }

    displayStations(filtered);
}

// Open modal with station details and booking form
function openModal(station) {
    selectedStationId = station.id;
    const today = new Date().toISOString().split('T')[0];
    const currentTime = new Date().toTimeString().slice(0, 5);

    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <h2>${station.name}</h2>
        <p><strong>Location:</strong> ${station.location}</p>
        <p><strong>Address:</strong> ${station.address}</p>
        <p><strong>Connector Type:</strong> ${station.connector_type}</p>
        <p><strong>Power Output:</strong> ${station.power_kw} kW</p>
        <p><strong>Available Chargers:</strong> ${station.available_chargers}/${station.total_chargers}</p>
        <p><strong>Price per Hour:</strong> ₹${parseFloat(station.price_per_hour).toFixed(2)}</p>
        <p><strong>Status:</strong> <span class="status-badge status-${station.status.toLowerCase()}">${station.status}</span></p>
        <p><strong>Operating Hours:</strong> ${station.operating_hours}</p>
        <p><strong>Phone:</strong> ${station.phone}</p>
        <p><strong>Email:</strong> ${station.email}</p>
        
        <hr>
        
        <h3>Book a Charging Slot</h3>
        <form onsubmit="return false;" style="background: #f5f5f5; padding: 15px; border-radius: 8px;">
            <div class="form-group">
                <label for="reservationDate">Date:</label>
                <input type="date" id="reservationDate" value="${today}" min="${today}" required>
            </div>
            <div class="form-group">
                <label for="startTime">Start Time:</label>
                <input type="time" id="startTime" value="${currentTime}" required>
            </div>
            <div class="form-group">
                <label for="durationHours">Duration (Hours):</label>
                <input type="number" id="durationHours" value="1" min="1" max="12" required>
                <small>Estimated Cost: $<span id="estimatedCost">${station.price_per_hour}</span></small>
            </div>
            <button type="button" class="btn btn-primary" onclick="reserveCharger()" style="margin-top: 10px;">Book Now</button>
        </form>
    `;

    // Update cost estimation on duration change
    setTimeout(() => {
        const durationInput = document.getElementById('durationHours');
        if (durationInput) {
            durationInput.addEventListener('change', () => {
                const cost = (parseInt(durationInput.value) * parseFloat(station.price_per_hour)).toFixed(2);
                document.getElementById('estimatedCost').textContent = cost;
            });
        }
    }, 100);

    document.getElementById('stationModal').style.display = 'block';
}

// Close modal
function closeModal() {
    document.getElementById('stationModal').style.display = 'none';
}

// Reserve charger with slot booking
function reserveCharger() {
    if (!selectedStationId) return;

    const token = localStorage.getItem('token');
    const user_id = localStorage.getItem('user_id');

    if (!token || !user_id) {
        alert('Please login to make a reservation');
        window.location.href = 'login.html';
        return;
    }

    // Get reservation details
    const durationHours = document.getElementById('durationHours')?.value || 1;
    const reservationDate = document.getElementById('reservationDate')?.value || new Date().toISOString().split('T')[0];
    const startTime = document.getElementById('startTime')?.value || new Date().toTimeString().slice(0, 5);

    fetch('api/reserve_charger.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            station_id: selectedStationId,
            user_id: parseInt(user_id),
            duration_hours: parseInt(durationHours),
            reservation_date: reservationDate,
            start_time: startTime
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert(`✓ Booking request submitted!\nReservation ID: ${data.reservation_id}\nTotal Cost: ₹${data.total_cost}\nFrom: ${data.start_time} To: ${data.end_time}\n\nStatus: ${data.status}\n\nAdmin approval is required to confirm your booking.`);
            closeModal();
            loadStations(); // Refresh stations
        } else {
            alert('Error: ' + data.message);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Error making reservation');
    });
}

// Send contact message
function sendMessage(event) {
    event.preventDefault();

    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const message = document.getElementById('contactMessage').value;

    fetch('api/send_contact.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            name: name,
            email: email,
            message: message
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert('Message sent successfully!');
            document.getElementById('contactForm').reset();
        } else {
            alert('Error sending message');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Error sending message');
    });
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('stationModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}
