// Customers Module
// Handles customer management operations

let customersTable = [];
let editingCustomerId = null;
const modal = new bootstrap.Modal(document.getElementById('customerModal'));

document.addEventListener('DOMContentLoaded', async function() {
    // Check authentication
    API.helpers.redirectToLogin();

    // Load customers
    await loadCustomers();

    // Setup form handler
    setupFormHandlers();

    // Setup logout
    setupLogout();
});

// Load all customers
async function loadCustomers() {
    try {
        const response = await API.customer.getAll();

        if (response.success && response.data.data) {
            customersTable = response.data.data;
            renderCustomersTable();
        } else {
            API.helpers.showAlert('alertContainer', 'Failed to load customers', 'danger');
        }
    } catch (error) {
        console.error('Load customers error:', error);
        API.helpers.showAlert('alertContainer', 'An error occurred while loading customers', 'danger');
    }
}

// Render customers table
function renderCustomersTable() {
    const tbody = document.getElementById('customersTableBody');
    tbody.innerHTML = '';

    if (customersTable.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center py-4">No customers found</td></tr>';
        return;
    }

    customersTable.forEach(customer => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>#${customer.customer_id}</td>
            <td>${customer.full_name}</td>
            <td>${customer.email}</td>
            <td>${customer.mobile}</td>
            <td>${customer.address.substring(0, 30)}...</td>
            <td><span class="badge bg-info">${customer.account_count || 0}</span></td>
            <td>${API.helpers.formatCurrency(customer.total_balance || 0)}</td>
            <td>
                <button class="btn btn-sm btn-primary me-1" onclick="editCustomer(${customer.customer_id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteCustomer(${customer.customer_id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Setup form handlers
function setupFormHandlers() {
    const form = document.getElementById('customerForm');
    const modalTitle = document.getElementById('modalTitle');
    const addButton = document.querySelector('[data-bs-target="#customerModal"]');

    // Reset form when modal is opened for adding
    document.getElementById('customerModal').addEventListener('show.bs.modal', function() {
        if (editingCustomerId === null) {
            form.reset();
            modalTitle.textContent = 'Add New Customer';
        }
    });

    // Form submission
    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        const fullName = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const mobile = document.getElementById('mobile').value.trim();
        const address = document.getElementById('address').value.trim();
        const dob = document.getElementById('dob').value;
        const gender = document.getElementById('gender').value;

        // Validation
        if (!fullName || !email || !mobile || !address) {
            API.helpers.showAlert('alertContainer', 'All required fields must be filled', 'danger');
            return;
        }

        if (!API.helpers.isValidEmail(email)) {
            API.helpers.showAlert('alertContainer', 'Please enter a valid email address', 'danger');
            return;
        }

        if (!API.helpers.isValidMobile(mobile)) {
            API.helpers.showAlert('alertContainer', 'Please enter a valid mobile number (10-15 digits)', 'danger');
            return;
        }

        API.helpers.setButtonLoading('#customerForm button[type="submit"]', true);

        const customerData = {
            full_name: fullName,
            email: email,
            mobile: mobile,
            address: address,
            date_of_birth: dob || null,
            gender: gender || 'Other'
        };

        try {
            let response;

            if (editingCustomerId) {
                // Update customer
                response = await API.customer.update(editingCustomerId, customerData);
            } else {
                // Create customer
                response = await API.customer.create(customerData);
            }

            if (response.success && response.data.success) {
                const message = editingCustomerId ? 'Customer updated successfully' : 'Customer added successfully';
                API.helpers.showAlert('alertContainer', message, 'success');

                // Reset form and reload
                form.reset();
                editingCustomerId = null;
                modal.hide();
                await loadCustomers();
            } else {
                const errorMsg = response.data?.message || 'Failed to save customer';
                API.helpers.showAlert('alertContainer', errorMsg, 'danger');
            }
        } catch (error) {
            console.error('Save customer error:', error);
            API.helpers.showAlert('alertContainer', 'An error occurred while saving customer', 'danger');
        } finally {
            API.helpers.setButtonLoading('#customerForm button[type="submit"]', false);
        }
    });
}

// Edit customer
async function editCustomer(customerId) {
    try {
        const response = await API.customer.getById(customerId);

        if (response.success && response.data.data) {
            const customer = response.data.data;

            // Populate form
            document.getElementById('fullName').value = customer.full_name;
            document.getElementById('email').value = customer.email;
            document.getElementById('mobile').value = customer.mobile;
            document.getElementById('address').value = customer.address;
            document.getElementById('dob').value = customer.date_of_birth || '';
            document.getElementById('gender').value = customer.gender || '';

            editingCustomerId = customerId;
            document.getElementById('modalTitle').textContent = 'Edit Customer';

            modal.show();
        } else {
            API.helpers.showAlert('alertContainer', 'Failed to load customer details', 'danger');
        }
    } catch (error) {
        console.error('Edit customer error:', error);
        API.helpers.showAlert('alertContainer', 'An error occurred while loading customer', 'danger');
    }
}

// Delete customer
async function deleteCustomer(customerId) {
    if (!confirm('Are you sure you want to delete this customer? This action cannot be undone.')) {
        return;
    }

    try {
        const response = await API.customer.delete(customerId);

        if (response.success && response.data.success) {
            API.helpers.showAlert('alertContainer', 'Customer deleted successfully', 'success');
            await loadCustomers();
        } else {
            const errorMsg = response.data?.message || 'Failed to delete customer';
            API.helpers.showAlert('alertContainer', errorMsg, 'danger');
        }
    } catch (error) {
        console.error('Delete customer error:', error);
        API.helpers.showAlert('alertContainer', 'An error occurred while deleting customer', 'danger');
    }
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
