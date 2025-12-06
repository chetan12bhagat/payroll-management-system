import React from 'react';
import { Search, Bell, ChevronDown } from 'lucide-react';
import './Header.css';

const Header = ({ title, breadcrumb }) => {
    return (
        <header className="header">
            <div className="header-left">
                <h1 className="page-title">{title}</h1>
                {breadcrumb && <span className="breadcrumb">{breadcrumb}</span>}
            </div>

            <div className="header-right">
                <div className="search-bar">
                    <Search size={18} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search employees, payroll, or payslips..."
                        className="search-input"
                    />
                </div>

                <button className="icon-btn">
                    <Bell size={20} />
                    <span className="notification-dot"></span>
                </button>

                <div className="user-profile">
                    <img
                        src="https://ui-avatars.com/api/?name=John+Doe&background=6C63FF&color=fff"
                        alt="User"
                        className="user-avatar"
                    />
                    <ChevronDown size={16} className="dropdown-icon" />
                </div>
            </div>
        </header>
    );
};

export default Header;
