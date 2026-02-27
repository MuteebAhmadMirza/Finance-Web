import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Search, Filter } from 'lucide-react';
import { getExpenses, addExpense, deleteExpense } from '../services/api';
import './Expenses.css';

interface Expense {
    id: string;
    title: string;
    amount: number;
    category: string;
    date: string;
}

const Expenses: React.FC = () => {
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [loading, setLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [newExpense, setNewExpense] = useState({
        title: '',
        amount: '',
        category: 'Food',
        date: new Date().toISOString().split('T')[0],
    });

    useEffect(() => {
        fetchExpenses();
    }, []);

    const fetchExpenses = async () => {
        try {
            const data = await getExpenses();
            setExpenses(data);
        } catch (error) {
            console.error('Error fetching expenses:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddExpense = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await addExpense({
                ...newExpense,
                amount: Number(newExpense.amount),
            });
            setShowAddModal(false);
            setNewExpense({
                title: '',
                amount: '',
                category: 'Food',
                date: new Date().toISOString().split('T')[0],
            });
            fetchExpenses();
        } catch (error) {
            console.error('Error adding expense:', error);
        }
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this expense?')) {
            try {
                await deleteExpense(id);
                fetchExpenses();
            } catch (error) {
                console.error('Error deleting expense:', error);
            }
        }
    };

    // Filter expenses based on search query
    const filteredExpenses = expenses.filter((expense) => {
        const query = searchQuery.toLowerCase();
        return (
            expense.title.toLowerCase().includes(query) ||
            expense.category.toLowerCase().includes(query) ||
            expense.amount.toString().includes(query)
        );
    });

    return (
        <div className="dashboard-container">
            <header className="page-header">
                <h1 className="page-title">Expenses</h1>
                <button className="btn-primary" onClick={() => setShowAddModal(true)}>
                    <Plus size={20} />
                    <span>Add Expense</span>
                </button>
            </header>

            <div className="filters-bar glass-panel">
                <div className="search-box">
                    <Search size={18} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search expenses..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <button className="btn-icon">
                    <Filter size={18} />
                </button>
            </div>

            <div className="expenses-list glass-panel">
                {loading ? (
                    <div className="loading-state">Loading...</div>
                ) : (
                    <table className="expenses-table">
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Category</th>
                                <th>Date</th>
                                <th>Amount</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredExpenses.map((expense) => (
                                <tr key={expense.id}>
                                    <td>
                                        <div className="expense-title">{expense.title}</div>
                                    </td>
                                    <td>
                                        <span className={`category-badge ${expense.category.toLowerCase()}`}>
                                            {expense.category}
                                        </span>
                                    </td>
                                    <td>{new Date(expense.date).toLocaleDateString()}</td>
                                    <td className="amount-cell">-PKR {expense.amount.toFixed(2)}</td>
                                    <td>
                                        <button className="action-btn delete" onClick={() => handleDelete(expense.id)}>
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {showAddModal && (
                <div className="modal-overlay">
                    <div className="modal-content glass-panel">
                        <h2 className="modal-title">Add New Expense</h2>
                        <form onSubmit={handleAddExpense}>
                            <div className="form-group">
                                <label>Title</label>
                                <input
                                    type="text"
                                    value={newExpense.title}
                                    onChange={(e) => setNewExpense({ ...newExpense, title: e.target.value })}
                                    required
                                    placeholder="e.g. Grocery Shopping"
                                />
                            </div>
                            <div className="form-group">
                                <label>Amount</label>
                                <input
                                    type="number"
                                    value={newExpense.amount}
                                    onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })}
                                    required
                                    placeholder="0.00"
                                    min="0"
                                    step="0.01"
                                />
                            </div>
                            <div className="form-group">
                                <label>Category</label>
                                <select
                                    value={newExpense.category}
                                    onChange={(e) => setNewExpense({ ...newExpense, category: e.target.value })}
                                >
                                    <option value="Food">Food</option>
                                    <option value="Housing">Housing</option>
                                    <option value="Utilities">Utilities</option>
                                    <option value="Transportation">Transportation</option>
                                    <option value="Entertainment">Entertainment</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Date</label>
                                <input
                                    type="date"
                                    value={newExpense.date}
                                    onChange={(e) => setNewExpense({ ...newExpense, date: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="modal-actions">
                                <button type="button" className="btn-secondary" onClick={() => setShowAddModal(false)}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn-primary">
                                    Add Expense
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Expenses;
