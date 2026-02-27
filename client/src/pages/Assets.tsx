import React, { useState, useEffect } from 'react';
import { Plus, Trash2, XCircle } from 'lucide-react';
import {
    getAssets, addAsset, deleteAsset,
    getLiabilities, addLiability, deleteLiability,
    type Asset, type Liability
} from '../services/api';
import './Assets.css';

const Assets: React.FC = () => {
    const [assets, setAssets] = useState<Asset[]>([]);
    const [liabilities, setLiabilities] = useState<Liability[]>([]);

    const [showAssetModal, setShowAssetModal] = useState(false);
    const [showLiabilityModal, setShowLiabilityModal] = useState(false);

    const [newAsset, setNewAsset] = useState<Omit<Asset, 'id'>>({
        name: '',
        value: 0,
        category: 'Cash',
        notes: ''
    });

    const [newLiability, setNewLiability] = useState<Omit<Liability, 'id'>>({
        name: '',
        amount: 0,
        category: 'Credit Card',
        interestRate: 0
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [assetsData, liabilitiesData] = await Promise.all([
                getAssets(),
                getLiabilities()
            ]);
            setAssets(assetsData);
            setLiabilities(liabilitiesData);
        } catch (error) {
            console.error('Error fetching wealth data:', error);
        }
    };

    const handleAddAsset = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await addAsset(newAsset);
            setShowAssetModal(false);
            setNewAsset({ name: '', value: 0, category: 'Cash', notes: '' });
            fetchData();
        } catch (error) {
            console.error('Error adding asset:', error);
        }
    };

    const handleAddLiability = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await addLiability(newLiability);
            setShowLiabilityModal(false);
            setNewLiability({ name: '', amount: 0, category: 'Credit Card', interestRate: 0 });
            fetchData();
        } catch (error) {
            console.error('Error adding liability:', error);
        }
    };

    const handleDeleteAsset = async (id: string) => {
        if (window.confirm('Delete this asset?')) {
            await deleteAsset(id);
            fetchData();
        }
    };

    const handleDeleteLiability = async (id: string) => {
        if (window.confirm('Delete this liability?')) {
            await deleteLiability(id);
            fetchData();
        }
    };

    const totalAssets = assets.reduce((sum, item) => sum + item.value, 0);
    const totalLiabilities = liabilities.reduce((sum, item) => sum + item.amount, 0);
    const netWorth = totalAssets - totalLiabilities;

    return (
        <div className="dashboard-container">
            <header className="page-header">
                <div>
                    <h1 className="page-title">Net Worth & Assets</h1>
                    <p className="page-subtitle">Track your wealth and liabilities</p>
                </div>
            </header>

            <div className="wealth-summary">
                <div className="wealth-card">
                    <span className="wealth-label">Total Assets</span>
                    <span className="wealth-value positive">PKR {totalAssets.toLocaleString()}</span>
                </div>
                <div className="wealth-card">
                    <span className="wealth-label">Total Liabilities</span>
                    <span className="wealth-value negative">PKR {totalLiabilities.toLocaleString()}</span>
                </div>
                <div className="wealth-card">
                    <span className="wealth-label">Net Worth</span>
                    <span className={`wealth-value ${netWorth >= 0 ? 'positive' : 'negative'}`}>
                        PKR {netWorth.toLocaleString()}
                    </span>
                </div>
            </div>

            <div className="wealth-grid" style={{ marginTop: '2rem' }}>
                {/* Assets Section */}
                <div className="wealth-section">
                    <div className="section-header">
                        <h2 className="section-title">Assets</h2>
                        <button className="add-btn" onClick={() => setShowAssetModal(true)}>
                            <Plus size={20} />
                        </button>
                    </div>
                    <div className="item-list">
                        {assets.map(asset => (
                            <div key={asset.id} className="wealth-item">
                                <div className="item-info">
                                    <span className="item-name">{asset.name}</span>
                                    <span className="item-category">{asset.category}</span>
                                </div>
                                <div className="item-value-container">
                                    <span className="item-value" style={{ color: '#10b981' }}>
                                        + {asset.value.toLocaleString()}
                                    </span>
                                    <button className="delete-btn" onClick={() => handleDeleteAsset(asset.id)}>
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Liabilities Section */}
                <div className="wealth-section">
                    <div className="section-header">
                        <h2 className="section-title">Liabilities</h2>
                        <button className="add-btn" onClick={() => setShowLiabilityModal(true)}>
                            <Plus size={20} />
                        </button>
                    </div>
                    <div className="item-list">
                        {liabilities.map(liability => (
                            <div key={liability.id} className="wealth-item">
                                <div className="item-info">
                                    <span className="item-name">{liability.name}</span>
                                    <span className="item-category">{liability.category}</span>
                                </div>
                                <div className="item-value-container">
                                    <span className="item-value" style={{ color: '#ef4444' }}>
                                        - {liability.amount.toLocaleString()}
                                    </span>
                                    <button className="delete-btn" onClick={() => handleDeleteLiability(liability.id)}>
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Asset Modal */}
            {showAssetModal && (
                <div className="modal-overlay">
                    <div className="modal-content glass-panel">
                        <div className="modal-header">
                            <h2>Add Asset</h2>
                            <button className="close-btn" onClick={() => setShowAssetModal(false)}>
                                <XCircle size={24} />
                            </button>
                        </div>
                        <form onSubmit={handleAddAsset}>
                            <div className="form-group">
                                <label>Name</label>
                                <input
                                    type="text"
                                    value={newAsset.name}
                                    onChange={e => setNewAsset({ ...newAsset, name: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Value (PKR)</label>
                                <input
                                    type="number"
                                    value={newAsset.value}
                                    onChange={e => setNewAsset({ ...newAsset, value: Number(e.target.value) })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Category</label>
                                <select
                                    value={newAsset.category}
                                    onChange={e => setNewAsset({ ...newAsset, category: e.target.value as any })}
                                >
                                    <option value="Cash">Cash</option>
                                    <option value="Real Estate">Real Estate</option>
                                    <option value="Stocks">Stocks</option>
                                    <option value="Crypto">Crypto</option>
                                    <option value="Vehicle">Vehicle</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <button type="submit" className="submit-btn">Add Asset</button>
                        </form>
                    </div>
                </div>
            )}

            {/* Liability Modal */}
            {showLiabilityModal && (
                <div className="modal-overlay">
                    <div className="modal-content glass-panel">
                        <div className="modal-header">
                            <h2>Add Liability</h2>
                            <button className="close-btn" onClick={() => setShowLiabilityModal(false)}>
                                <XCircle size={24} />
                            </button>
                        </div>
                        <form onSubmit={handleAddLiability}>
                            <div className="form-group">
                                <label>Name</label>
                                <input
                                    type="text"
                                    value={newLiability.name}
                                    onChange={e => setNewLiability({ ...newLiability, name: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Amount (PKR)</label>
                                <input
                                    type="number"
                                    value={newLiability.amount}
                                    onChange={e => setNewLiability({ ...newLiability, amount: Number(e.target.value) })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Category</label>
                                <select
                                    value={newLiability.category}
                                    onChange={e => setNewLiability({ ...newLiability, category: e.target.value as any })}
                                >
                                    <option value="Credit Card">Credit Card</option>
                                    <option value="Loan">Loan</option>
                                    <option value="Mortgage">Mortgage</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <button type="submit" className="submit-btn">Add Liability</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Assets;
