import React, { useEffect, useState } from 'react';
import { Plus, Trash2, AlertCircle } from 'lucide-react';
import { getBudgets, addBudget, deleteBudget } from '../services/api';
import './Expenses.css'; // Reuse styles

interface Budget {
    id: string;
    category: string;
    limit: number;
    spent: number;
}

const Budget: React.FC = () => {
    const [budgets, setBudgets] = useState<Budget[]>([]);
    const [loading, setLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);
    const [newBudget, setNewBudget] = useState({
        category: 'Food',
        limit: '',
    });

    useEffect(() => {
        fetchBudgets();
    }, []);

    const fetchBudgets = async () => {
        try {
            const data = await getBudgets();
            setBudgets(data);
        } catch (error) {
            console.error('Error fetching budgets:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddBudget = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await addBudget({
                ...newBudget,
                limit: Number(newBudget.limit),
            });
            setShowAddModal(false);
            setNewBudget({
                category: 'Food',
                limit: '',
            });
            fetchBudgets();
        } catch (error) {
            console.error('Error adding budget:', error);
            alert('Error adding budget. It might already exist for this category.');
        }
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this budget?')) {
            try {
                await deleteBudget(id);
                fetchBudgets();
            } catch (error) {
                console.error('Error deleting budget:', error);
            }
        }
    };

    return (
        <div className="dashboard-container">
            <header className="page-header">
                <h1 className="page-title">Budget Planning</h1>
                <button className="btn-primary" onClick={() => setShowAddModal(true)}>
                    <Plus size={20} />
                    <span>Set Budget</span>
                </button>
            </header>

            <div className="expenses-list glass-panel" style={{ padding: '1.5rem' }}>
                {loading ? (
                    <div className="loading-state">Loading...</div>
                ) : (
                    <div className="budget-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                        {budgets.map((budget) => {
                            const percentage = Math.min((budget.spent / budget.limit) * 100, 100);
                            const isOverBudget = budget.spent > budget.limit;

                            return (
                                <div key={budget.id} className="glass-panel" style={{ padding: '1.5rem', background: 'var(--input-bg)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                        <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <span className={`category-badge ${budget.category.toLowerCase()}`}>{budget.category}</span>
                                        </h3>
                                        <button className="action-btn delete" onClick={() => handleDelete(budget.id)}>
                                            <Trash2 size={16} />
                                        </button>
                                    </div>

                                    <div style={{ marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                        <span>Spent: PKR {budget.spent.toFixed(2)}</span>
                                        <span>Limit: PKR {budget.limit.toFixed(2)}</span>
                                    </div>

                                    <div style={{ height: '8px', background: 'var(--glass-border)', borderRadius: '4px', overflow: 'hidden' }}>
                                        <div
                                            style={{
                                                height: '100%',
                                                width: `${percentage}%`,
                                                background: isOverBudget ? 'var(--danger)' : percentage > 80 ? 'var(--warning)' : 'var(--success)',
                                                transition: 'width 0.5s ease'
                                            }}
                                        />
                                    </div>

                                    {isOverBudget && (
                                        <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--danger)', fontSize: '0.9rem' }}>
                                            <AlertCircle size={16} />
                                            <span>Over Budget by PKR {(budget.spent - budget.limit).toFixed(2)}</span>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {showAddModal && (
                <div className="modal-overlay">
                    <div className="modal-content glass-panel">
                        <h2 className="modal-title">Set New Budget</h2>
                        <form onSubmit={handleAddBudget}>
                            <div className="form-group">
                                <label>Category</label>
                                <select
                                    value={newBudget.category}
                                    onChange={(e) => setNewBudget({ ...newBudget, category: e.target.value })}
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
                                <label>Monthly Limit</label>
                                <input
                                    type="number"
                                    value={newBudget.limit}
                                    onChange={(e) => setNewBudget({ ...newBudget, limit: e.target.value })}
                                    required
                                    placeholder="0.00"
                                    min="0"
                                    step="0.01"
                                />
                            </div>
                            <div className="modal-actions">
                                <button type="button" className="btn-secondary" onClick={() => setShowAddModal(false)}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn-primary">
                                    Set Budget
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Budget;
