// Accounts Module
// Handles account management operations

let accountsTable = [];
const modal = new bootstrap.Modal(document.getElementById('accountModal'));
const detailsModal = new bootstrap.Modal(document.getElementById('accountDetailsModal'));

document.addEventListener('DOMContentLoaded', async function() {
    // Check authentication
    API.helpers.redirectToLogin();

    // Load accounts and setup form
    await loadAccounts();
    await loadCustomersForDropdown();
    setupFormHandlers();
    setupLogout();
});

// Load all accounts
async function loadAccounts() {
    try {
        const response = await API.account.getAll();

        if (response.success && response.data.data) {
            accountsTable = response.data.data;
            renderAccountsTable();
        } else {
            API.helpers.showAlert('alertContainer', 'Failed to load accounts', 'danger');
        }
    } catch (error) {
        console.error('Load accounts error:', error);
        API.helpers.showAlert('alertContainer', 'An error occurred while loading accounts', 'danger');
    }
}

// Load customers for dropdown
async function loadCustomersForDropdown() {
    try {
        const response = await API.customer.getAll();

        if (response.success && response.data.data) {
            const customers = response.data.data;
            const select = document.getElementById('customerId');
            select.innerHTML = '<option value="">Select Customer</option>';

            customers.forEach(customer => {
                const option = document.createElement('option');
                option.value = customer.customer_id;
                option.textContent = `${customer.full_name} - ${customer.mobile}`;
                select.appendChild(option);
            });
        }
    } catch (error) {
        console.error('Load customers error:', error);
    }
}

// Render accounts table
function renderAccountsTable() {
    const tbody = document.getElementById('accountsTableBody');
    tbody.innerHTML = '';

    if (accountsTable.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center py-4">No accounts found</td></tr>';
        return;
    }

    accountsTable.forEach(account => {
        const statusBadge = account.status === 'active' ? 'success' : (account.status === 'inactive' ? 'warning' : 'danger');
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><code>${account.account_number}</code></td>
            <td>${account.full_name}</td>
            <td><span class="badge bg-info">${account.account_type}</span></td>
            <td>${API.helpers.formatCurrency(account.opening_balance)}</td>
            <td class="fw-bold">${API.helpers.formatCurrency(account.current_balance)}</td>
            <td><span class="badge bg-${statusBadge}">${account.status.toUpperCase()}</span></td>
            <td>${API.helpers.formatDateOnly(account.created_at)}</td>
            <td>
                <button class="btn btn-sm btn-info" onclick="viewAccountDetails(${account.account_id})">
                    <i class="fas fa-eye"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// View account details
async function viewAccountDetails(accountId) {
    try {
        const response = await API.account.getById(accountId);

        if (response.success && response.data.data) {
            const account = response.data.data;
            const html = `
                <div class="row mb-3">
                    <div class="col-md-6">
                        <p><strong>Account Number:</strong> ${account.account_number}</p>
                        <p><strong>Account Type:</strong> ${account.account_type}</p>
                        <p><strong>Opening Balance:</strong> ${API.helpers.formatCurrency(account.opening_balance)}</p>
                    </div>
                    <div class="col-md-6">
                        <p><strong>Current Balance:</strong> ${API.helpers.formatCurrency(account.current_balance)}</p>
                        <p><strong>Status:</strong> <span class="badge bg-success">${account.status.toUpperCase()}</span></p>
                        <p><strong>Created:</strong> ${API.helpers.formatDate(account.created_at)}</p>
                    </div>
                </div>
                <hr>
                <h6>Customer Information</h6>
                <p><strong>Name:</strong> ${account.full_name}</p>
                <p><strong>Email:</strong> ${account.email}</p>
                <p><strong>Mobile:</strong> ${account.mobile}</p>
                <p><strong>Address:</strong> ${account.address}</p>
            `;
            document.getElementById('accountDetailsBody').innerHTML = html;
            detailsModal.show();
        }
    } catch (error) {
        console.error('View account error:', error);
        API.helpers.showAlert('alertContainer', 'An error occurred while loading account details', 'danger');
    }
}

// Setup form handlers
function setupFormHandlers() {
    const form = document.getElementById('accountForm');

    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        const customerId = document.getElementById('customerId').value;
        const accountType = document.getElementById('accountType').value;
        const openingBalance = parseFloat(document.getElementById('openingBalance').value) || 0;

        // Validation
        if (!customerId || !accountType) {
            API.helpers.showAlert('alertContainer', 'Please select a customer and account type', 'danger');
            return;
        }

        if (openingBalance < 0) {
            API.helpers.showAlert('alertContainer', 'Opening balance cannot be negative', 'danger');
            return;
        }

        API.helpers.setButtonLoading('#accountForm button[type="submit"]', true);

        const accountData = {
            customer_id: parseInt(customerId),
            account_type: accountType,
            opening_balance: openingBalance
        };

        try {
            const response = await API.account.create(accountData);

            if (response.success && response.data.success) {
                API.helpers.showAlert('alertContainer', 'Account created successfully', 'success');
                form.reset();
                modal.hide();
                await loadAccounts();
            } else {
                const errorMsg = response.data?.message || 'Failed to create account';
                API.helpers.showAlert('alertContainer', errorMsg, 'danger');
            }
        } catch (error) {
            console.error('Create account error:', error);
            API.helpers.showAlert('alertContainer', 'An error occurred while creating account', 'danger');
        } finally {
            API.helpers.setButtonLoading('#accountForm button[type="submit"]', false);
        }
    });
}

// Setup logout
function setupLogout() {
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
}
