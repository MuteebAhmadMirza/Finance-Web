import React, { useState, useEffect } from 'react';
import { Plus, Calendar, CreditCard, CheckCircle, XCircle, Trash2 } from 'lucide-react';
import { getSubscriptions, addSubscription, deleteSubscription, type Subscription } from '../services/api';
import './Subscriptions.css';

const Subscriptions: React.FC = () => {
    const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
    const [showAddModal, setShowAddModal] = useState(false);
    const [newSubscription, setNewSubscription] = useState<Omit<Subscription, 'id'>>({
        name: '',
        amount: 0,
        billingCycle: 'Monthly',
        nextBillingDate: new Date().toISOString().split('T')[0],
        category: 'Entertainment',
        status: 'Active'
    });

    useEffect(() => {
        fetchSubscriptions();
    }, []);

    const fetchSubscriptions = async () => {
        try {
            const data = await getSubscriptions();
            setSubscriptions(data);
        } catch (error) {
            console.error('Error fetching subscriptions:', error);
        }
    };

    const handleAddSubscription = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await addSubscription(newSubscription);
            setShowAddModal(false);
            setNewSubscription({
                name: '',
                amount: 0,
                billingCycle: 'Monthly',
                nextBillingDate: new Date().toISOString().split('T')[0],
                category: 'Entertainment',
                status: 'Active'
            });
            fetchSubscriptions();
        } catch (error) {
            console.error('Error adding subscription:', error);
        }
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this subscription?')) {
            try {
                await deleteSubscription(id);
                fetchSubscriptions();
            } catch (error) {
                console.error('Error deleting subscription:', error);
            }
        }
    };

    const totalMonthly = subscriptions.reduce((acc, sub) => {
        if (sub.status === 'Active') {
            return acc + (sub.billingCycle === 'Monthly' ? sub.amount : sub.amount / 12);
        }
        return acc;
    }, 0);

    const activeCount = subscriptions.filter(s => s.status === 'Active').length;

    return (
        <div className="dashboard-container">
            <header className="page-header">
                <div>
                    <h1 className="page-title">Subscription Command Center</h1>
                    <p className="page-subtitle">Manage your recurring payments and subscriptions</p>
                </div>
                <button className="add-subscription-btn" onClick={() => setShowAddModal(true)}>
                    <Plus size={20} />
                    Add Subscription
                </button>
            </header>

            <div className="stats-grid">
                <div className="stat-card glass-panel">
                    <div className="stat-icon expense">
                        <CreditCard size={24} />
                    </div>
                    <div className="stat-info">
                        <p className="stat-label">Monthly Cost</p>
                        <h3 className="stat-value">PKR {totalMonthly.toLocaleString(undefined, { maximumFractionDigits: 0 })}</h3>
                    </div>
                </div>

                <div className="stat-card glass-panel">
                    <div className="stat-icon income">
                        <CheckCircle size={24} />
                    </div>
                    <div className="stat-info">
                        <p className="stat-label">Active Subscriptions</p>
                        <h3 className="stat-value">{activeCount}</h3>
                    </div>
                </div>

                <div className="stat-card glass-panel">
                    <div className="stat-icon balance">
                        <Calendar size={24} />
                    </div>
                    <div className="stat-info">
                        <p className="stat-label">Yearly Projection</p>
                        <h3 className="stat-value">PKR {(totalMonthly * 12).toLocaleString(undefined, { maximumFractionDigits: 0 })}</h3>
                    </div>
                </div>
            </div>

            <div className="subscriptions-grid">
                {subscriptions.map((sub) => (
                    <div key={sub.id} className="subscription-card">
                        <div className="subscription-header">
                            <div>
                                <h3 className="subscription-name">{sub.name}</h3>
                                <p className="subscription-category">{sub.category}</p>
                            </div>
                            <button
                                onClick={() => handleDelete(sub.id)}
                                style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>

                        <div>
                            <span className="subscription-amount">PKR {sub.amount.toLocaleString()}</span>
                            <span className="subscription-cycle"> / {sub.billingCycle}</span>
                        </div>

                        <div className="subscription-details">
                            <div className="next-billing">
                                Next: <span>{new Date(sub.nextBillingDate).toLocaleDateString()}</span>
                            </div>
                            <span className={`status-badge ${sub.status === 'Active' ? 'status-active' : 'status-cancelled'}`}>
                                {sub.status}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {showAddModal && (
                <div className="modal-overlay">
                    <div className="modal-content glass-panel">
                        <div className="modal-header">
                            <h2>Add New Subscription</h2>
                            <button className="close-btn" onClick={() => setShowAddModal(false)}>
                                <XCircle size={24} />
                            </button>
                        </div>
                        <form onSubmit={handleAddSubscription}>
                            <div className="form-group">
                                <label>Name</label>
                                <input
                                    type="text"
                                    value={newSubscription.name}
                                    onChange={(e) => setNewSubscription({ ...newSubscription, name: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Amount (PKR)</label>
                                <input
                                    type="number"
                                    value={newSubscription.amount}
                                    onChange={(e) => setNewSubscription({ ...newSubscription, amount: Number(e.target.value) })}
                                    required
                                />
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Billing Cycle</label>
                                    <select
                                        value={newSubscription.billingCycle}
                                        onChange={(e) => setNewSubscription({ ...newSubscription, billingCycle: e.target.value as 'Monthly' | 'Yearly' })}
                                    >
                                        <option value="Monthly">Monthly</option>
                                        <option value="Yearly">Yearly</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Next Billing Date</label>
                                    <input
                                        type="date"
                                        value={newSubscription.nextBillingDate}
                                        onChange={(e) => setNewSubscription({ ...newSubscription, nextBillingDate: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Category</label>
                                <select
                                    value={newSubscription.category}
                                    onChange={(e) => setNewSubscription({ ...newSubscription, category: e.target.value })}
                                >
                                    <option value="Entertainment">Entertainment</option>
                                    <option value="Software">Software</option>
                                    <option value="Utilities">Utilities</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <button type="submit" className="submit-btn">Add Subscription</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Subscriptions;
