import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Target, TrendingUp, Calendar, DollarSign } from 'lucide-react';
import { getGoals, addGoal, updateGoal, deleteGoal } from '../services/api';
import './Goals.css';

interface SavingsGoal {
    id: string;
    name: string;
    targetAmount: number;
    currentAmount: number;
    deadline: string;
    category: string;
}

const Goals: React.FC = () => {
    const [goals, setGoals] = useState<SavingsGoal[]>([]);
    const [loading, setLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showUpdateModal, setShowUpdateModal] = useState(false);
    const [selectedGoal, setSelectedGoal] = useState<SavingsGoal | null>(null);
    const [updateAmount, setUpdateAmount] = useState('');
    const [newGoal, setNewGoal] = useState({
        name: '',
        targetAmount: '',
        currentAmount: '0',
        deadline: '',
        category: 'Emergency',
    });

    useEffect(() => {
        fetchGoals();
    }, []);

    const fetchGoals = async () => {
        try {
            const data = await getGoals();
            if (!Array.isArray(data)) {
                console.warn('Unexpected goals payload received', data);
                setGoals([]);
                return;
            }
            setGoals(data);
        } catch (error) {
            console.error('Error fetching goals:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddGoal = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await addGoal({
                ...newGoal,
                targetAmount: Number(newGoal.targetAmount),
                currentAmount: Number(newGoal.currentAmount),
            });
            setShowAddModal(false);
            setNewGoal({
                name: '',
                targetAmount: '',
                currentAmount: '0',
                deadline: '',
                category: 'Emergency',
            });
            fetchGoals();
        } catch (error) {
            console.error('Error adding goal:', error);
        }
    };

    const handleUpdateProgress = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedGoal) return;

        try {
            const newCurrentAmount = selectedGoal.currentAmount + Number(updateAmount);
            await updateGoal(selectedGoal.id, { currentAmount: newCurrentAmount });
            setShowUpdateModal(false);
            setSelectedGoal(null);
            setUpdateAmount('');
            fetchGoals();
        } catch (error) {
            console.error('Error updating goal:', error);
        }
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this goal?')) {
            try {
                await deleteGoal(id);
                fetchGoals();
            } catch (error) {
                console.error('Error deleting goal:', error);
            }
        }
    };

    const calculateProgress = (goal: SavingsGoal) => {
        if (!goal.targetAmount) {
            return 0;
        }
        return Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
    };

    const calculateDaysRemaining = (deadline: string) => {
        if (!deadline) {
            return 0;
        }
        const today = new Date();
        const deadlineDate = new Date(deadline);
        if (isNaN(deadlineDate.getTime())) {
            return 0;
        }
        const diffTime = deadlineDate.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    return (
        <div className="dashboard-container">
            <header className="page-header">
                <div>
                    <h1 className="page-title">Savings Goals</h1>
                    <p className="page-subtitle">Track and achieve your financial goals</p>
                </div>
                <button className="btn-primary" onClick={() => setShowAddModal(true)}>
                    <Plus size={20} />
                    <span>Add Goal</span>
                </button>
            </header>

            {loading ? (
                <div className="loading-state">Loading...</div>
            ) : (
                <div className="goals-grid">
                    {goals.map((goal) => {
                        const progress = calculateProgress(goal);
                        const daysRemaining = calculateDaysRemaining(goal.deadline);
                        const isCompleted = progress >= 100;

                        return (
                            <div key={goal.id} className={`goal-card glass-panel ${isCompleted ? 'completed' : ''}`}>
                                <div className="goal-header">
                                    <div className="goal-icon">
                                        <Target size={24} />
                                    </div>
                                    <button className="delete-goal-btn" onClick={() => handleDelete(goal.id)}>
                                        <Trash2 size={16} />
                                    </button>
                                </div>

                                <h3 className="goal-name">{goal.name}</h3>
                                <span className="goal-category">{goal.category}</span>

                                <div className="goal-stats">
                                    <div className="goal-stat">
                                        <DollarSign size={16} />
                                        <span>PKR {goal.currentAmount.toLocaleString()} / {goal.targetAmount.toLocaleString()}</span>
                                    </div>
                                    <div className="goal-stat">
                                        <Calendar size={16} />
                                        <span className={daysRemaining < 0 ? 'overdue' : ''}>
                                            {daysRemaining < 0 ? 'Overdue' : `${daysRemaining} days left`}
                                        </span>
                                    </div>
                                </div>

                                <div className="progress-section">
                                    <div className="progress-header">
                                        <span>Progress</span>
                                        <span className="progress-percentage">{progress.toFixed(0)}%</span>
                                    </div>
                                    <div className="progress-bar">
                                        <div
                                            className="progress-fill"
                                            style={{ width: `${progress}%` }}
                                        ></div>
                                    </div>
                                    <div className="remaining-amount">
                                        PKR {(goal.targetAmount - goal.currentAmount).toLocaleString()} remaining
                                    </div>
                                </div>

                                {!isCompleted && (
                                    <button
                                        className="btn-update-progress"
                                        onClick={() => {
                                            setSelectedGoal(goal);
                                            setShowUpdateModal(true);
                                        }}
                                    >
                                        <TrendingUp size={16} />
                                        Add Funds
                                    </button>
                                )}

                                {isCompleted && (
                                    <div className="achievement-badge">
                                        🎉 Goal Achieved!
                                    </div>
                                )}
                            </div>
                        );
                    })}

                    {goals.length === 0 && (
                        <div className="empty-state">
                            <Target size={48} />
                            <p>No savings goals yet</p>
                            <p className="empty-subtitle">Create your first goal to start saving!</p>
                        </div>
                    )}
                </div>
            )}

            {/* Add Goal Modal */}
            {showAddModal && (
                <div className="modal-overlay">
                    <div className="modal-content glass-panel">
                        <h2 className="modal-title">Create New Goal</h2>
                        <form onSubmit={handleAddGoal}>
                            <div className="form-group">
                                <label>Goal Name</label>
                                <input
                                    type="text"
                                    value={newGoal.name}
                                    onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })}
                                    required
                                    placeholder="e.g. Emergency Fund, New Car"
                                />
                            </div>
                            <div className="form-group">
                                <label>Target Amount (PKR)</label>
                                <input
                                    type="number"
                                    value={newGoal.targetAmount}
                                    onChange={(e) => setNewGoal({ ...newGoal, targetAmount: e.target.value })}
                                    required
                                    placeholder="500000"
                                    min="0"
                                    step="1000"
                                />
                            </div>
                            <div className="form-group">
                                <label>Current Amount (PKR)</label>
                                <input
                                    type="number"
                                    value={newGoal.currentAmount}
                                    onChange={(e) => setNewGoal({ ...newGoal, currentAmount: e.target.value })}
                                    placeholder="0"
                                    min="0"
                                    step="1000"
                                />
                            </div>
                            <div className="form-group">
                                <label>Deadline</label>
                                <input
                                    type="date"
                                    value={newGoal.deadline}
                                    onChange={(e) => setNewGoal({ ...newGoal, deadline: e.target.value })}
                                    required
                                    min={new Date().toISOString().split('T')[0]}
                                />
                            </div>
                            <div className="form-group">
                                <label>Category</label>
                                <select
                                    value={newGoal.category}
                                    onChange={(e) => setNewGoal({ ...newGoal, category: e.target.value })}
                                >
                                    <option value="Emergency">Emergency</option>
                                    <option value="Vehicle">Vehicle</option>
                                    <option value="Travel">Travel</option>
                                    <option value="Education">Education</option>
                                    <option value="Home">Home</option>
                                    <option value="Investment">Investment</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <div className="modal-actions">
                                <button type="button" className="btn-secondary" onClick={() => setShowAddModal(false)}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn-primary">
                                    Create Goal
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Update Progress Modal */}
            {showUpdateModal && selectedGoal && (
                <div className="modal-overlay">
                    <div className="modal-content glass-panel">
                        <h2 className="modal-title">Add Funds to {selectedGoal.name}</h2>
                        <form onSubmit={handleUpdateProgress}>
                            <div className="current-progress">
                                <p>Current: PKR {selectedGoal.currentAmount.toLocaleString()}</p>
                                <p>Target: PKR {selectedGoal.targetAmount.toLocaleString()}</p>
                            </div>
                            <div className="form-group">
                                <label>Amount to Add (PKR)</label>
                                <input
                                    type="number"
                                    value={updateAmount}
                                    onChange={(e) => setUpdateAmount(e.target.value)}
                                    required
                                    placeholder="10000"
                                    min="0"
                                    step="100"
                                />
                            </div>
                            {updateAmount && (
                                <div className="new-total">
                                    New Total: PKR {(selectedGoal.currentAmount + Number(updateAmount)).toLocaleString()}
                                </div>
                            )}
                            <div className="modal-actions">
                                <button type="button" className="btn-secondary" onClick={() => {
                                    setShowUpdateModal(false);
                                    setSelectedGoal(null);
                                    setUpdateAmount('');
                                }}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn-primary">
                                    Add Funds
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Goals;
