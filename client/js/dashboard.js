// Dashboard Module
// Handles dashboard statistics and operations

document.addEventListener('DOMContentLoaded', async function() {
    // Check authentication
    API.helpers.redirectToLogin();

    // Load dashboard data
    await loadDashboardData();
    await loadUserInfo();
});

// Load dashboard statistics
async function loadDashboardData() {
    try {
        // Load customers
        const customersResponse = await API.customer.getAll();
        const accountsResponse = await API.account.getAll();

        if (customersResponse.success && accountsResponse.success) {
            const customers = customersResponse.data.data || [];
            const accounts = accountsResponse.data.data || [];

            // Calculate statistics
            const totalCustomers = customers.length;
            const totalAccounts = accounts.length;
            const totalBalance = accounts.reduce((sum, account) => {
                return sum + (parseFloat(account.current_balance) || 0);
            }, 0);

            // Update UI
            document.getElementById('totalCustomers').textContent = totalCustomers;
            document.getElementById('totalAccounts').textContent = totalAccounts;
            document.getElementById('totalBalance').textContent = API.helpers.formatCurrency(totalBalance).replace('₹', '');
        } else {
            API.helpers.showAlert('alertContainer', 'Failed to load dashboard data', 'danger');
        }
    } catch (error) {
        console.error('Dashboard load error:', error);
        API.helpers.showAlert('alertContainer', 'An error occurred while loading dashboard', 'danger');
    }
}

// Load current user information
async function loadUserInfo() {
    try {
        const response = await API.auth.getCurrentUser();

        if (response.success && response.data.user) {
            const user = response.data.user;
            document.getElementById('usernamDisplay').textContent = user.username;
        }
    } catch (error) {
        console.error('User info load error:', error);
    }
}

// Event listener for logout button
document.addEventListener('DOMContentLoaded', function() {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('Are you sure you want to logout?')) {
                API.helpers.removeToken();
                window.location.href = 'login.html';
            }
        });
    }
});
