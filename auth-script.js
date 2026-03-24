// Authentication Functions

// Register user
function registerUser(event) {
    event.preventDefault();

    // Get form data
    const fullname = document.getElementById('fullname').value;
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const vehicletype = document.getElementById('vehicletype').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const terms = document.getElementById('terms').checked;

    // Validate
    if (password.length < 6) {
        showMessage('Password must be at least 6 characters', 'error', 'registerForm');
        return;
    }

    if (password !== confirmPassword) {
        showMessage('Passwords do not match', 'error', 'registerForm');
        return;
    }

    if (!terms) {
        showMessage('You must agree to the terms and conditions', 'error', 'registerForm');
        return;
    }

    // Send to server
    fetch('api/register.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            fullname: fullname,
            username: username,
            email: email,
            phone: phone,
            vehicle_type: vehicletype,
            password: password
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showMessage('Registration successful! Redirecting to login...', 'success', 'registerForm');
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);
        } else {
            showMessage(data.message || 'Registration failed', 'error', 'registerForm');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showMessage('An error occurred. Please try again.', 'error', 'registerForm');
    });
}

// Login user
function loginUser(event) {
    event.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;

    fetch('api/login.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            email: email,
            password: password,
            remember: remember
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // Store user data
            localStorage.setItem('user_id', data.user_id);
            localStorage.setItem('username', data.username);
            localStorage.setItem('email', data.email);
            localStorage.setItem('token', data.token);
            
            // Redirect to home
            showMessage('Login successful! Redirecting...', 'success', 'loginForm');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        } else {
            showMessage(data.message || 'Login failed', 'error', 'loginForm');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showMessage('An error occurred. Please try again.', 'error', 'loginForm');
    });
}

// Show forgot password modal
function showForgotPassword() {
    const modal = document.getElementById('forgotModal');
    modal.classList.add('show');
}

// Close forgot password modal
function closeForgotPassword() {
    const modal = document.getElementById('forgotModal');
    modal.classList.remove('show');
}

// Reset password
function resetPassword(event) {
    event.preventDefault();

    const email = document.getElementById('resetEmail').value;

    fetch('api/reset_password.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            email: email
        })
    })
    .then(response => response.json())
    .then(data => {
        const messageEl = document.getElementById('resetMessage');
        if (data.success) {
            messageEl.textContent = 'Reset link sent to your email!';
            messageEl.className = 'message show success';
            setTimeout(() => {
                closeForgotPassword();
            }, 2000);
        } else {
            messageEl.textContent = data.message || 'Error sending reset link';
            messageEl.className = 'message show error';
        }
    })
    .catch(error => {
        console.error('Error:', error);
        document.getElementById('resetMessage').textContent = 'An error occurred';
        document.getElementById('resetMessage').className = 'message show error';
    });
}

// Show message
function showMessage(text, type, formId) {
    const messageEl = document.getElementById('message');
    messageEl.textContent = text;
    messageEl.className = `message show ${type}`;
}

// Logout user
function logout() {
    localStorage.removeItem('user_id');
    localStorage.removeItem('username');
    localStorage.removeItem('email');
    localStorage.removeItem('token');
    window.location.href = 'login.html';
}

// Check if user is logged in
function checkAuth() {
    const token = localStorage.getItem('token');
    return token !== null;
}

// Get current user
function getCurrentUser() {
    return {
        id: localStorage.getItem('user_id'),
        username: localStorage.getItem('username'),
        email: localStorage.getItem('email')
    };
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('forgotModal');
    if (event.target === modal) {
        modal.classList.remove('show');
    }
}
