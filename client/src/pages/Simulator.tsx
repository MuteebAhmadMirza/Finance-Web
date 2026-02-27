import React, { useState, useMemo } from 'react';
import './Simulator.css';

const Simulator: React.FC = () => {
    const [monthlySavings, setMonthlySavings] = useState(50000);
    const [interestRate, setInterestRate] = useState(10);
    const [years, setYears] = useState(10);
    const [initialSavings, setInitialSavings] = useState(100000);

    const projection = useMemo(() => {
        const data = [];
        let currentAmount = initialSavings;
        const monthlyRate = interestRate / 100 / 12;

        for (let i = 1; i <= years * 12; i++) {
            currentAmount = (currentAmount + monthlySavings) * (1 + monthlyRate);
            if (i % 12 === 0) {
                data.push({
                    year: i / 12,
                    amount: Math.round(currentAmount)
                });
            }
        }
        return data;
    }, [monthlySavings, interestRate, years, initialSavings]);

    const finalAmount = projection[projection.length - 1]?.amount || 0;
    const totalContributed = initialSavings + (monthlySavings * 12 * years);
    const totalInterest = finalAmount - totalContributed;

    const maxAmount = Math.max(...projection.map(p => p.amount));

    return (
        <div className="dashboard-container">
            <header className="page-header">
                <div>
                    <h1 className="page-title">Future You Simulator</h1>
                    <p className="page-subtitle">Visualize your financial future with the power of compound interest</p>
                </div>
            </header>

            <div className="simulator-grid">
                <div className="controls-panel">
                    <div className="control-group">
                        <div className="control-label">
                            <span>Initial Savings</span>
                            <span className="control-value">PKR {initialSavings.toLocaleString()}</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="5000000"
                            step="50000"
                            value={initialSavings}
                            onChange={(e) => setInitialSavings(Number(e.target.value))}
                            className="slider"
                        />
                    </div>

                    <div className="control-group">
                        <div className="control-label">
                            <span>Monthly Contribution</span>
                            <span className="control-value">PKR {monthlySavings.toLocaleString()}</span>
                        </div>
                        <input
                            type="range"
                            min="1000"
                            max="500000"
                            step="1000"
                            value={monthlySavings}
                            onChange={(e) => setMonthlySavings(Number(e.target.value))}
                            className="slider"
                        />
                    </div>

                    <div className="control-group">
                        <div className="control-label">
                            <span>Annual Interest Rate</span>
                            <span className="control-value">{interestRate}%</span>
                        </div>
                        <input
                            type="range"
                            min="1"
                            max="30"
                            step="0.5"
                            value={interestRate}
                            onChange={(e) => setInterestRate(Number(e.target.value))}
                            className="slider"
                        />
                    </div>

                    <div className="control-group">
                        <div className="control-label">
                            <span>Time Period</span>
                            <span className="control-value">{years} Years</span>
                        </div>
                        <input
                            type="range"
                            min="1"
                            max="40"
                            step="1"
                            value={years}
                            onChange={(e) => setYears(Number(e.target.value))}
                            className="slider"
                        />
                    </div>

                    <div className="milestones">
                        <div className="milestone-card">
                            <div className="milestone-year">Total Contributed</div>
                            <div className="milestone-value" style={{ color: 'var(--text-secondary)' }}>
                                {((totalContributed / finalAmount) * 100).toFixed(0)}%
                            </div>
                        </div>
                        <div className="milestone-card">
                            <div className="milestone-year">Interest Earned</div>
                            <div className="milestone-value" style={{ color: '#10b981' }}>
                                {((totalInterest / finalAmount) * 100).toFixed(0)}%
                            </div>
                        </div>
                    </div>
                </div>

                <div className="results-panel">
                    <div className="result-header">
                        <div className="result-title">Projected Wealth in {years} Years</div>
                        <h2 className="result-amount">PKR {finalAmount.toLocaleString()}</h2>
                    </div>

                    <div className="chart-container">
                        {projection.map((p) => (
                            <div
                                key={p.year}
                                className="chart-bar"
                                style={{ height: `${(p.amount / maxAmount) * 100}%` }}
                                data-value={`Year ${p.year}: ${p.amount.toLocaleString()}`}
                            ></div>
                        ))}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                        <span>Year 1</span>
                        <span>Year {Math.round(years / 2)}</span>
                        <span>Year {years}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Simulator;
