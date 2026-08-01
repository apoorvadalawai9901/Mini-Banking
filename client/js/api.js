// API Configuration and Helper Functions
// Centralized API communication utilities

const API_BASE_URL = 'http://localhost:5000/api';

// Get token from localStorage
function getToken() {
    return localStorage.getItem('authToken');
}

// Set token to localStorage
function setToken(token) {
    localStorage.setItem('authToken', token);
}

// Remove token from localStorage
function removeToken() {
    localStorage.removeItem('authToken');
}

// Check if user is authenticated
function isAuthenticated() {
    return !!getToken();
}

// Redirect to login if not authenticated
function redirectToLogin() {
    if (!isAuthenticated()) {
        window.location.href = 'login.html';
    }
}

// Fetch wrapper with authentication
async function apiCall(endpoint, method = 'GET', data = null) {
    const url = `${API_BASE_URL}${endpoint}`;
    const options = {
        method: method,
        headers: {
            'Content-Type': 'application/json'
        }
    };

    // Add authorization token if available
    const token = getToken();
    if (token) {
        options.headers['Authorization'] = `Bearer ${token}`;
    }

    // Add request body for non-GET requests
    if (data && method !== 'GET') {
        options.body = JSON.stringify(data);
    }

    try {
        const response = await fetch(url, options);
        const responseData = await response.json();

        // If unauthorized, redirect to login
        if (response.status === 401) {
            removeToken();
            redirectToLogin();
            return null;
        }

        return {
            status: response.status,
            success: response.ok,
            data: responseData
        };
    } catch (error) {
        console.error('API Error:', error);
        return {
            status: 500,
            success: false,
            error: error.message
        };
    }
}

// Specific API Methods

// Authentication APIs
const authAPI = {
    login: async (username, password) => {
        return await apiCall('/auth/login', 'POST', { username, password });
    },

    getCurrentUser: async () => {
        return await apiCall('/auth/me', 'GET');
    }
};

// Customer APIs
const customerAPI = {
    getAll: async () => {
        return await apiCall('/customers', 'GET');
    },

    getById: async (id) => {
        return await apiCall(`/customers/${id}`, 'GET');
    },

    create: async (data) => {
        return await apiCall('/customers', 'POST', data);
    },

    update: async (id, data) => {
        return await apiCall(`/customers/${id}`, 'PUT', data);
    },

    delete: async (id) => {
        return await apiCall(`/customers/${id}`, 'DELETE');
    }
};

// Account APIs
const accountAPI = {
    getAll: async () => {
        return await apiCall('/accounts', 'GET');
    },

    getById: async (id) => {
        return await apiCall(`/accounts/${id}`, 'GET');
    },

    getByCustomerId: async (customerId) => {
        return await apiCall(`/accounts/customer/${customerId}`, 'GET');
    },

    create: async (data) => {
        return await apiCall('/accounts', 'POST', data);
    }
};

// Transaction APIs
const transactionAPI = {
    getAll: async () => {
        return await apiCall('/transactions', 'GET');
    },

    getByAccountId: async (accountId) => {
        return await apiCall(`/transactions/account/${accountId}`, 'GET');
    },

    getStatistics: async (accountId) => {
        return await apiCall(`/transactions/statistics/${accountId}`, 'GET');
    },

    deposit: async (data) => {
        return await apiCall('/transactions/deposit', 'POST', data);
    },

    withdraw: async (data) => {
        return await apiCall('/transactions/withdraw', 'POST', data);
    }
};

// Alert Helper Functions
function showAlert(container, message, type = 'success') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
    alertDiv.role = 'alert';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    const element = document.getElementById(container);
    if (element) {
        element.innerHTML = '';
        element.appendChild(alertDiv);

        // Auto-dismiss after 5 seconds
        setTimeout(() => {
            const alert = bootstrap.Alert.getOrCreateInstance(alertDiv);
            alert.close();
        }, 5000);
    }
}

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 2
    }).format(amount);
}

// Format date
function formatDate(dateString) {
    const options = {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('en-IN', options);
}

// Format date only
function formatDateOnly(dateString) {
    const options = {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    };
    return new Date(dateString).toLocaleDateString('en-IN', options);
}

// Validate email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate mobile number
function isValidMobile(mobile) {
    const mobileRegex = /^\d{10,15}$/;
    return mobileRegex.test(mobile.replace(/\s|-/g, ''));
}

// Show loading state on button
function setButtonLoading(buttonSelector, isLoading = true) {
    const button = document.querySelector(buttonSelector);
    if (!button) return;

    if (isLoading) {
        button.disabled = true;
        const spinner = button.querySelector('.spinner-border');
        const text = button.querySelector('span:first-child');
        if (spinner) spinner.classList.remove('d-none');
        if (text) text.classList.add('d-none');
    } else {
        button.disabled = false;
        const spinner = button.querySelector('.spinner-border');
        const text = button.querySelector('span:first-child');
        if (spinner) spinner.classList.add('d-none');
        if (text) text.classList.remove('d-none');
    }
}

// Export all functions and APIs
window.API = {
    auth: authAPI,
    customer: customerAPI,
    account: accountAPI,
    transaction: transactionAPI,
    helpers: {
        getToken,
        setToken,
        removeToken,
        isAuthenticated,
        redirectToLogin,
        showAlert,
        formatCurrency,
        formatDate,
        formatDateOnly,
        isValidEmail,
        isValidMobile,
        setButtonLoading
    }
};
