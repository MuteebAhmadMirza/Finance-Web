import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Search, TrendingUp } from 'lucide-react';
import { getIncomes, addIncome, deleteIncome } from '../services/api';
import './Expenses.css';

interface Income {
    id: string;
    source: string;
    amount: number;
    category: string;
    date: string;
}

const Income: React.FC = () => {
    const [incomes, setIncomes] = useState<Income[]>([]);
    const [loading, setLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [newIncome, setNewIncome] = useState({
        source: '',
        amount: '',
        category: 'Salary',
        date: new Date().toISOString().split('T')[0],
    });

    useEffect(() => {
        fetchIncomes();
    }, []);

    const fetchIncomes = async () => {
        try {
            const data = await getIncomes();
            if (!Array.isArray(data)) {
                console.warn('Unexpected income payload received', data);
            }
            const normalizedIncomes: Income[] = (Array.isArray(data) ? data : []).map((income: Income) => ({
                ...income,
                category: income.category || 'Uncategorized',
            }));
            setIncomes(normalizedIncomes);
        } catch (error) {
            console.error('Error fetching incomes:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddIncome = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await addIncome({
                ...newIncome,
                amount: Number(newIncome.amount),
            });
            setShowAddModal(false);
            setNewIncome({
                source: '',
                amount: '',
                category: 'Salary',
                date: new Date().toISOString().split('T')[0],
            });
            fetchIncomes();
        } catch (error) {
            console.error('Error adding income:', error);
        }
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this income?')) {
            try {
                await deleteIncome(id);
                fetchIncomes();
            } catch (error) {
                console.error('Error deleting income:', error);
            }
        }
    };

    const filteredIncomes = incomes.filter((income) => {
        const query = searchQuery.toLowerCase();
        return (
            income.source.toLowerCase().includes(query) ||
            (income.category || '').toLowerCase().includes(query) ||
            income.amount.toString().includes(query)
        );
    });

    const totalIncome = incomes.reduce((sum, income) => sum + income.amount, 0);

    return (
        <div className="dashboard-container">
            <header className="page-header">
                <div>
                    <h1 className="page-title">Income Management</h1>
                    <p className="page-subtitle">Track your income sources</p>
                </div>
                <button className="btn-primary" onClick={() => setShowAddModal(true)}>
                    <Plus size={20} />
                    <span>Add Income</span>
                </button>
            </header>

            <div className="stat-card glass-panel" style={{ marginBottom: '1.5rem' }}>
                <div className="stat-icon income">
                    <TrendingUp size={24} />
                </div>
                <div className="stat-info">
                    <p className="stat-label">Total Income</p>
                    <h3 className="stat-value">PKR {totalIncome.toLocaleString()}</h3>
                </div>
            </div>

            <div className="filters-bar glass-panel">
                <div className="search-box">
                    <Search size={18} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search incomes..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <div className="expenses-list glass-panel">
                {loading ? (
                    <div className="loading-state">Loading...</div>
                ) : (
                    <table className="expenses-table">
                        <thead>
                            <tr>
                                <th>Source</th>
                                <th>Category</th>
                                <th>Date</th>
                                <th>Amount</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredIncomes.map((income) => {
                                const category = income.category || 'Uncategorized';
                                return (
                                    <tr key={income.id}>
                                    <td>
                                        <div className="expense-title">{income.source}</div>
                                    </td>
                                    <td>
                                        <span className={`category-badge ${category.toLowerCase()}`}>
                                            {category}
                                        </span>
                                    </td>
                                    <td>{new Date(income.date).toLocaleDateString()}</td>
                                    <td className="amount-cell" style={{ color: 'var(--success)' }}>+PKR {income.amount.toLocaleString()}</td>
                                    <td>
                                        <button className="action-btn delete" onClick={() => handleDelete(income.id)}>
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                )}
            </div>

            {showAddModal && (
                <div className="modal-overlay">
                    <div className="modal-content glass-panel">
                        <h2 className="modal-title">Add New Income</h2>
                        <form onSubmit={handleAddIncome}>
                            <div className="form-group">
                                <label>Source</label>
                                <input
                                    type="text"
                                    value={newIncome.source}
                                    onChange={(e) => setNewIncome({ ...newIncome, source: e.target.value })}
                                    required
                                    placeholder="e.g. Monthly Salary, Freelance Project"
                                />
                            </div>
                            <div className="form-group">
                                <label>Amount</label>
                                <input
                                    type="number"
                                    value={newIncome.amount}
                                    onChange={(e) => setNewIncome({ ...newIncome, amount: e.target.value })}
                                    required
                                    placeholder="0.00"
                                    min="0"
                                    step="0.01"
                                />
                            </div>
                            <div className="form-group">
                                <label>Category</label>
                                <select
                                    value={newIncome.category}
                                    onChange={(e) => setNewIncome({ ...newIncome, category: e.target.value })}
                                >
                                    <option value="Salary">Salary</option>
                                    <option value="Freelance">Freelance</option>
                                    <option value="Business">Business</option>
                                    <option value="Investments">Investments</option>
                                    <option value="Rental">Rental</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Date</label>
                                <input
                                    type="date"
                                    value={newIncome.date}
                                    onChange={(e) => setNewIncome({ ...newIncome, date: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="modal-actions">
                                <button type="button" className="btn-secondary" onClick={() => setShowAddModal(false)}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn-primary">
                                    Add Income
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Income;
