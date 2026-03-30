const API_URL = 'http://localhost:5000/api';

// Check if user is logged in
const checkAuth = () => {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));
    
    // Update navigation based on auth state
    const navLinks = document.getElementById('nav-links');
    if (navLinks) {
        if (token && user) {
            navLinks.innerHTML = `
                <li><a href="dashboard.html">Courses</a></li>
                <li><a href="enrollments.html">My Enrollments</a></li>
                <li><a href="#" id="logout-btn">Logout (${user.name})</a></li>
            `;
            
            document.getElementById('logout-btn').addEventListener('click', (e) => {
                e.preventDefault();
                logout();
            });
        } else {
            navLinks.innerHTML = `
                <li><a href="login.html">Login</a></li>
                <li><a href="register.html">Register</a></li>
            `;
        }
    }
    
    return { token, user };
};

const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'index.html';
};

const showAlert = (message, type, elementId = 'alert-msg') => {
    const alertEl = document.getElementById(elementId);
    if (alertEl) {
        alertEl.textContent = message;
        alertEl.className = `alert ${type}`;
        setTimeout(() => {
            alertEl.style.display = 'none';
        }, 3000);
    }
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
});
