// Profile page functions

document.addEventListener('DOMContentLoaded', function() {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'login.html';
        return;
    }
    
    loadUserProfile();
    loadUserStats();
    checkUserAuth();
});

// Load user profile
function loadUserProfile() {
    const userId = localStorage.getItem('user_id');
    
    fetch('api/get_profile.php?user_id=' + userId)
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                const user = data.user;
                document.getElementById('profileName').textContent = user.full_name || '-';
                document.getElementById('profileUsername').textContent = user.username;
                document.getElementById('profileEmail').textContent = user.email;
                document.getElementById('profilePhone').textContent = user.phone || '-';
                document.getElementById('profileVehicle').textContent = user.vehicle_type || '-';
                
                const date = new Date(user.created_at);
                document.getElementById('profileDate').textContent = date.toLocaleDateString();
                
                // Set form values
                document.getElementById('editName').value = user.full_name || '';
                document.getElementById('editPhone').value = user.phone || '';
                document.getElementById('editVehicle').value = user.vehicle_type || '';
            }
        })
        .catch(error => console.error('Error loading profile:', error));
}

// Load user statistics
function loadUserStats() {
    const userId = localStorage.getItem('user_id');
    
    fetch('api/get_user_stats.php?user_id=' + userId)
        .then(response => response.json())
        .then(data => {
            document.getElementById('totalReservations').textContent = data.total_reservations || 0;
            document.getElementById('completedReservations').textContent = data.completed_reservations || 0;
            document.getElementById('totalSpent').textContent = '₹' + (data.total_spent || 0).toFixed(2);
        })
        .catch(error => console.error('Error loading stats:', error));
}

// Show edit form
function showEditForm() {
    document.getElementById('editModal').style.display = 'block';
}

// Close edit form
function closeEditForm() {
    document.getElementById('editModal').style.display = 'none';
}

// Update profile
function updateProfile(event) {
    event.preventDefault();
    
    const userId = localStorage.getItem('user_id');
    const fullname = document.getElementById('editName').value;
    const phone = document.getElementById('editPhone').value;
    const vehicle_type = document.getElementById('editVehicle').value;
    
    fetch('api/update_profile.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            user_id: userId,
            full_name: fullname,
            phone: phone,
            vehicle_type: vehicle_type
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert('Profile updated successfully!');
            closeEditForm();
            loadUserProfile();
        } else {
            alert('Error updating profile');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Error updating profile');
    });
}

// Toggle user menu
function toggleUserMenu() {
    const userMenu = document.getElementById('userMenu');
    userMenu.style.display = userMenu.style.display === 'none' ? 'block' : 'none';
}

// Check user authentication
function checkUserAuth() {
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username');
    
    if (token && username) {
        document.getElementById('username').textContent = username;
    }
}

// Logout
function logout() {
    localStorage.removeItem('user_id');
    localStorage.removeItem('username');
    localStorage.removeItem('email');
    localStorage.removeItem('token');
    window.location.href = 'login.html';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('editModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}
