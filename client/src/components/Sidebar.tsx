import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Wallet, Settings, LogOut, Sun, Moon } from 'lucide-react';
import './Sidebar.css';

const Sidebar: React.FC = () => {
    const { theme, toggleTheme } = useTheme();
    const { user, logout } = useAuth();

    return (
        <aside className="sidebar glass-panel">
            <div className="logo-container">
                <div className="logo-icon">
                    <Wallet size={28} color="white" />
                </div>
                <h1 className="logo-text gradient-text">FinSight</h1>
            </div>

            {user && (
                <NavLink to="/profile" className="user-pill glass-panel" style={{ textDecoration: 'none', color: 'inherit' }}>
                    {user.avatar ? (
                        <img src={user.avatar} alt={user.name} />
                    ) : (
                        <div className="avatar-fallback">{user.name.charAt(0)}</div>
                    )}
                    <div>
                        <p className="user-name">{user.name}</p>
                        <p className="user-email">{user.email}</p>
                    </div>
                </NavLink>
            )}

            <nav className="nav-menu">
                <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <span>Dashboard</span>
                </NavLink>
                <NavLink to="/income" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <span>Income</span>
                </NavLink>
                <NavLink to="/expenses" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <span>Expenses</span>
                </NavLink>
                <NavLink to="/goals" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <span>Savings Goals</span>
                </NavLink>
                <NavLink to="/budget" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <span>Budget</span>
                </NavLink>
                <NavLink to="/taxes" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <span>Taxes</span>
                </NavLink>
                <NavLink to="/subscriptions" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <span>Subscriptions</span>
                </NavLink>
                <NavLink to="/assets" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <span>Net Worth</span>
                </NavLink>
                <NavLink to="/simulator" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <span>Simulator</span>
                </NavLink>
            </nav>

            <div className="sidebar-footer">
                <button className="nav-item" onClick={toggleTheme}>
                    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                    <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
                </button>
                <NavLink to="/profile" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <Settings size={20} />
                    <span>Settings</span>
                </NavLink>
                <button className="nav-item logout-btn" onClick={logout}>
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
