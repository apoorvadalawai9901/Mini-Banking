// Transactions Module
// Handles deposit, withdrawal, and transaction history

let transactionsTable = [];
const depositModal = new bootstrap.Modal(document.getElementById('depositModal'));
const withdrawModal = new bootstrap.Modal(document.getElementById('withdrawModal'));

document.addEventListener('DOMContentLoaded', async function() {
    // Check authentication
    API.helpers.redirectToLogin();

    // Load transactions and setup
    await loadTransactions();
    await loadAccountsForDropdown();
    setupDepositHandler();
    setupWithdrawHandler();
    setupAccountChangeHandler();
    setupLogout();
});

// Load all transactions
async function loadTransactions() {
    try {
        const response = await API.transaction.getAll();

        if (response.success && response.data.data) {
            transactionsTable = response.data.data;
            renderTransactionsTable();
        } else {
            API.helpers.showAlert('alertContainer', 'Failed to load transactions', 'danger');
        }
    } catch (error) {
        console.error('Load transactions error:', error);
        API.helpers.showAlert('alertContainer', 'An error occurred while loading transactions', 'danger');
    }
}

// Load accounts for dropdown
async function loadAccountsForDropdown() {
    try {
        const response = await API.account.getAll();

        if (response.success && response.data.data) {
            const accounts = response.data.data;

            // Deposit dropdown
            const depositSelect = document.getElementById('depositAccountId');
            depositSelect.innerHTML = '<option value="">Select Account</option>';

            // Withdraw dropdown
            const withdrawSelect = document.getElementById('withdrawAccountId');
            withdrawSelect.innerHTML = '<option value="">Select Account</option>';

            accounts.forEach(account => {
                const depositOption = document.createElement('option');
                depositOption.value = account.account_id;
                depositOption.textContent = `${account.account_number} - ${account.full_name} (${API.helpers.formatCurrency(account.current_balance)})`;
                depositSelect.appendChild(depositOption);

                const withdrawOption = document.createElement('option');
                withdrawOption.value = account.account_id;
                withdrawOption.textContent = `${account.account_number} - ${account.full_name} (${API.helpers.formatCurrency(account.current_balance)})`;
                withdrawSelect.appendChild(withdrawOption);
            });
        }
    } catch (error) {
        console.error('Load accounts error:', error);
    }
}

// Render transactions table
function renderTransactionsTable() {
    const tbody = document.getElementById('transactionsTableBody');
    tbody.innerHTML = '';

    if (transactionsTable.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center py-4">No transactions found</td></tr>';
        return;
    }

    transactionsTable.forEach(transaction => {
        const typeBadge = transaction.transaction_type === 'Deposit' ? 'success' : 'danger';
        const typeIcon = transaction.transaction_type === 'Deposit' ? 'arrow-down' : 'arrow-up';
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>#${transaction.transaction_id}</td>
            <td><code>${transaction.account_number}</code></td>
            <td>${transaction.full_name}</td>
            <td>
                <span class="badge bg-${typeBadge}">
                    <i class="fas fa-${typeIcon}"></i> ${transaction.transaction_type}
                </span>
            </td>
            <td>${API.helpers.formatCurrency(transaction.amount)}</td>
            <td>${API.helpers.formatCurrency(transaction.balance_after)}</td>
            <td>${API.helpers.formatDate(transaction.transaction_date)}</td>
        `;
        tbody.appendChild(row);
    });
}

// Setup account change handler for withdraw modal
function setupAccountChangeHandler() {
    const withdrawSelect = document.getElementById('withdrawAccountId');

    withdrawSelect.addEventListener('change', async function() {
        const accountId = this.value;

        if (!accountId) {
            document.getElementById('balanceInfo').classList.add('d-none');
            return;
        }

        try {
            const response = await API.account.getById(accountId);

            if (response.success && response.data.data) {
                const account = response.data.data;
                document.getElementById('currentBalanceDisplay').textContent = API.helpers.formatCurrency(account.current_balance);
                document.getElementById('balanceInfo').classList.remove('d-none');
            }
        } catch (error) {
            console.error('Get account balance error:', error);
        }
    });
}

// Setup deposit handler
function setupDepositHandler() {
    const form = document.getElementById('depositForm');

    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        const accountId = document.getElementById('depositAccountId').value;
        const amount = parseFloat(document.getElementById('depositAmount').value);
        const description = document.getElementById('depositDescription').value.trim() || 'Deposit';

        // Validation
        if (!accountId || !amount) {
            API.helpers.showAlert('alertContainer', 'Please select an account and enter amount', 'danger');
            return;
        }

        if (amount <= 0) {
            API.helpers.showAlert('alertContainer', 'Amount must be greater than zero', 'danger');
            return;
        }

        API.helpers.setButtonLoading('#depositForm button[type="submit"]', true);

        try {
            const response = await API.transaction.deposit({
                account_id: parseInt(accountId),
                amount: amount,
                description: description
            });

            if (response.success && response.data.success) {
                API.helpers.showAlert('alertContainer', 'Deposit recorded successfully', 'success');
                form.reset();
                depositModal.hide();
                await loadTransactions();
                await loadAccountsForDropdown();
            } else {
                const errorMsg = response.data?.message || 'Failed to record deposit';
                API.helpers.showAlert('alertContainer', errorMsg, 'danger');
            }
        } catch (error) {
            console.error('Deposit error:', error);
            API.helpers.showAlert('alertContainer', 'An error occurred while recording deposit', 'danger');
        } finally {
            API.helpers.setButtonLoading('#depositForm button[type="submit"]', false);
        }
    });
}

// Setup withdrawal handler
function setupWithdrawHandler() {
    const form = document.getElementById('withdrawForm');

    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        const accountId = document.getElementById('withdrawAccountId').value;
        const amount = parseFloat(document.getElementById('withdrawAmount').value);
        const description = document.getElementById('withdrawDescription').value.trim() || 'Withdrawal';

        // Validation
        if (!accountId || !amount) {
            API.helpers.showAlert('alertContainer', 'Please select an account and enter amount', 'danger');
            return;
        }

        if (amount <= 0) {
            API.helpers.showAlert('alertContainer', 'Amount must be greater than zero', 'danger');
            return;
        }

        // Confirmation
        if (!confirm(`Are you sure you want to withdraw ${API.helpers.formatCurrency(amount)}?`)) {
            return;
        }

        API.helpers.setButtonLoading('#withdrawForm button[type="submit"]', true);

        try {
            const response = await API.transaction.withdraw({
                account_id: parseInt(accountId),
                amount: amount,
                description: description
            });

            if (response.success && response.data.success) {
                API.helpers.showAlert('alertContainer', 'Withdrawal recorded successfully', 'success');
                form.reset();
                withdrawModal.hide();
                document.getElementById('balanceInfo').classList.add('d-none');
                await loadTransactions();
                await loadAccountsForDropdown();
            } else {
                const errorMsg = response.data?.message || 'Failed to record withdrawal';
                API.helpers.showAlert('alertContainer', errorMsg, 'danger');
            }
        } catch (error) {
            console.error('Withdraw error:', error);
            API.helpers.showAlert('alertContainer', 'An error occurred while recording withdrawal', 'danger');
        } finally {
            API.helpers.setButtonLoading('#withdrawForm button[type="submit"]', false);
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
