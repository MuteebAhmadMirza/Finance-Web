import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import './Layout.css';

import FinBot from './FinBot';

const Layout: React.FC = () => {
    return (
        <div className="app-container">
            <Sidebar />
            <main className="main-content">
                <Outlet />
            </main>
            <FinBot />
        </div>
    );
};

export default Layout;
