// Admin functionality
let currentSection = 'dashboard';

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    loadDashboardStats();
    loadStations();
    loadReservations();
    loadUsers();
    loadMessages();
});

// Show section
function showSection(section) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    
    // Remove active class from all nav items
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    
    // Show selected section
    document.getElementById(section).classList.add('active');
    
    // Add active class to clicked nav item
    event.target.closest('.nav-item').classList.add('active');
    
    currentSection = section;
}

// Load Dashboard Stats
function loadDashboardStats() {
    Promise.all([
        fetch('api/get_dashboard_stats.php').then(r => r.json()),
        fetch('api/get_reservation_count.php').then(r => r.json()),
        fetch('api/get_user_count.php').then(r => r.json())
    ])
    .then(([stats, reservations, users]) => {
        document.getElementById('totalStations').textContent = stats.total_stations || 0;
        document.getElementById('availableChargers').textContent = stats.total_available_chargers || 0;
        document.getElementById('totalReservations').textContent = reservations.count || 0;
        document.getElementById('totalUsers').textContent = users.count || 0;
    })
    .catch(error => console.error('Error loading stats:', error));
}

// Load Stations
function loadStations() {
    fetch('api/get_stations.php')
        .then(response => response.json())
        .then(data => {
            const tbody = document.getElementById('stationsTable');
            tbody.innerHTML = '';

            if (data.length === 0) {
                tbody.innerHTML = '<tr><td colspan="7">No stations found</td></tr>';
                return;
            }

            data.forEach(station => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td><strong>${station.name}</strong></td>
                    <td>${station.location}</td>
                    <td>${station.connector_type}</td>
                    <td>${station.available_chargers}/${station.total_chargers}</td>
                    <td><span class="status-${station.status.toLowerCase()}">${station.status}</span></td>
                    <td>₹${parseFloat(station.price_per_hour).toFixed(2)}</td>
                    <td>
                        <button class="btn btn-secondary" onclick="editStation(${station.id})">Edit</button>
                        <button class="btn btn-danger" onclick="deleteStation(${station.id})">Delete</button>
                    </td>
                `;
                tbody.appendChild(row);
            });
        })
        .catch(error => console.error('Error loading stations:', error));
}

// Show Add Station Form
function showAddStationForm() {
    document.getElementById('addStationForm').style.display = 'block';
}

// Hide Add Station Form
function hideAddStationForm() {
    document.getElementById('addStationForm').style.display = 'none';
    document.querySelector('form').reset();
}

// Add Station
function addStation(event) {
    event.preventDefault();

    const stationData = {
        name: document.getElementById('stationName').value,
        location: document.getElementById('stationLocation').value,
        city: document.getElementById('stationCity').value,
        address: document.getElementById('stationAddress').value,
        connector_type: document.getElementById('stationConnector').value,
        power_kw: document.getElementById('stationPower').value,
        total_chargers: document.getElementById('stationTotal').value,
        price_per_hour: document.getElementById('stationPrice').value,
        phone: document.getElementById('stationPhone').value,
        email: document.getElementById('stationEmail').value
    };

    fetch('api/add_station.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(stationData)
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert('Station added successfully!');
            hideAddStationForm();
            loadStations();
        } else {
            alert('Error: ' + data.message);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Error adding station');
    });
}

// Delete Station
function deleteStation(stationId) {
    if (confirm('Are you sure you want to delete this station?')) {
        fetch('api/delete_station.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ station_id: stationId })
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert('Station deleted successfully!');
                loadStations();
            } else {
                alert('Error deleting station');
            }
        });
    }
}

// Load Reservations
function loadReservations() {
    fetch('api/get_reservations.php')
        .then(response => response.json())
        .then(data => {
            const tbody = document.getElementById('reservationsTable');
            tbody.innerHTML = '';

            if (data.length === 0) {
                tbody.innerHTML = '<tr><td colspan="9">No reservations found</td></tr>';
                return;
            }

            data.forEach(res => {
                const row = document.createElement('tr');
                const status = res.status.toLowerCase();
                
                let actionButtons = '';
                if (status === 'pending approval') {
                    actionButtons = `
                        <button class="btn btn-success" onclick="approveReservation(${res.id})">Approve</button>
                        <button class="btn btn-danger" onclick="rejectReservation(${res.id})">Reject</button>
                    `;
                } else {
                    actionButtons = `<button class="btn btn-secondary" onclick="viewReservation(${res.id})">View</button>`;
                }
                
                row.innerHTML = `
                    <td>#${res.id}</td>
                    <td>${res.user_id || 'N/A'}</td>
                    <td>${res.station_id}</td>
                    <td>${res.reservation_date || 'N/A'}</td>
                    <td>${res.duration_hours}</td>
                    <td>₹${parseFloat(res.total_cost).toFixed(2)}</td>
                    <td><span class="status-${status}">${res.status}</span></td>
                    <td>${actionButtons}</td>
                `;
                tbody.appendChild(row);
            });
        })
        .catch(error => console.error('Error loading reservations:', error));
}

// Load Users
function loadUsers() {
    fetch('api/get_users.php')
        .then(response => response.json())
        .then(data => {
            const tbody = document.getElementById('usersTable');
            tbody.innerHTML = '';

            if (data.length === 0) {
                tbody.innerHTML = '<tr><td colspan="7">No users found</td></tr>';
                return;
            }

            data.forEach(user => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${user.id}</td>
                    <td><strong>${user.username}</strong></td>
                    <td>${user.email}</td>
                    <td>${user.full_name || 'N/A'}</td>
                    <td>${user.phone || 'N/A'}</td>
                    <td>${user.vehicle_type || 'N/A'}</td>
                    <td>${new Date(user.created_at).toLocaleDateString()}</td>
                `;
                tbody.appendChild(row);
            });
        })
        .catch(error => console.error('Error loading users:', error));
}

