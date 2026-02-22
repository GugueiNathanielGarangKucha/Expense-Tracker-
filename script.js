class ExpenseTracker {
    constructor() {
        this.expenses = this.loadExpenses();
        this.currentFilter = '';
        this.currentSort = 'date-desc';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setDefaultDate();
        this.renderExpenses();
        this.updateSummary();
        this.updateAnalytics();
    }

    setupEventListeners() {
        // Form submission
        document.getElementById('expenseForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addExpense();
        });

        // Clear form
        document.getElementById('clearForm').addEventListener('click', () => {
            this.clearForm();
        });

        // Filters and sorting
        document.getElementById('categoryFilter').addEventListener('change', (e) => {
            this.currentFilter = e.target.value;
            this.renderExpenses();
        });

        document.getElementById('sortBy').addEventListener('change', (e) => {
            this.currentSort = e.target.value;
            this.renderExpenses();
        });

        // Modal functionality
        const modal = document.getElementById('editModal');
        const closeBtn = document.querySelector('.close');
        const cancelEdit = document.getElementById('cancelEdit');

        closeBtn.addEventListener('click', () => this.closeModal());
        cancelEdit.addEventListener('click', () => this.closeModal());

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal();
            }
        });

        // Edit form submission
        document.getElementById('editForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.updateExpense();
        });
    }

    setDefaultDate() {
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('date').value = today;
    }

    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    addExpense() {
        const form = document.getElementById('expenseForm');
        const formData = new FormData(form);
        
        const expense = {
            id: this.generateId(),
            description: formData.get('description'),
            amount: parseFloat(formData.get('amount')),
            category: formData.get('category'),
            date: formData.get('date'),
            timestamp: new Date().toISOString()
        };

        this.expenses.push(expense);
        this.saveExpenses();
        this.renderExpenses();
        this.updateSummary();
        this.updateAnalytics();
        this.clearForm();
        this.showNotification('Expense added successfully!', 'success');
    }

    editExpense(id) {
        const expense = this.expenses.find(e => e.id === id);
        if (!expense) return;

        document.getElementById('editId').value = expense.id;
        document.getElementById('editDescription').value = expense.description;
        document.getElementById('editAmount').value = expense.amount;
        document.getElementById('editCategory').value = expense.category;
        document.getElementById('editDate').value = expense.date;

        this.openModal();
    }

    updateExpense() {
        const id = document.getElementById('editId').value;
        const expenseIndex = this.expenses.findIndex(e => e.id === id);
        
        if (expenseIndex === -1) return;

        this.expenses[expenseIndex] = {
            ...this.expenses[expenseIndex],
            description: document.getElementById('editDescription').value,
            amount: parseFloat(document.getElementById('editAmount').value),
            category: document.getElementById('editCategory').value,
            date: document.getElementById('editDate').value
        };

        this.saveExpenses();
        this.renderExpenses();
        this.updateSummary();
        this.updateAnalytics();
        this.closeModal();
        this.showNotification('Expense updated successfully!', 'success');
    }

    deleteExpense(id) {
        if (!confirm('Are you sure you want to delete this expense?')) return;

        this.expenses = this.expenses.filter(e => e.id !== id);
        this.saveExpenses();
        this.renderExpenses();
        this.updateSummary();
        this.updateAnalytics();
        this.showNotification('Expense deleted successfully!', 'success');
    }

    getFilteredAndSortedExpenses() {
        let filtered = [...this.expenses];

        // Apply category filter
        if (this.currentFilter) {
            filtered = filtered.filter(e => e.category === this.currentFilter);
        }

        // Apply sorting
        filtered.sort((a, b) => {
            switch (this.currentSort) {
                case 'date-desc':
                    return new Date(b.date) - new Date(a.date);
                case 'date-asc':
                    return new Date(a.date) - new Date(b.date);
                case 'amount-desc':
                    return b.amount - a.amount;
                case 'amount-asc':
                    return a.amount - b.amount;
                default:
                    return 0;
            }
        });

        return filtered;
    }

    renderExpenses() {
        const expensesList = document.getElementById('expensesList');
        const expenses = this.getFilteredAndSortedExpenses();

        if (expenses.length === 0) {
            expensesList.innerHTML = `
                <div class="empty-state">
                    <p>No expenses found. Add your first expense above!</p>
                </div>
            `;
            return;
        }

        expensesList.innerHTML = expenses.map(expense => `
            <div class="expense-item">
                <div class="expense-info">
                    <div class="expense-description">${expense.description}</div>
                    <div class="expense-meta">
                        <span class="category-badge category-${expense.category}">${this.getCategoryName(expense.category)}</span>
                        <span>${this.formatDate(expense.date)}</span>
                    </div>
                </div>
                <div class="expense-amount">UGX ${expense.amount.toLocaleString()}</div>
                <div class="expense-actions">
                    <button class="btn-icon" onclick="tracker.editExpense('${expense.id}')" title="Edit">
                        ✏️
                    </button>
                    <button class="btn-icon" onclick="tracker.deleteExpense('${expense.id}')" title="Delete">
                        🗑️
                    </button>
                </div>
            </div>
        `).join('');
    }

    updateSummary() {
        const totalExpenses = this.expenses.reduce((sum, e) => sum + e.amount, 0);
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();
        
        const monthlyExpenses = this.expenses
            .filter(e => {
                const expenseDate = new Date(e.date);
                return expenseDate.getMonth() === currentMonth && expenseDate.getFullYear() === currentYear;
            })
            .reduce((sum, e) => sum + e.amount, 0);

        const categories = new Set(this.expenses.map(e => e.category)).size;

        document.getElementById('totalExpenses').textContent = `UGX ${totalExpenses.toLocaleString()}`;
        document.getElementById('monthlyExpenses').textContent = `UGX ${monthlyExpenses.toLocaleString()}`;
        document.getElementById('categoryCount').textContent = categories;
    }

    updateAnalytics() {
        this.updateCategoryChart();
        this.updateTopCategories();
    }

    updateCategoryChart() {
        const categoryTotals = {};
        
        this.expenses.forEach(expense => {
            if (!categoryTotals[expense.category]) {
                categoryTotals[expense.category] = 0;
            }
            categoryTotals[expense.category] += expense.amount;
        });

        const chartContainer = document.getElementById('categoryChart');
        const categories = Object.keys(categoryTotals);
        
        if (categories.length === 0) {
            chartContainer.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">No data available</p>';
            return;
        }

        const maxAmount = Math.max(...Object.values(categoryTotals));
        
        chartContainer.innerHTML = categories.map(category => {
            const amount = categoryTotals[category];
            const height = (amount / maxAmount) * 250;
            
            return `
                <div class="chart-bar" style="height: ${height}px;">
                    <span class="chart-bar-value">UGX ${amount.toLocaleString()}</span>
                    <span class="chart-bar-label">${this.getCategoryName(category)}</span>
                </div>
            `;
        }).join('');
    }

    updateTopCategories() {
        const categoryTotals = {};
        
        this.expenses.forEach(expense => {
            if (!categoryTotals[expense.category]) {
                categoryTotals[expense.category] = {
                    amount: 0,
                    count: 0
                };
            }
            categoryTotals[expense.category].amount += expense.amount;
            categoryTotals[expense.category].count += 1;
        });

        const sortedCategories = Object.entries(categoryTotals)
            .sort(([,a], [,b]) => b.amount - a.amount)
            .slice(0, 5);

        const topCategoriesList = document.getElementById('topCategoriesList');
        
        if (sortedCategories.length === 0) {
            topCategoriesList.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">No data available</p>';
            return;
        }

        topCategoriesList.innerHTML = sortedCategories.map(([category, data]) => `
            <div class="top-category-item">
                <div>
                    <div class="category-badge category-${category}">${this.getCategoryName(category)}</div>
                    <div style="font-size: 0.875rem; color: var(--text-secondary); margin-top: 0.25rem;">
                        ${data.count} transaction${data.count !== 1 ? 's' : ''}
                    </div>
                </div>
                <div style="text-align: right;">
                    <div style="font-weight: 600; color: var(--text-primary);">UGX ${data.amount.toLocaleString()}</div>
                    <div style="font-size: 0.875rem; color: var(--text-secondary);">
                        ${((data.amount / this.expenses.reduce((sum, e) => sum + e.amount, 0)) * 100).toFixed(1)}%
                    </div>
                </div>
            </div>
        `).join('');
    }

    getCategoryName(category) {
        const names = {
            food: 'Food & Dining',
            transport: 'Transportation',
            shopping: 'Shopping',
            entertainment: 'Entertainment',
            bills: 'Bills & Utilities',
            healthcare: 'Healthcare',
            education: 'Education',
            other: 'Other'
        };
        return names[category] || category;
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric' 
        });
    }

    clearForm() {
        document.getElementById('expenseForm').reset();
        this.setDefaultDate();
    }

    openModal() {
        document.getElementById('editModal').style.display = 'block';
    }

    closeModal() {
        document.getElementById('editModal').style.display = 'none';
    }

    showNotification(message, type = 'success') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            background: ${type === 'success' ? 'var(--success-color)' : 'var(--danger-color)'};
            color: white;
            border-radius: var(--radius);
            box-shadow: var(--shadow-lg);
            z-index: 2000;
            animation: slideInRight 0.3s ease;
        `;

        document.body.appendChild(notification);

        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    saveExpenses() {
        localStorage.setItem('expenses', JSON.stringify(this.expenses));
    }

    loadExpenses() {
        const saved = localStorage.getItem('expenses');
        return saved ? JSON.parse(saved) : [];
    }
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize the app
const tracker = new ExpenseTracker();
