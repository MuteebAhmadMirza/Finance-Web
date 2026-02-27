import React, { useState, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { ArrowUpRight, ArrowDownRight, DollarSign, TrendingUp } from 'lucide-react';
import './Dashboard.css';

// Extended data for full year
const fullYearData = [
    { name: 'Jan', income: 145000, expense: 85000 },
    { name: 'Feb', income: 152000, expense: 92000 },
    { name: 'Mar', income: 148000, expense: 110000 },
    { name: 'Apr', income: 165000, expense: 95000 },
    { name: 'May', income: 158000, expense: 88000 },
    { name: 'Jun', income: 175000, expense: 120000 },
    { name: 'Jul', income: 182000, expense: 98000 },
    { name: 'Aug', income: 195000, expense: 105000 },
    { name: 'Sep', income: 188000, expense: 92000 },
    { name: 'Oct', income: 210000, expense: 115000 },
    { name: 'Nov', income: 205000, expense: 98000 },
    { name: 'Dec', income: 245000, expense: 145000 },
];

const Dashboard: React.FC = () => {
    const [timeRange, setTimeRange] = useState<'6M' | '1Y' | '1M' | 'custom'>('6M');
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [customStartDate, setCustomStartDate] = useState('');
    const [customEndDate, setCustomEndDate] = useState('');

    const filteredData = useMemo(() => {

        if (timeRange === '6M') {
            return fullYearData.slice(-6);
        } else if (timeRange === '1M') {
            // Get last month's data and break it down by weeks
            const lastMonth = fullYearData[fullYearData.length - 1];
            const weeklyIncome = lastMonth.income / 4;
            const weeklyExpense = lastMonth.expense / 4;

            return [
                { name: 'Week 1', income: Math.round(weeklyIncome * 0.9), expense: Math.round(weeklyExpense * 0.85) },
                { name: 'Week 2', income: Math.round(weeklyIncome * 1.1), expense: Math.round(weeklyExpense * 1.05) },
                { name: 'Week 3', income: Math.round(weeklyIncome * 0.95), expense: Math.round(weeklyExpense * 1.1) },
                { name: 'Week 4', income: Math.round(weeklyIncome * 1.05), expense: Math.round(weeklyExpense * 1.0) },
            ];
        } else if (timeRange === 'custom' && customStartDate && customEndDate) {
            // Filter based on custom date range
            const startMonth = new Date(customStartDate).getMonth();
            const endMonth = new Date(customEndDate).getMonth();
            const startYear = new Date(customStartDate).getFullYear();
            const endYear = new Date(customEndDate).getFullYear();

            if (startYear === endYear) {
                return fullYearData.filter((_, index) => index >= startMonth && index <= endMonth);
            }
            return fullYearData;
        }
        return fullYearData;
    }, [timeRange, customStartDate, customEndDate]);

    const stats = useMemo(() => {
        const lastMonth = filteredData[filteredData.length - 1];
        const totalIncome = filteredData.reduce((acc, curr) => acc + curr.income, 0);
        const totalExpense = filteredData.reduce((acc, curr) => acc + curr.expense, 0);
        const balance = totalIncome - totalExpense;

        return {
            income: totalIncome,
            expense: totalExpense,
            balance: balance,
            lastMonthIncome: lastMonth.income,
            lastMonthExpense: lastMonth.expense
        };
    }, [filteredData]);

    const formatCurrency = (value: number) => {
        return `PKR ${value.toLocaleString()}`;
    };

    return (
        <div className="dashboard-container">
            <header className="page-header">
                <div>
                    <h1 className="page-title">Dashboard</h1>
                    <p className="page-subtitle">Financial Overview</p>
                </div>
                <div className="filter-controls glass-panel">
                    <button
                        className={`filter-btn ${timeRange === '1M' ? 'active' : ''}`}
                        onClick={() => { setTimeRange('1M'); setShowDatePicker(false); }}
                    >
                        Last Month
                    </button>
                    <button
                        className={`filter-btn ${timeRange === '6M' ? 'active' : ''}`}
                        onClick={() => { setTimeRange('6M'); setShowDatePicker(false); }}
                    >
                        Last 6 Months
                    </button>
                    <button
                        className={`filter-btn ${timeRange === '1Y' ? 'active' : ''}`}
                        onClick={() => { setTimeRange('1Y'); setShowDatePicker(false); }}
                    >
                        Last Year
                    </button>
                    <button
                        className={`filter-btn ${timeRange === 'custom' ? 'active' : ''}`}
                        onClick={() => setShowDatePicker(!showDatePicker)}
                    >
                        Custom Range
                    </button>
                </div>
                {showDatePicker && (
                    <div className="glass-panel" style={{ padding: '1rem', marginTop: '1rem', display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
                        <div className="form-group" style={{ marginBottom: 0, flex: 1 }}>
                            <label>Start Date</label>
                            <input
                                type="date"
                                value={customStartDate}
                                onChange={(e) => setCustomStartDate(e.target.value)}
                                max={customEndDate || undefined}
                            />
                        </div>
                        <div className="form-group" style={{ marginBottom: 0, flex: 1 }}>
                            <label>End Date</label>
                            <input
                                type="date"
                                value={customEndDate}
                                onChange={(e) => setCustomEndDate(e.target.value)}
                                min={customStartDate || undefined}
                            />
                        </div>
                        <button
                            className="btn-primary"
                            onClick={() => {
                                if (customStartDate && customEndDate) {
                                    setTimeRange('custom');
                                    setShowDatePicker(false);
                                }
                            }}
                            disabled={!customStartDate || !customEndDate}
                        >
                            Apply
                        </button>
                        <button
                            className="btn-secondary"
                            onClick={() => {
                                setShowDatePicker(false);
                                setCustomStartDate('');
                                setCustomEndDate('');
                            }}
                        >
                            Cancel
                        </button>
                    </div>
                )}
            </header>

            <div className="stats-grid">
                <div className="stat-card glass-panel">
                    <div className="stat-icon income">
                        <DollarSign size={24} />
                    </div>
                    <div className="stat-info">
                        <p className="stat-label">Total Income</p>
                        <h3 className="stat-value">{formatCurrency(stats.income)}</h3>
                        <p className="stat-change positive">
                            <ArrowUpRight size={16} />
                            <span>+12.5%</span>
                        </p>
                    </div>
                </div>

                <div className="stat-card glass-panel">
                    <div className="stat-icon expense">
                        <ArrowDownRight size={24} />
                    </div>
                    <div className="stat-info">
                        <p className="stat-label">Total Expenses</p>
                        <h3 className="stat-value">{formatCurrency(stats.expense)}</h3>
                        <p className="stat-change negative">
                            <ArrowUpRight size={16} />
                            <span>+5.2%</span>
                        </p>
                    </div>
                </div>

                <div className="stat-card glass-panel">
                    <div className="stat-icon balance">
                        <TrendingUp size={24} />
                    </div>
                    <div className="stat-info">
                        <p className="stat-label">Total Balance</p>
                        <h3 className="stat-value">{formatCurrency(stats.balance)}</h3>
                        <p className="stat-change positive">
                            <ArrowUpRight size={16} />
                            <span>+18.2%</span>
                        </p>
                    </div>
                </div>
            </div>

            <div className="charts-grid">
                <div className="chart-card glass-panel main-chart">
                    <h3 className="chart-title">Income vs Expense</h3>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={filteredData}>
                                <defs>
                                    <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                                <XAxis dataKey="name" stroke="#94a3b8" tickLine={false} axisLine={false} />
                                <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} tickFormatter={(value) => `${value / 1000}k`} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                    itemStyle={{ color: '#f8fafc' }}
                                    formatter={(value: number) => formatCurrency(value)}
                                />
                                <Area type="monotone" dataKey="income" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorIncome)" />
                                <Area type="monotone" dataKey="expense" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorExpense)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="chart-card glass-panel side-chart">
                    <h3 className="chart-title">Monthly Income</h3>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={filteredData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                                <XAxis dataKey="name" stroke="#94a3b8" tickLine={false} axisLine={false} />
                                <Tooltip
                                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                    contentStyle={{ backgroundColor: '#1e293b', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                    formatter={(value: number) => formatCurrency(value)}
                                />
                                <Bar dataKey="income" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