// Load Messages
function loadMessages() {
    fetch('api/get_messages.php')
        .then(response => response.json())
        .then(data => {
            const tbody = document.getElementById('messagesTable');
            tbody.innerHTML = '';

            if (data.length === 0) {
                tbody.innerHTML = '<tr><td colspan="7">No messages found</td></tr>';
                return;
            }

            data.forEach(msg => {
                const row = document.createElement('tr');
                const messagePreview = msg.message.substring(0, 50) + (msg.message.length > 50 ? '...' : '');
                row.innerHTML = `
                    <td>${msg.id}</td>
                    <td>${msg.name}</td>
                    <td>${msg.email}</td>
                    <td>${messagePreview}</td>
                    <td><span class="status-${msg.status.toLowerCase()}">${msg.status}</span></td>
                    <td>${new Date(msg.created_at).toLocaleDateString()}</td>
                    <td>
                        <button class="btn btn-secondary" onclick="viewMessage(${msg.id})">View</button>
                    </td>
                `;
                tbody.appendChild(row);
            });
        })
        .catch(error => console.error('Error loading messages:', error));
}

// Approve Reservation
function approveReservation(reservationId) {
    if (!confirm('Are you sure you want to approve this reservation?')) {
        return;
    }
    
    fetch('api/approve_reservation.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            reservation_id: reservationId,
            action: 'approve'
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert('Reservation approved successfully!');
            loadReservations();
            loadDashboardStats();
        } else {
            alert('Error: ' + data.message);
        }
    })
    .catch(error => console.error('Error:', error));
}

// Reject Reservation
function rejectReservation(reservationId) {
    if (!confirm('Are you sure you want to reject this reservation?')) {
        return;
    }
    
    fetch('api/approve_reservation.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            reservation_id: reservationId,
            action: 'reject'
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert('Reservation rejected successfully!');
            loadReservations();
        } else {
            alert('Error: ' + data.message);
        }
    })
    .catch(error => console.error('Error:', error));
}

// View Message
function viewMessage(messageId) {
    fetch('api/get_message.php?id=' + messageId)
        .then(response => response.json())
        .then(msg => {
            alert(`From: ${msg.name} (${msg.email})\n\nMessage:\n${msg.message}`);
        });
}
