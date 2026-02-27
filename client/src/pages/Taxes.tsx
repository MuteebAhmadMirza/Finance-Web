import React, { useState } from 'react';
import { Calculator, TrendingUp, Minus, DollarSign } from 'lucide-react';
import './Expenses.css';

interface TaxSlab {
    min: number;
    max: number | null;
    rate: number;
    label: string;
}

const TAX_SLABS: TaxSlab[] = [
    { min: 0, max: 600000, rate: 0, label: 'Up to PKR 600,000' },
    { min: 600001, max: 1200000, rate: 5, label: 'PKR 600,001 - 1,200,000' },
    { min: 1200001, max: 2400000, rate: 15, label: 'PKR 1,200,001 - 2,400,000' },
    { min: 2400001, max: 3600000, rate: 25, label: 'PKR 2,400,001 - 3,600,000' },
    { min: 3600001, max: 6000000, rate: 30, label: 'PKR 3,600,001 - 6,000,000' },
    { min: 6000001, max: null, rate: 35, label: 'Above PKR 6,000,000' },
];

const Taxes: React.FC = () => {
    const [totalIncome, setTotalIncome] = useState(300000);
    const [deductions, setDeductions] = useState(0);

    const annualIncome = totalIncome * 12;
    const taxableIncome = Math.max(0, annualIncome - deductions);

    const calculateTax = (income: number): { total: number; breakdown: { slab: string; amount: number; tax: number }[] } => {
        let remainingIncome = income;
        let totalTax = 0;
        const breakdown: { slab: string; amount: number; tax: number }[] = [];

        for (const slab of TAX_SLABS) {
            if (remainingIncome <= 0) break;

            const slabMin = slab.min;
            const slabMax = slab.max || Infinity;
            const taxableInSlab = Math.min(remainingIncome, slabMax - slabMin + 1);

            if (taxableInSlab > 0 && income >= slabMin) {
                const slabTax = (taxableInSlab * slab.rate) / 100;
                totalTax += slabTax;

                breakdown.push({
                    slab: slab.label,
                    amount: taxableInSlab,
                    tax: slabTax,
                });

                remainingIncome -= taxableInSlab;
            }
        }

        return { total: totalTax, breakdown };
    };

    const { total: totalTax, breakdown: taxBreakdown } = calculateTax(taxableIncome);
    const netIncome = annualIncome - totalTax;

    return (
        <div className="dashboard-container">
            <header className="page-header">
                <h1 className="page-title">Tax Calculator</h1>
                <p className="page-subtitle">Calculate your annual tax liability</p>
            </header>

            <div className="stats-grid">
                <div className="stat-card glass-panel">
                    <div className="stat-icon income">
                        <TrendingUp size={24} />
                    </div>
                    <div className="stat-info">
                        <p className="stat-label">Annual Income</p>
                        <h3 className="stat-value">PKR {annualIncome.toLocaleString()}</h3>
                    </div>
                </div>

                <div className="stat-card glass-panel">
                    <div className="stat-icon expense">
                        <Minus size={24} />
                    </div>
                    <div className="stat-info">
                        <p className="stat-label">Deductions</p>
                        <h3 className="stat-value">PKR {deductions.toLocaleString()}</h3>
                    </div>
                </div>

                <div className="stat-card glass-panel">
                    <div className="stat-icon balance">
                        <DollarSign size={24} />
                    </div>
                    <div className="stat-info">
                        <p className="stat-label">Taxable Income</p>
                        <h3 className="stat-value">PKR {taxableIncome.toLocaleString()}</h3>
                    </div>
                </div>

                <div className="stat-card glass-panel">
                    <div className="stat-icon expense">
                        <Calculator size={24} />
                    </div>
                    <div className="stat-info">
                        <p className="stat-label">Total Tax</p>
                        <h3 className="stat-value">PKR {totalTax.toLocaleString(undefined, { maximumFractionDigits: 2 })}</h3>
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                    <h2 style={{ marginTop: 0, marginBottom: '1.5rem', fontSize: '1.25rem' }}>Income & Deductions</h2>

                    <div className="form-group">
                        <label>Monthly Income (PKR)</label>
                        <input
                            type="number"
                            value={totalIncome}
                            onChange={(e) => setTotalIncome(Number(e.target.value))}
                            min="0"
                            step="1000"
                        />
                    </div>

                    <div className="form-group">
                        <label>Annual Deductions (PKR)</label>
                        <input
                            type="number"
                            value={deductions}
                            onChange={(e) => setDeductions(Number(e.target.value))}
                            min="0"
                            step="1000"
                        />
                        <small style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.5rem', display: 'block' }}>
                            Include allowable deductions like investments, donations, etc.
                        </small>
                    </div>

                    <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'var(--input-bg)', borderRadius: '8px' }}>
                        <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                            <strong>Net Annual Income:</strong> PKR {netIncome.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                        </p>
                        <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                            (Income after tax deduction)
                        </p>
                    </div>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                    <h2 style={{ marginTop: 0, marginBottom: '1.5rem', fontSize: '1.25rem' }}>Tax Breakdown by Slab</h2>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {taxBreakdown.map((item, index) => (
                            <div
                                key={index}
                                style={{
                                    padding: '1rem',
                                    background: 'var(--input-bg)',
                                    borderRadius: '8px',
                                    borderLeft: '3px solid var(--accent-primary)'
                                }}
                            >
                                <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                                    {item.slab}
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '0.95rem' }}>
                                        PKR {item.amount.toLocaleString()}
                                    </span>
                                    <span style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--accent-primary)' }}>
                                        PKR {item.tax.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {taxBreakdown.length === 0 && (
                        <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
                            No tax liability (income below taxable threshold)
                        </div>
                    )}
                </div>
            </div>

            <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '1.5rem' }}>
                <h2 style={{ marginTop: 0, marginBottom: '1.5rem', fontSize: '1.25rem' }}>Pakistan Income Tax Slabs (FY 2024)</h2>

                <table className="expenses-table">
                    <thead>
                        <tr>
                            <th>Income Range</th>
                            <th>Tax Rate</th>
                            <th>Example Tax</th>
                        </tr>
                    </thead>
                    <tbody>
                        {TAX_SLABS.map((slab, index) => {
                            const exampleTax = (Math.min(100000, (slab.max || slab.min + 100000) - slab.min) * slab.rate) / 100;

                            return (
                                <tr key={index}>
                                    <td>{slab.label}</td>
                                    <td>{slab.rate}%</td>
                                    <td>PKR {exampleTax.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Taxes;
