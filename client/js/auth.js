// Authentication Module
// Handles login functionality

document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');

    if (loginForm) {
        // Redirect to dashboard if already logged in
        if (API.helpers.isAuthenticated()) {
            window.location.href = 'dashboard.html';
        }

        // Login form submission
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value.trim();
            const alertContainer = document.getElementById('alertContainer');

            // Validate input
            if (!username || !password) {
                API.helpers.showAlert('alertContainer', 'Username and password are required', 'danger');
                return;
            }

            // Show loading state
            const submitBtn = loginForm.querySelector('button[type="submit"]');
            const btnText = document.getElementById('loginBtnText');
            const spinner = document.getElementById('loginSpinner');

            submitBtn.disabled = true;
            btnText.textContent = 'Logging in...';
            spinner.classList.remove('d-none');

            try {
                // Call login API
                const response = await API.auth.login(username, password);

                if (response.success && response.data.success) {
                    // Store token
                    API.helpers.setToken(response.data.token);

                    // Show success message
                    API.helpers.showAlert('alertContainer', 'Login successful! Redirecting...', 'success');

                    // Redirect to dashboard after 1 second
                    setTimeout(() => {
                        window.location.href = 'dashboard.html';
                    }, 1000);
                } else {
                    // Show error message
                    const errorMsg = response.data?.message || 'Login failed. Please try again.';
                    API.helpers.showAlert('alertContainer', errorMsg, 'danger');

                    submitBtn.disabled = false;
                    btnText.textContent = 'Login';
                    spinner.classList.add('d-none');
                }
            } catch (error) {
                console.error('Login error:', error);
                API.helpers.showAlert('alertContainer', 'An error occurred during login', 'danger');

                submitBtn.disabled = false;
                btnText.textContent = 'Login';
                spinner.classList.add('d-none');
            }
        });

        // Clear error messages on input
        document.getElementById('username').addEventListener('focus', function() {
            alertContainer.innerHTML = '';
        });

        document.getElementById('password').addEventListener('focus', function() {
            alertContainer.innerHTML = '';
        });
    }
});

// Logout function
function logout() {
    API.helpers.removeToken();
    window.location.href = 'login.html';
}

// Setup logout button for all pages
document.addEventListener('DOMContentLoaded', function() {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('Are you sure you want to logout?')) {
                logout();
            }
        });
    }

    // Check authentication on protected pages
    const protectedPages = ['dashboard.html', 'customers.html', 'accounts.html', 'transactions.html'];
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    if (protectedPages.includes(currentPage)) {
        API.helpers.redirectToLogin();
    }
});
