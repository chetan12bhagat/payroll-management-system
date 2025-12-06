import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import './Layout.css';

const Layout = () => {
    const location = useLocation();

    // Determine title based on path
    const getPageTitle = (pathname) => {
        if (pathname === '/') return 'Dashboard';
        const path = pathname.substring(1);
        return path.charAt(0).toUpperCase() + path.slice(1);
    };

    const title = getPageTitle(location.pathname);

    return (
        <div className="app-layout">
            <Sidebar />
            <div className="main-content">
                <Header title={title} breadcrumb={`Dashboard / ${title}`} />
                <main className="page-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
